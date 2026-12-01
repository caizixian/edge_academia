#!/usr/bin/env python3
"""Zero-dependency local static server + JSON persistence API for Edge Academia."""

from __future__ import annotations

import argparse
import json
import os
import signal
import sys
import threading
import time
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs, unquote, urlparse

REPO_ROOT = Path(__file__).resolve().parent
DEFAULT_DATA_PATH = REPO_ROOT / "user-data" / "state.json"
MAX_BODY_BYTES = 5 * 1024 * 1024  # 5 MiB
BLOCKED_TOP_DIRS = {"user-data", "references", ".git"}


class StateStore:
    """Thread-safe atomic JSON file store with stale-write protection."""

    def __init__(self, data_path: Path) -> None:
        self.data_path = data_path
        self._lock = threading.Lock()

    def read(self) -> dict[str, Any] | None:
        with self._lock:
            return self._read_unlocked()

    def _read_unlocked(self) -> dict[str, Any] | None:
        if not self.data_path.is_file():
            return None
        with self.data_path.open("r", encoding="utf-8") as fh:
            data = json.load(fh)
        if not isinstance(data, dict):
            return None
        return data

    def write(self, payload: dict[str, Any], force: bool = False) -> tuple[bool, dict[str, Any]]:
        """Write payload atomically. Returns (ok, body) where ok=False indicates stale conflict."""
        with self._lock:
            current = self._read_unlocked()
            incoming_ts = payload.get("updatedAt")
            incoming_ts_num = incoming_ts if isinstance(incoming_ts, (int, float)) else 0

            if not force and current is not None:
                current_ts = current.get("updatedAt")
                current_ts_num = current_ts if isinstance(current_ts, (int, float)) else 0
                if current_ts_num > incoming_ts_num:
                    return False, {"error": "stale", "state": current}

            to_save = dict(payload)
            if not isinstance(to_save.get("updatedAt"), (int, float)) or to_save["updatedAt"] <= 0:
                to_save["updatedAt"] = int(time.time() * 1000)

            self.data_path.parent.mkdir(parents=True, exist_ok=True)
            tmp_path = self.data_path.with_name(f"{self.data_path.name}.tmp")
            encoded = json.dumps(to_save, ensure_ascii=False, indent=2)
            with tmp_path.open("w", encoding="utf-8") as fh:
                fh.write(encoded)
                fh.flush()
                os.fsync(fh.fileno())
            os.replace(tmp_path, self.data_path)
            return True, {"ok": True, "updatedAt": to_save["updatedAt"]}


def _is_blocked_static_path(url_path: str) -> bool:
    decoded = unquote(url_path)
    parts = [p for p in decoded.split("/") if p and p != "."]
    if not parts:
        return False
    if parts[0] in BLOCKED_TOP_DIRS:
        return True
    return any(part.startswith(".") or part == ".." for part in parts)


def make_handler(store: StateStore, directory: Path) -> type[SimpleHTTPRequestHandler]:
    """Create a request handler bound to a specific StateStore and static root."""

    class PowerTrioHandler(SimpleHTTPRequestHandler):
        def __init__(self, *args: Any, **kwargs: Any) -> None:
            super().__init__(*args, directory=str(directory), **kwargs)

        def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
            sys.stderr.write(f"[powertrio] {self.address_string()} - {format % args}\n")

        def _send_json(self, status: int, body: dict[str, Any]) -> None:
            raw = json.dumps(body, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)

        def _send_not_found(self) -> None:
            self.send_error(HTTPStatus.NOT_FOUND, "Not found")

        def do_GET(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path == "/api/health":
                self._send_json(HTTPStatus.OK, {"ok": True, "storage": "file"})
                return
            if parsed.path == "/api/state":
                try:
                    data = store.read()
                except (OSError, ValueError) as exc:
                    self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": str(exc)})
                    return
                if data is None:
                    self._send_json(HTTPStatus.NOT_FOUND, {"exists": False})
                    return
                self._send_json(HTTPStatus.OK, data)
                return
            if _is_blocked_static_path(parsed.path):
                self._send_not_found()
                return
            super().do_GET()

        def do_HEAD(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path.startswith("/api/") or _is_blocked_static_path(parsed.path):
                self._send_not_found()
                return
            super().do_HEAD()

        def do_PUT(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path != "/api/state":
                self._send_json(HTTPStatus.NOT_FOUND, {"error": "Not found"})
                return

            length_hdr = self.headers.get("Content-Length")
            if length_hdr is None:
                self._send_json(HTTPStatus.LENGTH_REQUIRED, {"error": "Content-Length required"})
                return
            try:
                content_length = int(length_hdr)
            except ValueError:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid Content-Length"})
                return
            if content_length < 0 or content_length > MAX_BODY_BYTES:
                self._send_json(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, {"error": "Payload too large"})
                return

            raw = self.rfile.read(content_length)
            try:
                payload = json.loads(raw.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError):
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON"})
                return
            if not isinstance(payload, dict):
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": "State payload must be a JSON object"})
                return

            qs = parse_qs(parsed.query)
            force = qs.get("force", ["0"])[0] in ("1", "true", "yes")
            try:
                ok, result = store.write(payload, force=force)
            except OSError as exc:
                self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": str(exc)})
                return

            if not ok:
                self._send_json(HTTPStatus.CONFLICT, result)
                return
            self._send_json(HTTPStatus.OK, result)

    return PowerTrioHandler


def create_server(host: str, port: int, data_path: Path, directory: Path = REPO_ROOT) -> ThreadingHTTPServer:
    """Create a configured ThreadingHTTPServer instance."""
    store = StateStore(data_path)
    handler = make_handler(store, directory)
    ThreadingHTTPServer.allow_reuse_address = True
    return ThreadingHTTPServer((host, port), handler)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Serve Edge Academia with persistent JSON state storage.")
    parser.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"), help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8080")), help="Bind port (default: 8080)")
    parser.add_argument(
        "--data",
        default=os.environ.get("POWERTRIO_DATA", str(DEFAULT_DATA_PATH)),
        help="Path to persistent state JSON file (default: user-data/state.json)",
    )
    args = parser.parse_args(argv)
    data_path = Path(args.data).expanduser().resolve()

    server = create_server(args.host, args.port, data_path, REPO_ROOT)
    bound_host, bound_port = server.server_address[:2]

    def _handle_sig(_signum: int, _frame: Any) -> None:
        threading.Thread(target=server.shutdown, daemon=True).start()

    signal.signal(signal.SIGINT, _handle_sig)
    signal.signal(signal.SIGTERM, _handle_sig)

    print(f"Edge Academia running at http://{bound_host}:{bound_port}/")
    print(f"Persistent state file: {data_path}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
