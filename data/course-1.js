window.PowerTrio = window.PowerTrio || {};
window.PowerTrio.DATA = window.PowerTrio.DATA || { meta: null, courses: [], references: [] };

window.PowerTrio.DATA.courses.push({
  id: "course-1",
  order: 1,
  pillar: "Direction",
  title: "The 12-Week Paper System",
  subtitle: "One submitted paper in 12 weeks, without adding a single hour.",
  epigraph: "You're not lazy. You're running a broken operating system.",
  durationLabel: "~70 min · 8 lessons",
  overview:
    "Most academics don't suffer from a lack of intelligence or work ethic. You open your laptop at 8 AM, clear thirty emails, sit through two meetings that changed nothing, tweak a figure legend for forty minutes, and look up at 5 PM wondering why the actual manuscript didn't move a millimeter. That isn't laziness—it's what happens when you try to run high-stakes scholarship on scattered tips with zero **Direction** infrastructure underneath.\n\n**The 12-Week Paper System** installs the Direction subsystem of your Academic Operating System [[ref:clear-2018-atomic-habits]]. You start by shutting down the advice buffet and adopting the **N=1 Protocol**—treating your own schedule as a single-person empirical laboratory rather than copying influencer routines. Next, you run the **Power Audit** to expose where your hours actually go across the four Eisenhower quadrants [[ref:covey-1989-7habits]], cut low-leverage noise with three diagnostic questions, and build one **12-week North Star goal** [[ref:moran-2013-12-week-year]] [[ref:locke-2002-goal-setting]] charged with **SMARTER (SMART+) emotional juice**—pairing SMART specificity with both Pleasure and Pain anchors [[ref:oettingen-2001-frt]]. Finally, you wire the whole thing into the **MCII (Mental Contrasting with Implementation Intentions) / WOOP (Wish, Outcome, Obstacle, Plan) engine**—weekly planning, a 2-to-5-minute morning WOOP ritual, and monthly evidence check-ins—so a submitted paper becomes the predictable output of your normal week [[ref:gollwitzer-2006-meta]] [[ref:oettingen-2010-mcii]].",
  keyOutcomes: [
    "Replace willpower and Academic Suffering Culture with a repeatable N=1 (single-person self-experimentation) mindset",
    "Audit your true weekly hours across Q1–Q4 (the four Eisenhower quadrants) and reclaim 25% of Q3 (Urgent, Not Important) and Q4 (Not Urgent, Not Important) noise into deep Q2 (Important, Not Urgent) research blocks",
    "Define one concrete 12-week North Star goal anchored with both Pleasure Vision and Pain Cost",
    "Run the weekly planning ritual, 2-to-5-minute daily WOOP (Wish, Outcome, Obstacle, Plan) protocol, and monthly evidence check-ins in LaunchPad"
  ],
  toolIds: ["power-audit", "launchpad", "www-tracker"],
  modules: [
    {
      id: "c1-m0",
      number: "Intro",
      title: "The Academic Operating System & The N=1 Protocol",
      summary:
        "Why scattered productivity hacks fail in academia, how the three-subsystem Operating System (OS) breaks the guilt loop, and why you are the only laboratory that counts.",
      lessons: [
        {
          id: "c1-m0-l1",
          number: "1.0",
          title: "Escape Academic Suffering Culture: Three Subsystems & Self-Experiments (N=1)",
          duration: "8 min",
          hook:
            "You open your laptop at 8 AM with coffee and good intentions. By noon you've cleared your inbox, answered three Slack pings from co-authors, sat through a department update that could have been two bullet points, and stared at your manuscript for 20 minutes without writing a sentence. By Friday night you're exhausted, guilty, and promising yourself you'll 'really focus' on Monday. Sound familiar? Here is the truth nobody in your department tells you: you are not broken. Your operating system is.",
          sections: [
            {
              heading: "The Broken Loop & Academic Suffering Culture",
              type: "reality",
              paragraphs: [
                "Academia runs an unspoken religion called **Academic Suffering Culture**: the belief that exhaustion proves seriousness, working Sundays means you care, and if a paper feels painful, you just need more grit. When I was a drowning postdoc—no clear multi-year plan, no mentor handing me a playbook, doing years of solid work that got almost no echo back from the world—I bought every piece of that story. I stacked anxiety alongside publications until I realized I wasn't losing because I didn't work hard enough.",
                "Without underlying infrastructure, smart researchers fall into the exact same seven-step trap every semester: **No clear direction -> Work on whatever feels urgent -> Can't focus -> Panic before the deadline -> Heroic burst -> Burnout -> Guilt -> Repeat.** Trying harder inside that loop just makes the heroic burst bigger and the crash louder."
              ],
              bullets: [
                "**Tips vs. Infrastructure:** Twitter threads and startup YouTube videos hand you isolated apps—a Pomodoro timer here, a Notion template there—with no operating system underneath to coordinate them [[ref:clear-2018-atomic-habits]].",
                "**Hours are not results:** Academia tracks presence and busyness by default, even though journals, grant panels, and thesis committees only care about finished outputs.",
                "**Delayed deadlines breed avoidance:** When a paper or dissertation chapter feels huge and undated, Temporal Motivation Theory shows delay and low expectancy crush motivation before you type a word [[ref:steel-2007-procrastination]]."
              ]
            },
            {
              heading: "Why One System Compounds (1 + 1 + 1 = 4)",
              type: "science",
              paragraphs: [
                "Think of your research life like a computer. Applications only run smoothly when the operating system underneath allocates memory and schedules jobs quietly. In **The PhD Power Trio**, three subsystems interlock: **Direction** (knowing exactly what matters this 12-week cycle and why), **Execution** (controlling your attention for 90 minutes when you sit down), and **Automation** (making daily progress habitual without burning willpower).",
                "Notice why **The 12-Week Paper System (Direction)** comes first. If you fix focus without Direction, you just concentrate intensely on answering emails faster and polishing figures nobody asked for. And structured self-regulation workbooks aren't pop-psych fluff—meta-analytic evidence on structured **bibliotherapy** and guided self-change exercises shows durable, clinically meaningful gains when you actually do the pen-and-paper reps rather than passively consuming content [[ref:cuijpers-1997-bibliotherapy]]."
              ],
              callout: {
                label: "Core Premise",
                text: "You don't rise to the level of your ambitions. You fall to the level of your daily operating system [[ref:clear-2018-atomic-habits]]."
              }
            },
            {
              heading: "The N=1 Protocol: You Are the Laboratory",
              type: "protocol",
              paragraphs: [
                "Because you're an academic, your first instinct when hearing a new method is skepticism: *'Show me an RCT (randomized controlled trial) proving this works for 100% of computational biologists with two kids.'* I call that **self-sabotage with a PhD**. No population average tells you whether morning writing or 2 PM writing works for your brain, your teaching load, and your sleep. You don't wait for a universal law—you run an **N=1 (single-person) experiment**."
              ],
              steps: [
                {
                  title: "1. Pick one target output metric",
                  detail:
                    "Track something concrete and weekly—such as hours spent in Quadrant 2 (Important, Not Urgent) deep work or finished manuscript sections—not vague feelings of 'being productive.'"
                },
                {
                  title: "2. Change one variable at a time",
                  detail:
                    "Don't overhaul your wake time, diet, task manager, and writing schedule in the same Monday morning. Test a single change for 7 to 14 days so you know what actually caused the shift."
                },
                {
                  title: "3. Measure, keep, or discard ruthlessly",
                  detail:
                    "If morning Power Blocks move your paper forward, keep them. If a tactic adds friction without moving real research, drop it without guilt and test the next lever."
                }
              ]
            },
            {
              heading: "What This Looks Like in a Real PhD Week",
              type: "example",
              paragraphs: [
                "Take Maya, a third-year PhD candidate in HCI (Human–Computer Interaction) who felt permanently behind on two conference drafts and a TA (Teaching Assistant) load. Instead of buying a new productivity app or swearing off weekends, she treated her next 12 weeks as an N=1 trial: one protected 90-minute block at 8:30 AM before opening Outlook, aiming at a single Methods-and-Results paper draft.",
                "In Week 1 she hit 3 out of 5 blocks—not perfection, just real data. By Week 3 she noticed that answering student emails before 10 AM ruined her block every time, so she adjusted one variable (inbox closed until 10:30 AM). Twelve weeks later the manuscript went out on time without a single midnight panic sprint."
              ]
            },
            {
              heading: "Traps That Kill the System in Week One",
              type: "pitfalls",
              paragraphs: [
                "Watch out for the two ways smart researchers break an operating system before it boots:"
              ],
              bullets: [
                "**Passive binge-watching:** Treating these lessons like Netflix. Watching videos feels productive; writing things down and changing Tuesday's calendar builds infrastructure.",
                "**All-or-nothing perfectionism:** Missing Tuesday's block and declaring the system 'broken.' In N=1 science, a missed day isn't failure—it's an obstacle data point for your next iteration."
              ]
            }
          ],
          exercise: {
            title: "Your N=1 Baseline Contract",
            prompt:
              "Before touching a single tool, name where your current operating system is leaking and set the terms of your first 12-week N=1 experiment.",
            fields: [
              {
                id: "c1-m0-loop",
                label: "Where in the broken loop do you get stuck most often?",
                placeholder:
                  "e.g., No clear direction on Monday -> spend 4 hours on reactive emails and admin -> panic every Thursday afternoon.",
                type: "textarea"
              },
              {
                id: "c1-m0-paper",
                label: "Which ONE paper or manuscript could cross the submission line in the next 12 weeks?",
                placeholder: "e.g., Major conference or journal manuscript on Study 2 results (currently half-analyzed).",
                type: "text"
              },
              {
                id: "c1-m0-commitment",
                label: "N=1 mindset commitment",
                type: "checklist",
                items: [
                  "I will test one change at a time instead of stacking 10 hacks at once",
                  "I will judge tactics by finished Quadrant 2 (Important, Not Urgent) research output, not hours spent feeling busy",
                  "I have pen and paper (or the interactive exercises) ready to actually put these ideas to work"
                ]
              }
            ]
          },
          keyTakeaways: [
            "Academic burnout is usually an operating-system failure—not a lack of talent or work ethic.",
            "Direction, Execution, and Automation interlock (1 + 1 + 1 = 4); fixing focus without Direction just polishes the wrong work.",
            "Treat your schedule as an N=1 laboratory: change one lever, measure weekly output, and keep only what works in your real life."
          ],
          citationIds: [
            "ref:clear-2018-atomic-habits",
            "ref:steel-2007-procrastination",
            "ref:cuijpers-1997-bibliotherapy"
          ]
        }
      ]
    },
    {
      id: "c1-m1",
      number: "Module 1",
      title: "How to take advice",
      summary:
        "Why the productivity advice buffet leaves you more overwhelmed than before—and how to regain autonomy by filtering advice like a scientist.",
      lessons: [
        {
          id: "c1-m1-l1",
          number: "1.1",
          title: "Shut Down the Advice Buffet: Filter Tactics Like a Scientist & Test One Lever",
          duration: "7 min",
          hook:
            "Every time you feel behind on a paper, you probably do what we all do: open another browser tab. One post says wake up at 5 AM and write 1,000 words before dawn. Your supervisor says 'just read more widely.' A podcast host swears by two-hour cold plunges and zero-carb lunches. Ten tabs later, you haven't written a word—you're just exhausted from comparing your messy Tuesday to twenty strangers' highlight reels.",
          sections: [
            {
              heading: "The Advice Buffet & Stacking Tools on Tools",
              type: "reality",
              paragraphs: [
                "Most productivity advice treats your brain like an empty shelf where you can keep piling new habits forever. That's the **advice buffet** trap: a 60-page PDF with 47 tactics, three different note-taking apps, and a rigid morning routine built by someone who has zero teaching hours, zero wet-lab failures, and zero small children waking up at 6 AM.",
                "When I built the Edge Academia Quick Start Guide, my first real move was burning the stack. Stacking tools on top of tools doesn't fix overwhelm—it *is* the overwhelm. Worse, scrolling through other people's routines triggers **workplace FoMO (Fear of Missing Out)** [[ref:budnick-2020-workplace-fomo]] and upward **social comparison** [[ref:festinger-1954-social-comparison]]: you compare your backstage struggles to everyone else's curated Google Scholar profile."
              ],
              bullets: [
                "**Survivorship bias in academia:** Senior faculty often prescribe whatever worked when funding, class sizes, and email volume looked completely different—or they forgot the 80% of messy days behind their CV.",
                "**Context blindness:** Advice meant for a solo software founder fails instantly in a collaborative lab with IRB (ethics review) delays, co-author bottlenecks, and teaching duties.",
                "**Over-optimization fragility:** If your routine requires five apps, perfect sleep, and an uninterrupted cabin in the woods, it will shatter by Wednesday."
              ]
            },
            {
              heading: "Autonomy, Competence & Why Ownership Wins",
              type: "science",
              paragraphs: [
                "Self-Determination Theory (SDT) identifies three core psychological needs behind sustained intrinsic motivation and well-being: **Autonomy** (feeling you chose the path), **Competence** (feeling your actions actually work), and **Relatedness** [[ref:ryan-2000-sdt]]. Following someone else's rigid productivity dogma destroys Autonomy immediately—which is why you rebel against your own calendar three days after copying a guru's schedule.",
                "Social Comparison Theory explains the second drag: when objective progress signals are scarce—and peer review takes months—we constantly measure ourselves upward against peers [[ref:festinger-1954-social-comparison]]. Add Workplace FoMO (Fear of Missing Out)—the anxious urge to stay plugged into every Slack thread, preprint, and email so nothing slips past you [[ref:budnick-2020-workplace-fomo]]—and you spend your best morning energy reacting to other people's urgency."
              ],
              callout: {
                label: "Filter Rule",
                text: "Every piece of advice is merely a hypothesis until it survives two weeks inside your actual calendar and energy constraints."
              }
            },
            {
              heading: "The 3-Step Advice Triage Protocol",
              type: "protocol",
              paragraphs: [
                "From today on, stop feeling like academia—and productivity advice—just happens to you. Run every tactic, including the ones in this course, through this three-step filter:"
              ],
              steps: [
                {
                  title: "1. Spot the assumption behind the tip",
                  detail:
                    "Ask: What schedule, seniority, or support does this tactic quietly assume? If a rule assumes four uninterrupted hours every morning and you teach at 9 AM, reject the wrapper and look only for the underlying mechanism."
                },
                {
                  title: "2. Run a single-variable test slot",
                  detail:
                    "Pick ONE idea to test for 7–14 days. Write down what you expect to change (e.g., '3 mornings with 60 minutes of drafting before checking email') and ban yourself from adding a second new tactic during that window."
                },
                {
                  title: "3. Keep, adapt, or burn without guilt",
                  detail:
                    "At the end of the test, ask two questions: Did my real research move? And could I imagine still doing this six months from now? If no, burn it—even if 50,000 people liked the thread."
                }
              ]
            },
            {
              heading: "Rejecting 'Write 2,000 Words at 5 AM'",
              type: "example",
              paragraphs: [
                "Henrik, a postdoc in epidemiology with two toddlers, kept failing a popular '5 AM miracle writing club' recommendation. By 9 AM he was foggy, irritable, and already behind on daycare drop-off, which fueled the classic guilt spiral.",
                "Applying the Advice Triage Protocol, he extracted the mechanism (write before reactive communication) and discarded the 5 AM wrapper. His N=1 test moved the protected 60-minute block to 8:45 AM right after drop-off, with email closed until 10 AM. Result: four consistent writing mornings a week, zero 5 AM misery, and a complete Methods draft in three weeks."
              ]
            },
            {
              heading: "Common Advice Mistakes to Stop Making",
              type: "pitfalls",
              paragraphs: [
                "Notice how subtly the advice buffet sneaks back in during stressful weeks:"
              ],
              bullets: [
                "**Tool-hopping as procrastination:** Spending Sunday rebuilding your Notion dashboard or reference manager tags instead of outlining Monday's paper section.",
                "**Treating a bad day as proof a mechanism failed:** Testing an idea once on four hours of sleep and declaring 'morning blocks don't work for me.' Give clean tests at least 5–7 real attempts."
              ]
            }
          ],
          exercise: {
            title: "Burn Your Advice Stack",
            prompt:
              "Clear mental RAM by listing the imported rules currently creating guilt, then pick the single hypothesis you will actually test first.",
            fields: [
              {
                id: "c1-m1-burn",
                label: "List 2–3 productivity rules or apps you are officially 'burning' for the next 4 weeks",
                placeholder:
                  "e.g., Checking Twitter/X academic threads for tips, color-coding my to-do app, forcing 5 AM starts.",
                type: "textarea"
              },
              {
                id: "c1-m1-test",
                label: "What is the ONE mechanism you will test cleanly over the next 7–14 days?",
                placeholder: "e.g., 60–90 min manuscript work before opening inbox, 4 days this week.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "The advice buffet fails because it piles tactics onto a broken Operating System (OS) and ignores your real constraints.",
            "Autonomy and Competence drive sustainable motivation—adapt mechanisms to fit your life instead of obeying guru wrappers.",
            "Test one hypothesis at a time for 7–14 days, keep what moves real scholarship, and burn the rest without guilt."
          ],
          citationIds: [
            "ref:ryan-2000-sdt",
            "ref:festinger-1954-social-comparison",
            "ref:budnick-2020-workplace-fomo"
          ]
        }
      ]
    },
    {
      id: "c1-m2",
      number: "Module 2",
      title: "Open minds and systems",
      summary:
        "See your week as an input-output system so you can spot which daily inputs actually create finished manuscripts—without lying to yourself about timelines.",
      lessons: [
        {
          id: "c1-m2-l1",
          number: "1.2",
          title: "See Your Week as an Input–Output System: Connect Sleep, Focus & Drafts",
          duration: "8 min",
          hook:
            "Ask a PhD candidate why last week went badly and they'll tell you a personality story: 'I was lazy,' 'I had no motivation,' or 'I'm just terrible at estimating.' Ask an engineer why a pipeline dropped throughput and they look at inputs, bottlenecks, and noise. Until you look at your research week as an input–output system, every bad Friday feels like a moral verdict instead of a diagnostic clue.",
          sections: [
            {
              heading: "Inputs Go In, Outputs Come Out",
              type: "reality",
              paragraphs: [
                "Sleep, morning movement, deep reading, clear priorities, and protected quiet blocks go in. Focused hours, finished figures, drafted subsections, and submitted papers come out. It really is that mechanical underneath—and yet academia trains us to obsess over the lagging output (acceptances, grants, thesis defense) while ignoring the daily inputs that generate it.",
                "When we ignore the system, two cognitive biases hijack how we interpret our week. First, **negativity bias** gives one bad afternoon or a harsh advisor comment a markedly stronger, longer-lasting psychological impact than several solid mornings [[ref:baumeister-2001-negativity-bias]]. Second, **actor–observer attribution asymmetry** twists the story: when a colleague misses a deadline, we see their impossible teaching load; when *we* fall short, we blame our character [[ref:jones-1971-attribution-asymmetry]]."
              ]
            },
            {
              heading: "The Planning Fallacy & Outside-View Calibration",
              type: "science",
              paragraphs: [
                "If you've ever promised yourself 'I'll knock out the whole Discussion section this weekend' and barely finished the first two paragraphs, you ran straight into the **Planning Fallacy**. In a classic study of senior honors theses, Buehler, Griffin, and Ross found students predicted completion in an average of **33.9 days** (and **48.7 days** even in their *worst-case* estimate), while actual completion took **55.5 days**—fewer than **30%** finished by their predicted date [[ref:buehler-1994-planning-fallacy]].",
                "Why? Because our brains default to the optimistic **inside view**: imagining an ideal script where code compiles on the first run, PDFs never crash, and nobody emails an urgent admin form. Switching to an **outside view**—using empirical baseline logs of how long your real drafting and analysis blocks actually take—cuts the planning fallacy and turns weekly planning into real science [[ref:buehler-1994-planning-fallacy]]."
              ],
              callout: {
                label: "Empirical Reality Check",
                text: "Your optimistic plan isn't a schedule—it's a best-case scenario. Systems run on your real baseline data, not your fantasy Tuesday."
              }
            },
            {
              heading: "The Weekly Input–Output Diagnostic Loop",
              type: "protocol",
              paragraphs: [
                "To spot which change actually caused which result, keep an open mind and run a simple weekly systems log:"
              ],
              steps: [
                {
                  title: "1. Track 3–4 leading inputs (not 20)",
                  detail:
                    "Pick the inputs closest to your output: hours of sleep, morning walk/priming done, number of uninterrupted morning blocks, and inbox-delay compliance."
                },
                {
                  title: "2. Log 1–2 concrete outputs",
                  detail:
                    "Record tangible progress: words drafted, R scripts debugged, papers synthesized, or manuscript subsections marked complete."
                },
                {
                  title: "3. Connect cause to effect on Friday",
                  detail:
                    "Look at your best block and your worst block of the week. What differed in the 12 hours before each? Keep the input that preceded your best output."
                }
              ]
            },
            {
              heading: "Spotting the Hidden Bottleneck in a Wet-Lab Postdoc",
              type: "example",
              paragraphs: [
                "Tomas, a biochemistry postdoc, thought he lacked 'writing stamina' because his Thursday afternoon manuscript sessions always collapsed after 20 minutes. When he logged two weeks of inputs and outputs, the pattern jumped off the page: on Tuesdays and Wednesdays he slept under six hours prepping assays and scheduled zero recovery before trying to write on Thursday at 3 PM.",
                "He didn't need a writing course to fix Thursday's collapse—he moved two 75-minute writing blocks to Monday and Wednesday at 8:30 AM before entering the lab. Output jumped from ~250 painful words a week to 1,400 clean words without adding a single work hour."
              ]
            },
            {
              heading: "System Blind Spots to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Even analytical researchers sabotage system tracking in two predictable ways:"
              ],
              bullets: [
                "**Confusing correlation hunting with spreadsheet obsession:** Spending 45 minutes a day tracking 18 biometrics in a spreadsheet leaves no energy to write. Three checkboxes and one output note are plenty.",
                "**Judging character from a broken input:** Never write 'I was useless today' in your notes. Write 'Slept 5.5h + checked Slack at 8:10 AM -> 0 deep blocks.' Fix the input."
              ]
            }
          ],
          exercise: {
            title: "Map Your Input–Output Baseline",
            prompt:
              "Use an 'outside view' on your last 7 days to connect what went into your week with what actually came out.",
            fields: [
              {
                id: "c1-m2-best",
                label: "Your best focused session in the past 2 weeks: what inputs preceded it?",
                placeholder:
                  "e.g., Slept 7.5h, walked 20 min, closed email, worked at 9 AM on one clear subsection.",
                type: "textarea"
              },
              {
                id: "c1-m2-worst",
                label: "Your worst/most stalled session: what inputs preceded it?",
                placeholder:
                  "e.g., Opened inbox first, had a vague 'work on paper' goal, 11 AM meeting looming.",
                type: "textarea"
              },
              {
                id: "c1-m2-inputs",
                label: "Which 3 inputs will you track for the next 7 days?",
                placeholder: "e.g., 1) Sleep >= 7h, 2) Morning walk, 3) Protected 90-min block before email.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Treat your week as an input–output system: sleep, movement, and block protection drive research output.",
            "The Planning Fallacy makes optimistic 'inside-view' schedules fail; calibrate against empirical outside-view baselines.",
            "Replace moral self-blame with input debugging—every bad day tells you which upstream lever slipped."
          ],
          citationIds: [
            "ref:buehler-1994-planning-fallacy",
            "ref:baumeister-2001-negativity-bias",
            "ref:jones-1971-attribution-asymmetry"
          ]
        }
      ]
    },
    {
      id: "c1-m3",
      number: "Module 3",
      title: "The Power Audit",
      summary:
        "Map last week into the four Eisenhower quadrants rebuilt for academia—and reclaim hours of deep research without working longer days.",
      lessons: [
        {
          id: "c1-m3-l1",
          number: "1.3",
          title: "The Academic Eisenhower Matrix: Spot Time Leaks & Reclaim Deep-Work Hours",
          duration: "9 min",
          hook:
            "Every academic tells me the same thing: 'Simo, I'm working 45 to 55 hours a week, and my papers still aren't moving.' Then they spend five minutes filling out the Power Audit—our academic rebuild of the Eisenhower Matrix—and stare at the stacked bar in shock. Most weeks, less than 15% of their hours landed on the work that actually decides their career. No wonder they feel exhausted and behind at the exact same time.",
          sections: [
            {
              heading: "Why Busy Weeks Produce Zero Career Momentum",
              type: "reality",
              paragraphs: [
                "If you don't audit your hours honestly, urgency runs your calendar by default. Everything in academia arrives dressed as an emergency: a department form due at 4 PM, a student question on Slack, a co-author asking for 'quick feedback,' a reviewer deadline you pushed off for three weeks. Meanwhile, drafting the new manuscript, designing the next study, and writing the grant narrative never scream at you—until six months vanish.",
                "Worse, hopping back and forth between reactive tasks and 'a quick paragraph of writing' creates brutal **attention residue** [[ref:leroy-2009-attention-residue]]. When you leave an unfinished email or admin thread to open your paper, part of your working memory stays stuck on the previous task—leaving your analytical writing shallow and slow."
              ]
            },
            {
              heading: "The 4 Academic Quadrants & Interrupted Work Cost",
              type: "science",
              paragraphs: [
                "Building on Dwight Eisenhower's Urgent–Important distinction formalized by Stephen Covey [[ref:covey-1989-7habits]], the **Power Audit** sorts your real Monday–Sunday workweek into four buckets:",
                "In workplace field observations, **Gloria Mark, Victor Gonzalez, and Justin Harris (2005)** found it takes roughly **23 minutes** (23 min 15 sec on average) to regain original task depth after an interruption [[ref:mark-2005-interruption-cost]]. In a follow-up controlled experiment, **Mark, Gudith, and Klocke (2008)** showed that interrupted workers often compensate by working faster—yet pay a steep penalty in **higher stress, frustration, time pressure, and perceived workload** [[ref:mark-2008-interrupted-work]]. Cal Newport draws the same line between **Deep Work** and **Shallow Work** [[ref:newport-2016-deep-work]]: pseudo-productivity (fast Slack replies and messy calendars) feels urgent, while only Deep Work in Quadrant 2 (Important, Not Urgent) builds irreplaceable scholarship."
              ],
              bullets: [
                "**Q1 — Urgent & Important (Firefighting):** Last-minute grant revisions, reviewer comments due tomorrow, crisis teaching fixes. Necessary when real, toxic as a permanent lifestyle.",
                "**Q2 — Important, Not Urgent ★ ('The Zone'):** Manuscript drafting, deep reading, data analysis, strategic research design, grant planning. Top performers aim for **40%+** of work hours here.",
                "**Q3 — Urgent, Not Important (Busywork Trap):** Pointless meetings, routine admin forms, non-urgent Slack pings, other people's priorities disguised as your emergencies.",
                "**Q4 — Not Urgent, Not Important (Drains):** Doomscrolling, YouTube rabbit holes, overthinking a two-line email for 25 minutes."
              ],
              callout: {
                label: "The Reality Check Formula",
                text: "You don't need an 80-hour week. Reclaiming just **25% of your Q3 + Q4 hours** and shifting them into Q2 adds hours of deep research every week—often **100 to 250+ extra hours of real scholarship per year**."
              }
            },
            {
              heading: "How to Run Your 5-Minute Power Audit",
              type: "protocol",
              paragraphs: [
                "Open **Interactive Tool: Power Audit** in the Tools tab (or draw a 2×2 grid on paper) and map your *actual* last seven days—not your idealized week:"
              ],
              steps: [
                {
                  title: "1. Pull your calendar and browser history",
                  detail:
                    "Memory lies toward aspiration [[ref:buehler-1994-planning-fallacy]]. Glance at last week's sent emails, calendar blocks, and Git/document timestamps so your hour estimates are brutally honest."
                },
                {
                  title: "2. List tasks and hours in Q1–Q4",
                  detail:
                    "Assign real hours (in 0.5h increments) to each quadrant. Don't flatter yourself by putting 'organizing PDF folders' or 'inbox triage' in Q2—those are Q3/Q4."
                },
                {
                  title: "3. Read your Q2 share & Reality Check",
                  detail:
                    "Check your Q2 percentage against the 40%+ benchmark, then note the 25% reclamation target from Q3 + Q4. Pick ONE specific Q3/Q4 leak to cut starting tomorrow."
                }
              ]
            },
            {
              heading: "An Assistant Professor's 12% Wake-Up Call",
              type: "example",
              paragraphs: [
                "Dr. Daniel, a first-year assistant professor, logged a 48-hour week into Power Audit: **14h in Q1** (rushed lecture slides and overdue peer reviews), **6h in Q2** (12.5%—barely touching his flagship R01 major research grant paper), **21h in Q3** (committee chatter, unscheduled student drop-ins, Slack), and **7h in Q4** (social media + email over-polishing).",
                "Notice the Reality Check math: 25% of **(21 + 7) = 7.0 hours** reclaimed per week—taking his Q2 deep work from **6h to 13h/week**, or **364 extra hours of meaningful research per year** without working one minute past 5 PM. He didn't need more hustle; he needed to stop treating every Q3 ping as a 911 call."
              ]
            },
            {
              heading: "Audit Mistakes That Hide the Leak",
              type: "pitfalls",
              paragraphs: [
                "Watch for these two sneaky illusions when filling out your matrix:"
              ],
              bullets: [
                "**Disguising Q3 as Q2:** Telling yourself 'clearing my inbox helps me write later' or 'that optional seminar counts as research.' Only work that directly advances papers, grants, core teaching craft, or strategic thinking belongs in Q2.",
                "**Trying to eliminate Q1 overnight:** Some Q1 crises are real (deadlines happen). The game is starving Q3 and Q4 first so Q2 shrinks Q1 over the next month."
              ]
            }
          ],
          exercise: {
            title: "Run Your Power Audit Baseline",
            prompt:
              "Complete **Interactive Tool: Power Audit** in the Tools tab (or fill out the summary below) for your last full week.",
            fields: [
              {
                id: "c1-m3-hours",
                label: "Estimated weekly hours by quadrant — Q1 (Urgent & Important) / Q2 (Important, Not Urgent) / Q3 (Urgent, Not Important) / Q4 (Not Urgent, Not Important) — and your Q2 %",
                placeholder: "e.g., Q1: 10h, Q2: 6h, Q3: 18h, Q4: 6h -> Total 40h (Q2 = 15%).",
                type: "text"
              },
              {
                id: "c1-m3-reclaim",
                label: "Which specific Q3/Q4 (busywork & distraction) activities make up your first 25% reclamation target?",
                placeholder:
                  "e.g., Checking Slack/email continuously (save 4h), attending optional status meeting (1.5h), late-afternoon scrolling (1.5h).",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Most drowning academics spend under 15–20% of their week in Q2 (Important, Not Urgent — 'The Zone'); top performers aim for 40%+.",
            "Attention residue and task switching destroy deep writing quality while inflating stress.",
            "Reclaiming just 25% of Q3 (Urgent, Not Important) + Q4 (Not Urgent, Not Important) hours immediately unlocks hundreds of Q2 (Important, Not Urgent) research hours per year—without adding work hours."
          ],
          citationIds: [
            "ref:covey-1989-7habits",
            "ref:leroy-2009-attention-residue",
            "ref:mark-2005-interruption-cost",
            "ref:mark-2008-interrupted-work",
            "ref:newport-2016-deep-work",
            "ref:buehler-1994-planning-fallacy"
          ]
        }
      ]
    },
    {
      id: "c1-m4",
      number: "Module 4",
      title: "Three questions that create time",
      summary:
        "Stop trying to 'manage' a bloated schedule. Use three ruthless questions to cut what leads nowhere, install 90-minute Power Blocks, and build your Minimum Awesome Repeatable Week.",
      lessons: [
        {
          id: "c1-m4-l1",
          number: "1.4",
          title: "Subtract Low-Leverage Noise, Protect Power Blocks & Build a Repeatable Floor",
          duration: "9 min",
          hook:
            "Once you see your Power Audit numbers, the next mistake is trying to squeeze 90 minutes of deep writing onto an already full 45-hour week. That doesn't create time—it creates Tuesday burnout. Time in academia isn't 'found' by optimizing your calendar font. It's created by subtraction, box sizing, and defining a week you can actually repeat when life gets messy.",
          sections: [
            {
              heading: "Why Time Management Without Subtraction Fails",
              type: "reality",
              paragraphs: [
                "Academics are world champions at saying yes. Yes to reviewing a mediocre paper on Friday night. Yes to a fourth co-authored side project with fuzzy ownership. Yes to formatting supplementary tables manually for three hours because 'it's faster than asking.' Then you wonder why your main manuscript sits untouched.",
                "Even when you do clear a free afternoon, open-ended time evaporates. Give a literature review section a whole free Friday and you'll spend three hours renaming PDFs, checking citations, and tinkering with wording without finishing a page."
              ]
            },
            {
              heading: "Parkinson's Law, Brief Daily Sessions & Recovery",
              type: "science",
              paragraphs: [
                "In 1955, C. Northcote Parkinson stated the law every academic recognizes: **'Work expands so as to fill the time available for its completion'** [[ref:parkinson-1955-law]]. Twelve years later, Bryan and Locke proved why in the lab: time limits directly alter the internal performance goals people set [[ref:bryan-1967-parkinson]]. Give a task four loose hours and your pacing goal drops; box it into one protected **90-minute Power Block** and effort sharpens without sacrificing quality.",
                "The same principle drives Robert Boice's famous longitudinal studies of university faculty: brief daily writers (15–30+ minutes on fixed schedules) dramatically outwrote binge marathoners waiting for 'a clear Friday,' with far less writer's block [[ref:boice-1990-professors-as-writers]]—a finding Paul Silvia operationalized into treating writing as scheduled calendar appointments [[ref:silvia-2018-write-a-lot]]. And when work stops, **psychological detachment** is non-negotiable: Sonnentag and Fritz showed that mentally switching off after work is a primary buffer against chronic exhaustion [[ref:sonnentag-2007-detachment]]."
              ],
              callout: {
                label: "Who Not How",
                text: "Dan Sullivan and Benjamin Hardy point out that chronic procrastination often signals the **wrong task**, the **wrong person** (something a collaborator, RA [Research Assistant], or script should handle), or the **wrong size** [[ref:sullivan-2020-who-not-how]]."
              }
            },
            {
              heading: "The 3 Questions That Create Time",
              type: "protocol",
              paragraphs: [
                "Sit down with your Power Audit results and answer these three questions in order—never skip Question 1:"
              ],
              steps: [
                {
                  title: "Question 1: What leads nowhere that I can eliminate, decline, or hand off?",
                  detail:
                    "Apply the 80/20 Pareto lens (the ~20% of tasks causing ~80% of your time drain) to your Q3 (Urgent, Not Important busywork) list. Which recurring meetings can become an email update? Which low-fit review requests, side projects, or manual formatting chores belong to 'Who, Not How' [[ref:sullivan-2020-who-not-how]]? Cut at least two hours of dead weight before adding anything."
                },
                {
                  title: "Question 2: What career-changing Q2 (Important, Not Urgent) work takes those reclaimed slots?",
                  detail:
                    "Immediately lock those newly freed hours as non-negotiable morning **90-minute Power Blocks** (or 25–50 min blocks if tight) before email/Slack [[ref:parkinson-1955-law]] [[ref:silvia-2018-write-a-lot]]. An unscheduled hole in your calendar gets re-colonized by Q3 busywork within 48 hours."
                },
                {
                  title: "Question 3: What is my Minimum Awesome Repeatable Week?",
                  detail:
                    "Define the sustainable baseline you can hit even during teaching crunch or family chaos—for instance, four 90-minute Q2 (Important, Not Urgent) blocks, five morning walks, and hard evening detachment by 6 PM [[ref:sonnentag-2007-detachment]]. Five out of seven days beats burning out by Wednesday."
                }
              ]
            },
            {
              heading: "Designing a 6-Hour Weekly Paper Engine",
              type: "example",
              paragraphs: [
                "Elena, a fourth-year sociology PhD, looked at her Q3 (Urgent, Not Important) audit and found 5 hours/week disappearing into two lab check-in meetings where she only spoke for three minutes, plus volunteering to manually clean survey CSVs for another student.",
                "Using Question 1, she proposed asynchronous Slack status updates for one meeting and shared a Python cleaning script instead of doing the CSV work by hand—freeing 4.5 hours. Using Question 2, she immediately booked four **8:30–10:00 AM Power Blocks** (Mon, Tue, Thu, Fri) dedicated strictly to Chapter 3. Using Question 3, she set her Minimum Awesome Repeatable Week to **3 of 4 blocks** plus a Friday 5 PM hard stop. Her output doubled while her evenings became completely work-free."
              ]
            },
            {
              heading: "Pitfalls When Reclaiming Calendar Space",
              type: "pitfalls",
              paragraphs: [
                "Watch out for two traps right after you cut Q3 (Urgent, Not Important) noise:"
              ],
              bullets: [
                "**Leaving empty slots unnamed:** If your calendar just says 'Free' or 'Research,' someone will book over it or you'll check email. Name the exact paper and subsection.",
                "**Building a 'best-case week' instead of a repeatable week:** If your plan requires 100% energy Monday through Saturday, it is fragile by design. Build for your normal Tuesday."
              ]
            }
          ],
          exercise: {
            title: "Your Three Questions Worksheet",
            prompt:
              "Create real Quadrant 2 (Important, Not Urgent) hours right now by answering all three questions specifically for next week.",
            fields: [
              {
                id: "c1-m4-q1",
                label: "Question 1 (Subtract): 2–3 low-yield obligations or busywork tasks you will drop, shrink, delegate, or say no to",
                placeholder:
                  "e.g., Decline extra peer review this month; batch advisor updates into one Tuesday note; mute Slack until 11 AM.",
                type: "textarea"
              },
              {
                id: "c1-m4-q2",
                label: "Question 2 (Replace): Your exact protected Quadrant 2 (Important, Not Urgent) Power Block days & times",
                placeholder: "e.g., Mon / Tue / Thu / Fri 08:30–10:00 AM — Paper X Results & Discussion.",
                type: "text"
              },
              {
                id: "c1-m4-q3",
                label: "Question 3 (Minimum Awesome Repeatable Week): Your non-negotiable weekly floor + shutdown time",
                placeholder:
                  "e.g., At least 3 morning Power Blocks + 4 walks + laptop closed by 17:30.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Time isn't 'found'—it is created by subtracting Q3 (Urgent, Not Important) busywork and immediately filling the vacuum with named Q2 (Important, Not Urgent) deep-work blocks.",
            "Parkinson's Law cuts both ways: bounding work into 90-minute Power Blocks sharpens pacing and beats open-ended marathon days.",
            "Design a Minimum Awesome Repeatable Week with hard detachment rather than an unsustainable heroic sprint."
          ],
          citationIds: [
            "ref:parkinson-1955-law",
            "ref:bryan-1967-parkinson",
            "ref:boice-1990-professors-as-writers",
            "ref:silvia-2018-write-a-lot",
            "ref:sullivan-2020-who-not-how",
            "ref:sonnentag-2007-detachment"
          ]
        }
      ]
    },
    {
      id: "c1-m5",
      number: "Module 5",
      title: "The North Star goal",
      summary:
        "Turn vague thesis anxiety into one magnetic 12-week North Star goal—specific enough that your brain knows exactly what to do on Monday at 8:30 AM.",
      lessons: [
        {
          id: "c1-m5-l1",
          number: "1.5",
          title: "Magnetic 12-Week Goals: Turn Vague Ambitions into One Unmistakable Deliverable",
          duration: "9 min",
          hook:
            "Look at most academics' goal lists: 'Make good progress on my dissertation,' 'Publish more this year,' 'Finish analysis.' Now imagine sitting down at 8:30 AM on Monday with 'Make good progress on my dissertation' staring back at you. What does your brain do? It freezes, senses ambiguity, and opens your inbox for a quick hit of clear, solvable tasks. Ambiguity is the silent fuel of procrastination.",
          sections: [
            {
              heading: "Why Annual & Vague Goals Die by Week Three",
              type: "reality",
              paragraphs: [
                "Academia loves either tiny daily to-do lists that add up to nowhere, or massive 3-to-5-year horizons ('graduate,' 'get tenure') that feel hopelessly far away. Under Piers Steel's **Temporal Motivation Theory**, motivation drops sharply as Delay increases and Expectancy feels fuzzy [[ref:steel-2007-procrastination]]. A deadline twelve months away has almost zero behavioral pull today.",
                "Even worse, most researchers run four or five 'top priority' papers at the exact same time. When five manuscripts have Priority #1, none of them cross the submission line—they all sit at 70% done while your confidence erodes."
              ]
            },
            {
              heading: "Why 12 Weeks + Goal Specificity Work",
              type: "science",
              paragraphs: [
                "Brian Moran and Michael Lennington's **12-Week execution cycle** compresses distant annual complacency into an 84-day sprint where every single week matters [[ref:moran-2013-12-week-year]]. In academia, 12 weeks maps almost magically onto a semester block and is long enough to take one real paper from messy notes or partial data to a submitted manuscript—without feeling impossible.",
                "Locke and Latham's 35-year **Goal-Setting Theory** proves why vague 'do your best' intentions consistently underperform specific, challenging goals [[ref:locke-2002-goal-setting]]. Specific goals activate four mechanisms—**Direction**, **Effort**, **Persistence**, and **Task Strategies**—and when a research phase is novel or complex (like learning a new statistical pipeline), framing explicit **learning/process milestones** beats pure outcome pressure. Pair that with a durable writer identity ('I am someone who ships papers') rather than fragile streak-chasing, which Evans and McPherson showed multiplies long-term payoff [[ref:evans-2015-musical-identity]]."
              ],
              callout: {
                label: "The Monday 8:30 AM Test",
                text: "A true North Star goal passes one test: if you wake up foggy on Monday morning, can you translate the goal into a 30-minute task in under ten seconds?"
              }
            },
            {
              heading: "Building Your 12-Week SMART+ (SMARTER) Goal in LaunchPad",
              type: "protocol",
              paragraphs: [
                "Inside **Interactive Tool: LaunchPad** (12-Week Sprint mode), we build a **SMARTER** goal (referred to as **SMART+** inside LaunchPad)—starting with the five **SMART** fundamentals (*Specific, Measurable, Achievable, Relevant, Time-bound*) before charging it with emotional Pleasure and Pain anchors in Module 6. Follow this four-part build:"
              ],
              steps: [
                {
                  title: "1. Prime your state (90 seconds)",
                  detail:
                    "Don't set a 12-week vision while slumped in inbox dread. Stand up, do 20 jumping jacks or walk around the room, or put on one energizing track—shift physiology first."
                },
                {
                  title: "2. Pick ONE primary 12-week target",
                  detail:
                    "Choose the single paper, chapter, or grant submission that will change your year if completed. Everything else moves to maintenance mode for 84 days."
                },
                {
                  title: "3. Sharpen all 5 SMART dimensions",
                  detail:
                    "Make it **Specific** (exact manuscript & target journal/conference), **Measurable** (submitted PDF + cover letter + 12 weekly milestones), **Achievable** (calibrated to your outside-view hours), **Relevant** (aligned with PhD/career leverage), and **Time-bound** (exact date 84 days from today)."
                },
                {
                  title: "4. Run the SMART Check",
                  detail:
                    "Verify in LaunchPad that none of the five dimensions rely on wishful thinking like 'finish soon' or 'work harder on draft.'"
                }
              ]
            },
            {
              heading: "From Fuzzy Wish to Magnetic North Star",
              type: "example",
              paragraphs: [
                "**Before (Dead on Arrival):** *'Work hard on my sleep-monitoring paper and try to submit it this semester.'* Zero target venue, zero measurable weekly slices, zero deadline.",
                "**After (12-Week North Star):** *'By May 18 (Week 12), submit a complete first-author manuscript on the wearable-sleep pilot study (Introduction, Methods, Results with 4 finalized figures, Discussion, and formatted references) to JMIR mHealth and uHealth, built through four 90-minute Q2 (Important, Not Urgent) Power Blocks per week.'* Notice how Monday at 8:30 AM stops being a mystery: Week 1 is locking the outline and Figure 1."
              ]
            },
            {
              heading: "North Star Traps",
              type: "pitfalls",
              paragraphs: [
                "Two classic academic habits ruin 12-week goals on Day 1:"
              ],
              bullets: [
                "**The '3 North Stars' illusion:** There is only one North Star in the sky. If you put three papers in LaunchPad as co-equal #1 goals, you're back to scattered guessing.",
                "**Outcome-only goals outside your control:** 'Get accepted in Nature by Week 12' isn't controllable; 'Submit complete, co-author-approved manuscript to [Venue] by [Date]' is 100% in your hands."
              ]
            }
          ],
          exercise: {
            title: "Draft Your 12-Week North Star Goal",
            prompt:
              "Draft your single 84-day goal and stress-test every SMART dimension (then lock it into LaunchPad's 12-Week Sprint tab).",
            fields: [
              {
                id: "c1-m5-draft",
                label: "Write your full 12-week SMART North Star statement (with exact deliverable, venue, and Day-84 date)",
                placeholder:
                  "e.g., By [Date], I will submit [Paper Title/Topic] as a complete manuscript to [Journal/Conference] by completing 4 weekly Q2 (Important, Not Urgent) Power Blocks.",
                type: "textarea"
              },
              {
                id: "c1-m5-check",
                label: "Monday 8:30 AM Clarity Check",
                type: "checklist",
                items: [
                  "Specific: Names the exact deliverable and target venue/committee",
                  "Measurable: Has an unmistakable binary done/not-done finish line",
                  "Achievable: Fits realistically inside my Minimum Awesome Repeatable Week",
                  "Relevant: Directly advances my highest-leverage PhD, publication, or career milestone",
                  "Time-bound: Anchored to a concrete 12-week (84-day) calendar date"
                ]
              }
            ]
          },
          keyTakeaways: [
            "12-week cycles defeat Temporal Motivation Theory's delay penalty while staying long enough to ship a complete paper.",
            "Specific, controllable submission goals outperform vague 'make progress' wishes by activating direction, effort, and task strategy.",
            "Pick ONE North Star per 84-day sprint—three simultaneous priorities guarantee zero finished outputs."
          ],
          citationIds: [
            "ref:moran-2013-12-week-year",
            "ref:locke-2002-goal-setting",
            "ref:steel-2007-procrastination",
            "ref:evans-2015-musical-identity"
          ]
        }
      ]
    },
    {
      id: "c1-m6",
      number: "Module 6",
      title: "Emotional juice",
      summary:
        "Why dry SMART (Specific, Measurable, Achievable, Relevant, Time-bound) goals sit untouched—and how dual-valence emotional anchoring (both Pleasure Vision and Pain Cost) turns logic into real daily pull.",
      lessons: [
        {
          id: "c1-m6-l1",
          number: "1.6",
          title: "SMARTER (SMART+) Goals: Anchor Both the Pleasure of Winning & Cost of Drifting",
          duration: "8 min",
          hook:
            "Here is a dirty secret about SMART goals: almost every burnt-out PhD has written a perfectly logical, measurable, time-bound goal on a sticky note... and ignored it by Thursday. Why? Because your prefrontal cortex understands logic, while the part of your brain that actually drags you away from morning email toward a scary blank page runs on emotion. Without emotional juice, a SMART goal is just homework.",
          sections: [
            {
              heading: "Why Rational Goals Still Lose to Task Dread",
              type: "reality",
              paragraphs: [
                "Think about what happens at 8:30 AM when you face an ugly statistical bug or a half-baked Discussion section. Your body feels subtle dread, uncertainty, and self-doubt. As Fuschia Sirois and Timothy Pychyl proved, procrastination is not a time-management problem—it is **short-term mood regulation**: you click over to your inbox or news tab to escape an uncomfortable emotion right now, dumping the cost onto your future self [[ref:sirois-2013-procrastination]].",
                "Dry bullet points cannot out-pull immediate mood repair. And if you only chase external prestige ('maybe this paper will make me look smart'), Brickman and Campbell's **Hedonic Treadmill** kicks in—you adapt within days of acceptance and immediately feel empty again [[ref:brickman-1971-hedonic-treadmill]]. You need real, personal emotional stakes attached to *doing* and *finishing* this sprint."
              ]
            },
            {
              heading: "Fantasy Realization Theory & Cardiovascular Energization",
              type: "science",
              paragraphs: [
                "Gabriele Oettingen's **Fantasy Realization Theory** explains why standard 'positive visualization' fails—and what actually creates biological drive [[ref:oettingen-2001-frt]] [[ref:oettingen-2012-ersp]]. People who only **indulge** in warm daydreams of publishing a paper feel relaxed too early; their systolic blood pressure actually *drops*, tricking the brain into thinking the prize is already won. People who only **dwell** on everything wrong in their PhD feel paralyzed.",
                "In a breakthrough 2009 study, Oettingen and colleagues measured **systolic blood pressure** and showed that **mental contrasting**—vividly tasting the desired future *and immediately confronting the present reality/cost of not acting*—causes physiological **energization** when expectations are viable, mobilizing effort straight into action [[ref:oettingen-2009-energization]]. Pairing realistic vision with honest **affective forecasting** [[ref:wilson-2005-affective-forecasting]] (including the **10-10-10 perspective**—asking how a choice will feel in 10 minutes, 10 months, and 10 years—on temporary discomfort) converts emotional energy into clean momentum."
              ],
              callout: {
                label: "SMART -> SMARTER (SMART+ in LaunchPad)",
                text: "SMARTER (called SMART+ in LaunchPad) upgrades a dry SMART goal with emotional juice: anchoring both **The Vision (Pleasure)** of winning and **The Cost (Pain)** of letting another 12 weeks slip."
              }
            },
            {
              heading: "Dual-Valence Anchoring in 5 Minutes",
              type: "protocol",
              paragraphs: [
                "Both the **Weekly Focus Planner** (Step 1 & Step 4) and **LaunchPad** (Step 4: Emotional Anchoring) require you to write both sides down—never just positive hype:"
              ],
              steps: [
                {
                  title: "1. Write The Vision (Pleasure Anchor)",
                  detail:
                    "Picture Tuesday morning in Week 13 after the paper is submitted. What changes in your chest? What becomes possible—vacation guilt-free, thesis chapter 2 done, job market CV strengthened? Write 3–5 vivid sensory sentences."
                },
                {
                  title: "2. Write The Cost (Pain Anchor)",
                  detail:
                    "Now look honestly at the counterfactual: if you let this sprint slide and stay trapped in Q3 (Urgent, Not Important) busywork, what stays exactly the same 12 weeks from today? What opportunity, confidence, or sleep do you lose? Harness that discomfort constructively."
                },
                {
                  title: "3. Read both anchors before Monday's first block",
                  detail:
                    "Take 30 seconds on Monday morning to reconnect with *why* this paper matters before opening the file. That single pause short-circuits mood-repair procrastination [[ref:sirois-2013-procrastination]]."
                }
              ]
            },
            {
              heading: "Pleasure & Pain Anchors for a Stalled Dissertation Paper",
              type: "example",
              paragraphs: [
                "**The Vision (Pleasure):** *'Submitting this manuscript on October 30 means I walk into November with my second dissertation chapter officially off my desk. I can visit my parents for the first weekend in months without secretly opening Overleaf at midnight, and I prove to myself I don't need deadline panic to ship serious work.'*",
                "**The Cost (Pain):** *'If I keep letting admin and endless extra reading push this draft to next semester, I'll spend Christmas break staring at the exact same 40% draft, explaining to my advisor why nothing moved again, and watching my defense timeline slip another six months.'* That contrast turns a sterile calendar appointment into genuine daily pull."
              ]
            },
            {
              heading: "Emotional Traps to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Don't let emotional anchoring drift into either extreme:"
              ],
              bullets: [
                "**Pure daydreaming (Indulging):** Spending 10 minutes imagining award speeches without naming the obstacle or the cost leaves you sleepy instead of energized [[ref:oettingen-2009-energization]].",
                "**Self-punishing shame spirals:** The Cost anchor is about *specific real consequences* of inaction—never 'I'm a fraud or loser.' Keep it concrete and factual."
              ]
            }
          ],
          exercise: {
            title: "Pour Emotional Juice Into Your North Star",
            prompt:
              "Upgrade your SMART goal to SMARTER (saved as SMART+ in LaunchPad) by writing both your Pleasure Vision and Pain Cost.",
            fields: [
              {
                id: "c1-m6-pleasure",
                label: "The Vision (Pleasure): What changes when you hit your 12-week North Star? What does Tuesday morning feel like?",
                placeholder:
                  "Write 3–5 concrete sentences about relief, autonomy, career unlocks, and reclaimed evenings.",
                type: "textarea"
              },
              {
                id: "c1-m6-pain",
                label: "The Cost (Pain): If you let this 12-week sprint slide, what stays stuck and what do you lose?",
                placeholder:
                  "Write 3–5 honest sentences about the real cost to your timeline, peace of mind, and confidence.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Procrastination is mood regulation, not laziness—dry SMART goals fail because they carry zero emotional pull.",
            "Mental contrasting pairs positive vision with present reality/cost to trigger measurable physiological energization.",
            "Write both your Pleasure Vision and Pain Cost in concrete detail so Monday morning resistance loses its grip."
          ],
          citationIds: [
            "ref:oettingen-2001-frt",
            "ref:oettingen-2009-energization",
            "ref:oettingen-2012-ersp",
            "ref:sirois-2013-procrastination",
            "ref:wilson-2005-affective-forecasting",
            "ref:brickman-1971-hedonic-treadmill"
          ]
        }
      ]
    },
    {
      id: "c1-m7",
      number: "Module 7",
      title: "The MCII engine",
      summary:
        "Install the full weekly, daily, and monthly execution loop—combining Weekly Planning, a 2-to-5-minute Daily WOOP (Wish, Outcome, Obstacle, Plan) ritual, and Monthly evidence check-ins built on MCII (Mental Contrasting with Implementation Intentions).",
      lessons: [
        {
          id: "c1-m7-l1",
          number: "1.7",
          title: "Mental Contrasting, Weekly Planning, Daily WOOP & Monthly Evidence Check-Ins",
          duration: "12 min",
          hook:
            "Now you have a 12-week North Star and real emotional fuel behind it. Here is the moment where most goal systems fall apart: Tuesday at 8:37 AM when an unexpected reviewer email lands, your code throws a cryptic error, or you feel foggy and think 'Maybe I'll just check Slack for five minutes first.' Willpower won't save you in that split second. Pre-compiled if–then circuitry will.",
          sections: [
            {
              heading: "Why Plans Collapse Between Sunday Night and Tuesday Morning",
              type: "reality",
              paragraphs: [
                "Good intentions are cheap on Sunday evening. By Tuesday morning, tired brains default to the path of lowest friction—unless you decided *in advance* exactly what you will do the moment your specific internal obstacle appears.",
                "That's what turns LaunchPad from a static goal box into an **execution engine**: three nested time loops—**Weekly Planning**, **Daily WOOP**, and **Monthly Prompts**—built directly on **MCII** (Mental Contrasting with Implementation Intentions)."
              ]
            },
            {
              heading: "The Science of MCII, If–Then Plans & Mastery Evidence",
              type: "science",
              paragraphs: [
                "Oettingen and Gollwitzer combined **Mental Contrasting** (solving goal commitment and energization) with **Implementation Intentions** (*If [situation Y], then I will [action Z]*, solving automatic action initiation) into **MCII**, operationalized practically as **WOOP** (*Wish, Outcome, Obstacle, Plan*) [[ref:oettingen-2010-mcii]] [[ref:oettingen-2014-woop]] [[ref:gollwitzer-1999-implementation]].",
                "The empirical track record is unusually strong for behavioral science: Gollwitzer and Sheeran's landmark meta-analysis across **94 independent tests** found implementation intentions produced a medium-to-large effect size (**Cohen's *d* = 0.65**) in goal attainment [[ref:gollwitzer-2006-meta]]. Meta-analyses specifically on combined MCII show small-to-moderate, durable goal attainment gains (**Hedges' *g* = 0.336** overall [[ref:wang-2021-mcii-meta]]; ***g* = 0.38** at 3 months [[ref:cross-2019-mc-meta]]), and in a randomized trial of overloaded medical residents, Saddawi-Konefka et al. found WOOP nearly **tripled** targeted study hours (median **4.3h vs. 1.5h**) [[ref:saddawi-konefka-2017-woop]].",
                "To close the loop, **Monthly Check-Ins** and end-of-block notes feed Albert Bandura's #1 driver of **Self-Efficacy**—documented **mastery experiences** [[ref:bandura-1977-self-efficacy]] [[ref:bandura-1997-self-efficacy]]—alongside Amabile's Progress Principle [[ref:amabile-2011-progress-principle]] and Leroy & Glomb's **Ready-to-Resume** shutdown bookmark so interrupted work doesn't bleed residue into tomorrow [[ref:leroy-2018-ready-to-resume]]."
              ],
              callout: {
                label: "Why 'If–Then' Beats 'Try Harder'",
                text: "An if–then plan delegates action to a situational cue (*If I feel dread opening RStudio... then I will run one 5-line plot check for 10 minutes*), bypassing fresh willpower entirely [[ref:gollwitzer-1999-implementation]]."
              }
            },
            {
              heading: "The 3-Cadence MCII Engine (Weekly, Daily, Monthly)",
              type: "protocol",
              paragraphs: [
                "Run these three lightweight cadences inside **LaunchPad** and the **Weekly Focus Planner**:"
              ],
              steps: [
                {
                  title: "1. Weekly Planning Ritual (10–15 min Sunday/Monday)",
                  detail:
                    "(a) Reflect on last week's milestone (*Yes / Partially / No*), what worked, and what to tweak. (b) Set ONE concrete Weekly Milestone toward your 12-week paper. (c) Visualize finishing it. (d) List 1–3 realistic internal barriers. (e) Pair each barrier with an exact **IF [barrier], THEN [action]** plan."
                },
                {
                  title: "2. Daily WOOP Morning Ritual (2–5 min, typically ~2 min)",
                  detail:
                    "Check off yesterday's wish (*Yes / Partially / No*) and capture one takeaway. Then write today's **W**ish (one concrete Power Block target), **O**utcome (best result), internal **O**bstacle (what inside you could derail this today?), and **P**lan (*If [obstacle], then I will [specific micro-action]*). At block end, jot a 30-second Ready-to-Resume line [[ref:leroy-2018-ready-to-resume]]."
                },
                {
                  title: "3. Monthly Prompts (Weeks 4–5, 8–9, 11–12) & Sprint Pods",
                  detail:
                    "Answer the three LaunchPad monthly reflection prompts: (1) What choices worked in how/when/where you worked? (2) What can you do now that felt impossible 4 weeks ago? (3) Who supported your progress—or what kept you from sharing it? This puts wins on the record so confidence has real evidence behind it [[ref:bandura-1977-self-efficacy]]. Pair these weekly and monthly loops with **LaunchPad Sprint Pods**—small peer accountability groups syncing daily WOOP commitments and weekly wins."
                }
              ]
            },
            {
              heading: "A Real Tuesday Morning WOOP + Ready-to-Resume",
              type: "example",
              paragraphs: [
                "**Weekly Milestone (Week 4):** Finish complete Results Section 3.2 (2 tables + 600 words of narrative).",
                "**Tuesday Daily WOOP:** **Wish:** Draft the 300-word explanation of Table 2 during my 8:30 AM Power Block. **Outcome:** Walk into lunch knowing Results 3.2 is genuinely half done and feel calm at lab meeting. **Obstacle:** Opening the manuscript feels heavy because Table 2 has an outlier I haven't re-checked, tempting me to open email 'just to warm up.' **Plan:** *If I feel the urge to check email instead of opening the draft, then I will close Chrome, set a 15-minute timer, and write three messy bullet points explaining Table 2 first.*",
                "**9:58 AM Ready-to-Resume Note:** *'Table 2 narrative drafted; tomorrow at 8:30 AM, check outlier participant #14 in script `clean_v3.R` line 82 and write subsection 3.3 opening.'*"
              ]
            },
            {
              heading: "Where Academics Break the MCII Engine",
              type: "pitfalls",
              paragraphs: [
                "Check your WOOP and Weekly Plans against these common errors:"
              ],
              bullets: [
                "**Blaming external obstacles in WOOP:** Writing 'Obstacle: my advisor interrupts me' leaves you helpless. Focus on the *internal* obstacle you control ('Obstacle: I feel obligated to answer Slack immediately instead of closing it for 90 minutes').",
                "**Vague 'Then' actions:** 'Then I will try to stay focused' is useless under stress. Specify the exact physical first move: 'Then I put my phone in the hallway drawer and write 3 bullet points.'"
              ]
            }
          ],
          exercise: {
            title: "Build Your First Weekly Plan + Daily WOOP",
            prompt:
              "Test the full MCII loop right now for tomorrow morning's Power Block (and transfer it into LaunchPad).",
            fields: [
              {
                id: "c1-m7-weekly",
                label: "This Week's Concrete Milestone toward your 12-Week North Star",
                placeholder:
                  "e.g., Complete full outline + draft 800 words of Methods section across 4 morning blocks.",
                type: "text"
              },
              {
                id: "c1-m7-woop",
                label: "Tomorrow's 2–5 Minute WOOP (Wish / Outcome / Internal Obstacle / If–Then Plan)",
                placeholder:
                  "W: Draft sampling subsection (300 words).\nO: Clear, relaxed momentum by 10 AM.\nO: Feeling unsure about exclusion criteria wording -> urge to over-read 10 PDFs.\nP: IF I feel tempted to open reference PDFs to 'prepare,' THEN I will write '[CHECK REF]' in brackets and finish 3 messy paragraphs first.",
                type: "textarea"
              },
              {
                id: "c1-m7-handoff",
                label: "Direction System Integration Checklist",
                type: "checklist",
                items: [
                  "Power Audit completed and 25% Q3/Q4 (Urgent/Non-Urgent low-value work) reclamation target identified",
                  "12-Week SMARTER (SMART+) North Star Goal with Pleasure & Pain anchors saved in LaunchPad",
                  "First Weekly Plan + Daily WOOP armed with concrete If–Then triggers",
                  "Ready to move to The Focus Reset (Execution subsystem) to bulletproof your 90-minute Power Blocks"
                ]
              }
            ]
          },
          keyTakeaways: [
            "MCII (Mental Contrasting with Implementation Intentions) / WOOP (Wish, Outcome, Obstacle, Plan) bridges intention and action—pairing mental contrasting with automatic **IF [obstacle], THEN [action]** triggers (a medium-to-large effect, Cohen's *d* = 0.65 across 94 tests).",
            "Three nested cadences (Weekly Plan, 2-to-5-minute Daily WOOP, Monthly Evidence Check-Ins) keep a 12-week paper moving without heroic bursts.",
            "Documented mastery wins and Ready-to-Resume notes build durable academic self-efficacy and protect tomorrow's focus."
          ],
          citationIds: [
            "ref:oettingen-2010-mcii",
            "ref:oettingen-2014-woop",
            "ref:gollwitzer-1999-implementation",
            "ref:gollwitzer-2006-meta",
            "ref:wang-2021-mcii-meta",
            "ref:cross-2019-mc-meta",
            "ref:saddawi-konefka-2017-woop",
            "ref:bandura-1977-self-efficacy",
            "ref:bandura-1997-self-efficacy",
            "ref:amabile-2011-progress-principle",
            "ref:leroy-2018-ready-to-resume"
          ]
        }
      ]
    }
  ]
});
