window.PowerTrio = window.PowerTrio || {};
window.PowerTrio.DATA = window.PowerTrio.DATA || { meta: null, courses: [], references: [] };

window.PowerTrio.DATA.meta = {
  title: "The PhD Power Trio",
  subtitle: "Your Academic Operating System",
  author: "Simo Hosio, PhD — Edge Academia",
  tagline: "Get more real research done in 90 minutes than you used to in a full day.",
  heroSummary:
    "Listen: you're smart enough, and you already work hard enough. If your days still vanish into reactive email, scattered drafts, and Sunday-night guilt, that isn't a character flaw—it's a plain old operating-system failure. Where you aim (Direction), whether you can hold deep attention when you sit down (Execution), and whether the daily writing runs without willpower (Automation) decide how much real scholarship you finish—reinforced by a cross-cutting **Resilience** layer (**MindFlip** and **Imposter Reset Protocol**) that keeps setbacks and self-doubt from derailing your week. Fix the system as one connected loop, and 1 + 1 + 1 = 4.",
  synthesisNote:
    "Three interlocking subsystems—Direction, Execution, and Automation—supported by daily Resilience tools, the Quick Start Guide, the Weekly Focus Planner, and companion bonus playbooks.",
  osDiagnosis: {
    brokenLoop: [
      "No clear direction",
      "Work on whatever feels urgent",
      "Can't focus",
      "Panic before deadline",
      "Heroic burst",
      "Burnout",
      "Guilt"
    ],
    enemy: "Academic Suffering Culture",
    coreEquation: "1 + 1 + 1 = 4",
    pillars: [
      {
        id: "direction",
        name: "Direction",
        courseId: "course-1",
        summary:
          "Know exactly what to work on and why. Audit where your hours actually go, cut the noise that leads nowhere, lock in one 12-week North Star goal with real emotional juice, and run it through weekly and daily MCII (Mental Contrasting with Implementation Intentions) and WOOP (Wish, Outcome, Obstacle, Plan) loops."
      },
      {
        id: "execution",
        name: "Execution",
        courseId: "course-2",
        summary:
          "Actually do the work when you sit down. Diagnose your biggest focus leaks across five controllable factors—Biology, Psychology, Environment, Behavior, and Social boundaries—until a protected 90-minute Power Block becomes your normal morning."
      },
      {
        id: "automation",
        name: "Automation",
        courseId: "course-3",
        summary:
          "Make daily writing and research progress run on zero willpower. Use BJ Fogg's B = MAP (Behavior = Motivation + Ability + Prompt) formula, the 50-word starter floor, habit stacking, the Gains Journal, and four concrete protocols for dismantling bad habits so consistency becomes automatic."
      }
    ],
    resilienceLayer: {
      name: "Resilience",
      tools: ["mindflip", "imposter-reset"],
      summary:
        "A cross-cutting mental resilience layer supporting Direction, Execution, and Automation: **MindFlip** keeps core research reframes in active retrieval rotation, while the **Imposter Reset Protocol** interrupts self-doubt spirals in five minutes when setbacks hit."
    }
  },
  bonuses: [
    {
      id: "bonus-sprint-planner",
      title: "The Focus Sprint Planner",
      summary:
        "Structured sprint-planning templates that turn a 12-week North Star milestone into concrete weekly and daily execution blocks."
    },
    {
      id: "bonus-north-star-navigator",
      title: "The North Star Navigator",
      summary:
        "A guided direction tool for clarifying long-horizon academic goals and translating them into one clear 12-week target."
    },
    {
      id: "bonus-sharp-grants",
      title: "The S.H.A.R.P. Grants Recording",
      summary:
        "A dedicated session showing how to apply the Direction and Execution frameworks directly to high-stakes academic grant writing."
    }
  ],
  quickStart: {
    title: "Quick Start Guide: Walk. Work. Win. (WWW)",
    subtitle: "Do more and burn out less with three tiny daily moves, done before lunch.",
    introParagraphs: [
      "Most quick-start guides hand you 47 tactics and a 60-page PDF, stacking tools on top of tools until you drown a little more. To build this one, I burned the stack. You don't need more complexity inside a messy, old, cluttered academic schedule—you need three moves so small they're ridiculously doable.",
      "**Walk. Work. Win. (WWW)** is one tiny daily move for each subsystem of your Academic Operating System. The order matters: each move leaves your brain in the exact state the next move needs. The morning **Walk** primes divergent thinking and restores directed attention [[ref:oppezzo-2014-walking]] [[ref:berman-2008-nature]]; that primed brain powers one protected 90-minute **Work** block before email or Slack [[ref:parkinson-1955-law]] [[ref:bryan-1967-parkinson]]; and logging three **Wins** before bed turns today's effort into an evidence file your brain wants to repeat tomorrow [[ref:seligman-2005-positive]] [[ref:amabile-2011-progress-principle]].",
      "Don't aim for a perfect 7/7 week and burn out by Wednesday. Five out of seven days beats heroic collapse—and after one week, the loop starts carrying itself.",
      "Start your one-week tracker by naming **this week's ONE career-altering result** at the top, then check off your daily Walk, Work, and Win boxes. Notice that the **Power Block** is usually the part that breaks first—focusing is a trainable skill rather than a personality trait, which is why **The Focus Reset** (Execution) trains it directly."
    ],
    trackerCue: "This week's ONE career-altering result: ______",
    whenBlockBreaks:
      "The Power Block is the hardest of the three moves because it asks for your full attention. When it breaks, focus is the trainable bottleneck—and the five-factor Focus Reset exists to fix it.",
    moves: [
      {
        id: "walk",
        step: "1. WALK",
        subtitle: "Your morning starter",
        protocol:
          "Get outside in the morning and walk for 20 to 45 minutes. Skip the podcast or audiobook on hard days—just you, fresh air, and your one big question for the day. Walking isn't just 'wellness': Stanford experiments show walking boosts divergent creative thinking by ~60% compared to sitting (with carryover after you sit back down) [[ref:oppezzo-2014-walking]], and walking in green space actively restores the depleted directed attention you burn through in deep research [[ref:berman-2008-nature]]. Half a paper outline untangles itself around kilometer two.",
        tinyVersion: "Bad day or tight morning? Just get out the door. Ten minutes counts.",
        identityAnchor: "I'm an academic who moves daily.",
        citationIds: ["ref:oppezzo-2014-walking", "ref:berman-2008-nature"]
      },
      {
        id: "work",
        step: "2. WORK",
        subtitle: "One Power Block (Direction + Execution)",
        protocol:
          "Before lunch, before email, before Slack, execute one 90-minute Power Block on the single most important result you can move today. Phone in another room (mere physical presence drains working memory) [[ref:ward-2017-brain-drain]], door closed, ambient music on. Follow two rules: (1) Pick the right thing—almost never the urgent firefighting, always the important-but-not-urgent manuscript, grant section, or analysis (Eisenhower Quadrant 2), named the night before or on your walk [[ref:covey-1989-7habits]]. (2) Protect the block—Parkinson's Law cuts both ways: give a paper section four open hours and it eats four hours; box it into 90 protected minutes and your pacing goals sharpen immediately [[ref:parkinson-1955-law]] [[ref:bryan-1967-parkinson]].",
        tinyVersion: "Can't find 90 minutes? Protect 25. One block, before the noise, on the one thing.",
        identityAnchor: "I do my most important work before letting in any chaos to my day.",
        citationIds: ["ref:parkinson-1955-law", "ref:bryan-1967-parkinson", "ref:ward-2017-brain-drain", "ref:covey-1989-7habits"]
      },
      {
        id: "win",
        step: "3. WIN",
        subtitle: "Log three wins at night",
        protocol:
          "Before bed, write down three things that went well today—work or life, big or small. Submitted the review, took that morning walk (you gifted yourself something good), said no to a pointless meeting, wrote 150 clean words. Seligman's Three Good Things trials showed logging three daily wins for one week raised happiness and lowered depressive symptoms six months later [[ref:seligman-2005-positive]], and Amabile's ~12,000 diary entries proved that visible forward progress on meaningful work is the #1 driver of inner work life [[ref:amabile-2011-progress-principle]]. This is the tiny journaling engine that builds an evidence file in your own handwriting.",
        tinyVersion: "Exhausted and out of time? Log one win. Write one.",
        identityAnchor: "I make progress, I notice my progress, and my brain repeats it.",
        citationIds: ["ref:seligman-2005-positive", "ref:amabile-2011-progress-principle"]
      }
    ]
  },
  weeklyPlanner: {
    title: "Weekly Focus Planner",
    subtitle: "For academics to just get it done — 5-step weekly cadence",
    steps: [
      {
        step: 1,
        title: "Choose Your 1-Week North Star Goal",
        prompt:
          "What ONE goal, when achieved, would make this week a big win? If you finished the week with only that done, you'd still call it a good week [[ref:locke-2002-goal-setting]] [[ref:oettingen-2015-time-management]]. Never leave the 'Why?' blank—write how finishing feels and what it unlocks (you'll need it by Wednesday), and tell one trusted human.",
        guide: {
          summaryLabel: "Why One North Star Works · Guilt Lists & MCII (Oettingen et al., 2015)",
          hook:
            "Ever finish an exhausting day thinking 'I was so busy, yet nothing moved'? A 40-item Monday to-do list doubles by Wednesday and turns into a Friday guilt list because it treats 'reply to the dean' and 'finish the results section' as equals—that's a system failure, not a character flaw.",
          example: {
            beforeLabel: "Monday Guilt List",
            before: "40 equal items (reply to dean, chase emails, juggle 9 projects)",
            afterLabel: "1-Week North Star + Why",
            after: [
              "ONE goal that alone makes Friday a good week",
              "Emotional Why: how finishing it feels & what it unlocks"
            ],
            note: "The planner walks you through Mental Contrasting with Implementation Intentions (MCII) in pieces: Step 1 locks in your Wish and Outcome; Steps 3–4 add the Plan and Obstacle."
          },
          science: [
            {
              title: "MCII for Time Management (Oettingen et al., 2015)",
              text:
                "Gabriele Oettingen and colleagues tested this exact move on students' time management [[ref:oettingen-2015-time-management]]. Those who paired a pressing academic goal and its desired outcome with the obstacle and a plan around it scheduled more dedicated time and reported better time management the following week than controls."
            }
          ],
          rules: [
            "**Pick ONE North Star:** if you finished the week with only that done, you'd still call it a good week.",
            "**Never leave the 'Why?' blank:** pour in real emotional juice—how it will feel and what it unlocks—because you'll need that fuel by Wednesday.",
            "**Three minutes—even mid-week (print if you can):** paper beats apps for this job; if it's already Wednesday, plan the rest of this week and tell one trusted human."
          ]
        }
      },
      {
        step: 2,
        title: "Break It Down into 3–5 Tiny Wins",
        prompt:
          "Cut oversized tasks like 'write chapter 3' into 3 to 5 laughably doable 25–50 minute tasks, each starting with an action verb [[ref:fogg-2019-tiny-habits]] [[ref:buehler-1994-planning-fallacy]] [[ref:amabile-2011-progress-principle]]. If a piece takes more than 50 minutes in your head, split it—and if 3–5 tiny wins won't fit inside one week, go back to Step 1 and shrink the North Star.",
        guide: {
          summaryLabel: "Why Tiny Wins Work · Science, Examples & Rules",
          hook:
            "Working sixty-hour weeks isn't a laziness problem—a task like 'write chapter 3' sits on your list from Monday to Friday because there is nothing concrete to pick up at 9:15 on a Tuesday. Laughably doable things actually get done.",
          example: {
            beforeLabel: "Too Big to Start",
            before: "Write chapter 3",
            afterLabel: "3–5 Tiny Wins (25–50 min)",
            after: [
              "Outline 3.2 in bullets",
              "Draft the first paragraph of the method",
              "Pull the five citations for the intro"
            ],
            note: "Small enough that your time estimate is roughly right—and concrete enough to pick up at 9:15 on a Tuesday."
          },
          science: [
            {
              title: "Beat the Planning Fallacy with 30-Minute Sizing",
              text:
                "Buehler, Griffin, and Ross asked thesis students when they would finish: they guessed ~34 days on average, took ~56, and fewer than a third hit their date [[ref:buehler-1994-planning-fallacy]]. We plan from an imagined week where nothing goes wrong. Willpower won't fix that—smaller tasks will, because it's hard to badly misjudge a 30-minute job."
            },
            {
              title: "Five Wins Beat One Daily Setback (>2× Asymmetry)",
              text:
                "Across nearly 12,000 diary entries from knowledge workers, Amabile and Kramer found that making progress on meaningful work is the #1 driver of daily motivation—while setbacks hurt more than twice as much as progress helps [[ref:amabile-2011-progress-principle]]. A list of huge unfinished tasks hands you a setback every day; five tiny wins hand you five reasons to keep going."
            }
          ],
          rules: [
            "**Start every Tiny Win with an action verb** (*Outline*, *Draft*, *Pull*, *Run*, *Send*).",
            "**Enforce the 25–50 minute cap:** if a task takes more than 50 minutes in your head, split it.",
            "**Trust the built-in North Star Shrink Test:** if you can't slice your North Star into 3–5 pieces this small that fit in one week, the North Star is too big—go back to Step 1 and shrink it. No shame in that; it's the planner doing its job."
          ]
        }
      },
      {
        step: 3,
        title: "Schedule Non-negotiable Focus Blocks",
        prompt:
          "A task without a time slot is a wish. Attach a specific When and Where to each Tiny Win—one Power Block, one Tiny Win—and put them into your calendar as non-negotiable appointments before email and Slack [[ref:gollwitzer-2006-meta]] [[ref:masicampo-2011-plan-making]] [[ref:parkinson-1955-law]] [[ref:silvia-2018-write-a-lot]].",
        guide: {
          summaryLabel: "Why Time Slots Work · 94 Studies, Mental Quiet & 3 Rules",
          hook:
            "This is where most planners die. On their own, a North Star and five Tiny Wins are still wishes. Attaching a concrete When and Where moves the decision to Sunday so you never negotiate with yourself at 9am on Tuesday.",
          example: {
            beforeLabel: "Still a Wish",
            before: "I'll write the method this week",
            afterLabel: "When + Where Power Block",
            after: [
              "Tuesday · 09:00–09:45 · Library desk — Draft the first paragraph of the method"
            ],
            note: "When the moment arrives, you don't have to decide anything. The decision was made in advance."
          },
          science: [
            {
              title: "94 Studies: Implementation Intentions (d = 0.65)",
              text:
                "Peter Gollwitzer and Paschal Sheeran pooled 94 studies on attaching a specific when and where to a goal [[ref:gollwitzer-2006-meta]]. The average effect size was Cohen's d = 0.65—a standout in behavior change—because pre-deciding delegates initiation to the calendar cue."
            },
            {
              title: "Quiet the Nagging Brain Before You Start",
              text:
                "E. J. Masicampo and Roy Baumeister showed that unfinished goals keep intruding on your thoughts even while doing unrelated work [[ref:masicampo-2011-plan-making]]. Making a concrete timed plan made the cognitive intrusions stop immediately—before a single word was written."
            }
          ],
          rules: [
            "**Use the earliest hour you actually own:** 7am or right after the school run—pick the slot before meetings, email, and Slack begin.",
            "**One block, one Tiny Win:** Parkinson's Law [[ref:parkinson-1955-law]] gives a 25–50 minute block with one Tiny Win an edge that an open afternoon never has.",
            "**Treat it like a meeting with your most important collaborator:** decline conflicts over your Power Block the same way you'd decline over your supervisor."
          ]
        }
      },
      {
        step: 4,
        title: "Identify & Limit Your #1 Distraction",
        prompt:
          "Name the single derailer that always hijacks your week (morning inbox, lab Slack, doomscrolling, perfectionist tweaking) and write one concrete mitigation rule [[ref:gollwitzer-2006-meta]]. Then lock in three quick mental commitments [[ref:oettingen-2001-frt]]: (1) commit to reducing that distraction, (2) visualize succeeding at every Tiny Win this week, and (3) visualize failing to finish and the real pain you'll feel—turning fear of failure into fuel."
      },
      {
        step: 5,
        title: "Reflect on the Past Week",
        prompt:
          "Take 10 minutes on Friday: count your completed focus blocks (___ / 5), check Yes/No on your North Star goal, note how the week felt, log 'This week, I succeeded at ___' to wire self-efficacy [[ref:bandura-1977-self-efficacy]] [[ref:sullivan-2021-gap-gain]], and lock in one empowering sentence for Monday: 'Next week, I will ___.'"
      }
    ],
    closingMaxim:
      "Remember: The secret to productivity in academia isn't doing more. It's doing the right things consistently."
  },
  workbookChecklist: [
    {
      id: "wb-1",
      title: "The Power Audit Exercise",
      courseId: "course-1",
      toolId: "power-audit",
      lessonId: "c1-m3-l1",
      description:
        "Map last week's real hours across the four Eisenhower quadrants—Q1 (Urgent & Important), Q2 (Important, Not Urgent), Q3 (Urgent, Not Important), and Q4 (Not Urgent, Not Important)—to expose where deep research time leaks, then reclaim 25% of Q3 + Q4 into Q2 Power Blocks."
    },
    {
      id: "wb-2",
      title: "SMARTER Goal with Emotional Juice",
      courseId: "course-1",
      toolId: "launchpad",
      lessonId: "c1-m6-l1",
      description:
        "Define one 12-week North Star goal (e.g., submitting a paper) sharpened with SMART specificity (Specific, Measurable, Achievable, Relevant, Time-bound) and SMARTER emotional juice (Pleasure Vision and Pain Cost anchors—called SMART+ in LaunchPad), wired into weekly and daily WOOP (Wish, Outcome, Obstacle, Plan)."
    },
    {
      id: "wb-3",
      title: "Personal Focus Radar Baseline",
      courseId: "course-2",
      toolId: "focus-radar",
      lessonId: "c2-m7-l1",
      description:
        "Score your 15-item baseline across Biology, Psychology, Environment, Behavior, and Social boundaries to find your biggest focus leak and track 1-week, 1-month, and 3-month gains."
    },
    {
      id: "wb-4",
      title: "Golden Behaviors Matrix",
      courseId: "course-3",
      toolId: "golden-behaviors",
      lessonId: "c3-m3-l3",
      description:
        "Brain-dump candidate academic habits and score them by Impact vs. Effort/Sustainability to isolate the one Golden Behavior (such as a 50-word starter floor) you can do even on awful days."
    },
    {
      id: "wb-5",
      title: "Identity Rewrite",
      courseId: "course-3",
      toolId: "identity-rewrite",
      lessonId: "c3-m3-l2",
      description:
        "Replace fragile outcome-chasing or suffering-culture scripts with a grounded academic identity statement backed by daily micro-evidence rather than wishful affirmations."
    },
    {
      id: "wb-6",
      title: "Weekly & Monthly Check-In Protocols",
      courseId: "course-3",
      toolId: "gains-journal",
      lessonId: "c3-m4-l2",
      description:
        "Install the 10-minute Friday Weekly Focus Planner review, LaunchPad's weekly and monthly check-in prompts (Weeks 4–5, 8–9, 11–12), the daily 3-win Gains Journal loop, and 4-week N=1 (single-person self-experiment) audits so your system compounds across semesters without burnout."
    }
  ],
  toolsCatalog: [
    {
      id: "power-audit",
      name: "Power Audit",
      pillar: "Direction",
      tagline: "5-minute Eisenhower matrix wake-up call. See how much time you actually spend on what matters."
    },
    {
      id: "launchpad",
      name: "LaunchPad",
      pillar: "Direction",
      tagline: "Transform vague ambitions into a 12-week goal with daily WOOP (Wish, Outcome, Obstacle, Plan) planning and weekly strategy."
    },
    {
      id: "focus-radar",
      name: "Focus Radar",
      pillar: "Execution",
      tagline: "Discover where your focus breaks down across 5 key factors. Get your Academic Focus Score."
    },
    {
      id: "gains-journal",
      name: "Gains Journal",
      pillar: "Automation",
      tagline: "Reflect on past wins instead of worrying about future problems. Rewire your brain for progress."
    },
    {
      id: "golden-behaviors",
      name: "Golden Behaviors Matrix",
      pillar: "Automation",
      tagline: "Plot candidate habits by Impact vs. Ease to isolate the one tiny habit that survives awful days."
    },
    {
      id: "identity-rewrite",
      name: "Identity Rewrite Studio",
      pillar: "Automation",
      tagline: "Replace suffering-culture scripts with a grounded academic identity backed by daily micro-evidence."
    },
    {
      id: "mindflip",
      name: "MindFlip",
      pillar: "Resilience",
      tagline: "Practice mental reframes that reject suffering. One deck for the setbacks of academic life."
    },
    {
      id: "imposter-reset",
      name: "Imposter Reset Protocol",
      pillar: "Resilience",
      tagline: "Interrupt the Imposter Spiral, defuse negative self-talk, and reset your focus in 5 minutes."
    },
    {
      id: "www-tracker",
      name: "Walk · Work · Win + Weekly Planner",
      pillar: "Quick Start",
      tagline: "Interactive 7-day Walk · Work · Win habit tracker and 5-step Weekly Focus Planner."
    }
  ]
};
