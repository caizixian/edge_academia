window.PowerTrio = window.PowerTrio || {};
window.PowerTrio.DATA = window.PowerTrio.DATA || { meta: null, courses: [], references: [] };

window.PowerTrio.DATA.courses.push({
  id: "course-3",
  order: 3,
  pillar: "Automation",
  title: "The Writing Habit",
  subtitle: "Build a daily writing habit that runs on zero willpower.",
  epigraph: "You literally are your habits. Change your habits, change who you are.",
  durationLabel: "~110 min · 16 lessons",
  overview: [
    "Direction tells you what matters. Execution protects the 90 minutes you sit down to work. **Automation** is what stops you from having to fight yourself every single Monday morning for the next five years.",
    "Most academics try to write through heroic bursts: three weeks of avoidance followed by a 14-hour caffeine-fueled panic before a conference deadline. It works until it breaks you. Behavioral science shows a cleaner path: brief, automatic daily sessions driven by environmental prompts and tiny starter floors rather than mood or inspiration [[ref:boice-1990-professors-as-writers]], [[ref:fogg-2019-tiny-habits]].",
    "This third subsystem of the PhD Power Trio installs the **Automation** layer of your Academic Operating System [[ref:clear-2018-atomic-habits]]. Across seven parts and sixteen focused lessons, you will audit your real behavioral terrain, design a habit loop around a 50-word floor and a 250-word cafeteria ritual, wire in daily wins with **Gains Journal** [[ref:sullivan-2021-gap-gain]], [[ref:amabile-2011-progress-principle]], systematically shut down destructive academic habits, and integrate Direction, Execution, and Automation into one compounding engine where **1 + 1 + 1 = 4**."
  ].join("\n\n"),
  keyOutcomes: [
    "Install an automatic daily writing trigger (like the 250-word cafeteria ritual) that runs before inbox chaos hits.",
    "Diagnose and engineer any academic behavior using BJ Fogg's Master Equation (B = MAP: Behavior = Motivation + Ability + Prompt) and the Cue–Routine–Reward loop.",
    "Build your Identity Rewrite, Golden Behaviors Matrix, and 50-word minimum starter floor so bad days never break your chain.",
    "Pair Habit Stacking with immediate celebration and Gains Journal to build undeniable evidence of progress.",
    "Dismantle procrastination, doomscrolling, and impostor spirals using four concrete habit-stopping protocols and emotion-regulation science.",
    "Integrate Direction (The 12-Week Paper System), Execution (The Focus Reset), and Automation (The Writing Habit) into a sustainable 1 + 1 + 1 = 4 Academic Operating System."
  ],
  toolIds: ["golden-behaviors", "identity-rewrite", "gains-journal", "mindflip", "imposter-reset", "www-tracker"],
  modules: [
    {
      id: "c3-m1",
      number: "Part 1",
      title: "The engine of automatic progress",
      summary: "Your days are bundles of habit loops you can edit. Learn how a 250-word cafeteria ritual and two pen-and-paper journaling exercises replace binge-writing sprints with automatic daily momentum.",
      lessons: [
        {
          id: "c3-m1-l1",
          number: "3.1",
          title: "Habits as Automatic Infrastructure & the 250-Word Cafeteria Ritual",
          duration: "7 min",
          hook: "Look closely at your last Tuesday. How many of the things you did between waking up and lunch were real conscious decisions—and how many were pre-recorded scripts running on autopilot?",
          sections: [
            {
              heading: "You Are Already Running a Habit Operating System (OS)",
              type: "reality",
              paragraphs: [
                "Academics love to believe we are pure rational thinkers making deliberate choices all day. We are not. By the time you pour your morning coffee, open your laptop, glance at Slack, check your phone 'just for a second,' and suddenly wonder where 10:30 AM went, you have already executed twenty automatic scripts.",
                "When I was a drowning postdoc—no clear plan, no stable funding, trying to prove I belonged—I thought my writing problem was a motivation problem. I waited for an empty Friday afternoon and a bolt of inspiration. What I actually got was guilt, avoidance, and panic-drafting at midnight before submission deadlines."
              ],
              callout: {
                label: "Core Reframe",
                text: "You do not rise to the level of your publication goals. You fall to the level of your daily behavioral scripts [[ref:clear-2018-atomic-habits]]."
              }
            },
            {
              heading: "Why Autopilot Beats Willpower Every Time",
              type: "science",
              paragraphs: [
                "A habit is simply a behavior that has been repeated enough times in a stable context that the cue triggers the action with minimal conscious deliberation [[ref:duhigg-2012-power-of-habit]]. When you rely on willpower to start writing a Methods section, you are forcing your prefrontal cortex to negotiate a fresh battle every single morning.",
                "In **Tiny Habits** research [[ref:fogg-2019-tiny-habits]] and longitudinal faculty writing studies [[ref:boice-1990-professors-as-writers]], the academics who publish consistently without burning out are rarely the ones who feel more inspired. They are the ones who outsourced initiation to a fixed physical context and a small, non-negotiable daily target."
              ],
              bullets: [
                "Willpower fluctuates wildly with sleep, reviewer emails, and teaching load; contextual cues stay stable.",
                "Brief daily writing keeps your manuscript active in working memory, slashing warm-up friction the next morning [[ref:boice-1990-professors-as-writers]].",
                "Small, repeatable rituals compound silently—250 words a workday is over 60,000 words a year, roughly eight full journal papers."
              ]
            },
            {
              heading: "The 250-Word Cafeteria Ritual",
              type: "protocol",
              paragraphs: [
                "One of the cleanest examples of an automatic writing script is what I call the **250-word cafeteria ritual**. Instead of walking straight to your office desk where inbox tabs, Slack pings, and lab knock-on-the-door emergencies live, you hijack an existing transition.",
                "You take only your laptop (Wi-Fi off or email closed), walk to a specific campus café or quiet corner table, order one coffee, and write 250 words before you are allowed to touch anything administrative. No formatting references. No checking citations. Just 250 honest words."
              ],
              steps: [
                {
                  title: "Pick a clean physical boundary",
                  detail: "Choose a spot associated ONLY with writing (a café table, a library carrel, or a specific chair before 9 AM), never with email triage."
                },
                {
                  title: "Cap the target at 250 words",
                  detail: "250 words takes 15–25 minutes once you get moving. Small enough to feel unthreatening, big enough to move a real paper forward."
                },
                {
                  title: "Stop cleanly and walk to your real desk",
                  detail: "Once 250 words are on the page, you have already won the day before most colleagues have finished clearing their inbox."
                }
              ]
            },
            {
              heading: "How Nadia Escaped the Friday-Only Trap",
              type: "example",
              paragraphs: [
                "Nadia, a third-year PhD candidate in biomedical engineering, told herself for two semesters that Fridays were her 'writing days.' Every Friday at 9 AM, the pressure to write an entire Discussion section in one sitting paralyzed her. By noon she was reorganizing Zotero reference folders.",
                "She switched to a 250-word cafeteria ritual Tuesday through Friday from 8:15 to 8:45 AM before entering the wet lab. In six weeks she drafted an entire 6,200-word manuscript—without touching her Fridays."
              ]
            },
            {
              heading: "Traps That Break the Cafeteria Ritual Early",
              type: "pitfalls",
              paragraphs: [
                "Watch out for two subtle ways academics accidentally contaminate their writing ritual in Week 1:"
              ],
              bullets: [
                "**Bringing the inbox with you:** Checking email 'just while the coffee cools' trains your café table as an admin desk instead of a pure writing cue.",
                "**Over-scaling too soon:** Turning 250 words into a 1,500-word marathon on Day 3 makes you dread walking into the café on Day 4."
              ]
            }
          ],
          exercise: {
            title: "Audit Your Morning Default Script",
            prompt: "Expose the automatic loop currently running your first 60 minutes of work, then sketch your version of the 250-word ritual.",
            fields: [
              {
                id: "c3-m1-l1-f1",
                label: "My current first-hour autopilot (honest sequence from desk arrival to 60 minutes later)",
                placeholder: "e.g., Sit down at desk -> open browser -> check university email -> answer 3 Slack threads -> realize it is 10:15 AM...",
                type: "textarea"
              },
              {
                id: "c3-m1-l1-f2",
                label: "My protected writing location & time window (for a 250-word ritual)",
                placeholder: "e.g., Campus bakery corner table, 8:15–8:45 AM, Wi-Fi off, only draft file open",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Your workday is already governed by automatic habits; the goal is editing the scripts, not inventing superhuman discipline.",
            "Separating your writing context from your inbox context prevents administrative cues from hijacking your best cognitive hours.",
            "A 250-word daily ritual generates ~8 journal-length drafts per year without marathon binge sessions."
          ],
          citationIds: [
            "ref:clear-2018-atomic-habits",
            "ref:duhigg-2012-power-of-habit",
            "ref:fogg-2019-tiny-habits",
            "ref:boice-1990-professors-as-writers"
          ]
        },
        {
          id: "c3-m1-l2",
          number: "3.2",
          title: "Two Journaling Exercises That Set Your Target & Brief Daily Writing",
          duration: "6 min",
          hook: "Before you install a single writing habit, you need to answer an uncomfortable question: what is the habit actually supposed to build—and why do you keep quitting?",
          sections: [
            {
              heading: "Copying Someone Else's Routine Fails",
              type: "reality",
              paragraphs: [
                "Academics copy routines off social media like tourists grabbing plates at an advice buffet. Someone tweets 'Wake up at 5 AM and write 1,000 words,' so you try it for four days, crash on Thursday, and decide you lack character.",
                "No habit sticks if it serves a vague fantasy rather than your real life. You need clarity on two fronts before engineering any loop: where your current habits are quietly taking you, and what a realistic, non-heroic target actually looks like."
              ]
            },
            {
              heading: "Brief Daily Sessions vs. Binge-Writing & Expressive Clarity",
              type: "science",
              paragraphs: [
                "Robert Boice's classic studies of university faculty [[ref:boice-1990-professors-as-writers]] compared *binge writers* (who waited for big blocks and high inspiration) against *brief daily writers* (who wrote 15–30 minutes daily on a schedule). The daily writers produced dramatically more manuscript pages, suffered less anxiety, and generated better ideas.",
                "Paul Silvia extended Boice's findings into a blunt operational rule: treat writing as a scheduled job, not an emotional mood [[ref:silvia-2018-write-a-lot]]. Meanwhile, meta-analyses of expressive writing show that putting your specific tensions and goals onto paper frees working memory and lowers rumination [[ref:frattaroli-2006-disclosure]], [[ref:pennebaker-1986-disclosure]]."
              ],
              callout: {
                label: "Why Pen & Paper Matter",
                text: "Pen and paper slow your brain down just enough to think honestly. Zero browser tabs, zero autocomplete, zero performance for an audience—just raw clarity."
              }
            },
            {
              heading: "The Two Target-Setting Journaling Exercises",
              type: "protocol",
              paragraphs: [
                "Do these two pen-and-paper exercises right now before reading Part 2. They take ten minutes total and lock in the emotional and operational target for the rest of this course."
              ],
              steps: [
                {
                  title: "Exercise 1: The 12-Month Trajectory Audit",
                  detail: "Write two short paragraphs: (A) If nothing about your current daily writing and procrastination habits changes for 12 months, where will your papers, stress, and confidence be? (B) If you write even 20–30 minutes every weekday for 12 months, what concrete manuscripts are finished?"
                },
                {
                  title: "Exercise 2: Your Non-Heroic Daily Target",
                  detail: "Pick ONE concrete daily writing target tied to an active paper or thesis chapter (e.g., '250 words or 25 minutes of drafting before checking email, Mon–Fri'). Reject heroic numbers you cannot survive on a tired Wednesday."
                }
              ]
            },
            {
              heading: "Replacing Heroic Fantasies With a Grounded Target",
              type: "example",
              paragraphs: [
                "Jonas, a second-year history PhD student, repeatedly abandoned 'write 1,000 words at 5:30 AM' plans after four days. In his 12-Month Trajectory Audit, he saw plainly that waiting for free weekends meant Chapter 2 would still be half-drafted a year from now.",
                "He set a non-heroic target instead: **25 minutes (or 250 words) on Chapter 2 Monday through Friday before checking email**. Five modest weekday reps moved him past 6,000 drafted words in five weeks without sacrificing sleep."
              ]
            },
            {
              heading: "Specious Barriers That Kill Daily Writing",
              type: "pitfalls",
              paragraphs: [
                "Paul Silvia catalogs the classic academic excuses—what he calls *specious barriers* [[ref:silvia-2018-write-a-lot]]:"
              ],
              bullets: [
                "**'I need to read ten more papers first.'** Reading is comfortable; drafting exposes gaps. Separate literature reading into its own block.",
                "**'I can't write unless I have a whole afternoon.'** Waiting for 4-hour blocks guarantees weeks of zero words.",
                "**'I'm waiting until I feel inspired.'** Inspiration is usually a consequence of sitting down for ten minutes, not a prerequisite [[ref:boice-1990-professors-as-writers]]."
              ]
            }
          ],
          exercise: {
            title: "The Two Target-Setting Journal Prompts",
            prompt: "Complete both pen-and-paper prompts honestly. Keep your target small enough to laugh at.",
            fields: [
              {
                id: "c3-m1-l2-f1",
                label: "Trajectory Audit: 12 months unchanged vs. 12 months with a daily writing habit",
                placeholder: "Unchanged: Still stuck revising Paper 2, constant deadline dread. Daily habit: Paper 2 & 3 submitted, evenings actually free...",
                type: "textarea"
              },
              {
                id: "c3-m1-l2-f2",
                label: "My ONE target habit for this course (behavior + realistic daily quota)",
                placeholder: "e.g., Draft 250 words (or 25 min) on my journal or conference manuscript every weekday morning before opening email.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Brief daily writing consistently outperforms binge-writing marathons in output, idea generation, and emotional calm.",
            "Writing down your 12-month unchanged trajectory creates honest urgency without shame.",
            "Separate reading, formatting, and email from generative drafting so specious barriers cannot disguise avoidance."
          ],
          citationIds: [
            "ref:boice-1990-professors-as-writers",
            "ref:silvia-2018-write-a-lot",
            "ref:frattaroli-2006-disclosure",
            "ref:pennebaker-1986-disclosure"
          ]
        }
      ]
    },
    {
      id: "c3-m2",
      number: "Part 2",
      title: "How habits actually work",
      summary: "Master BJ Fogg's B = MAP equation (Behavior = Motivation + Ability + Prompt) and the neurological Habit Loop—and get radically honest about the hidden rewards keeping your worst academic habits alive.",
      lessons: [
        {
          id: "c3-m2-l1",
          number: "3.3",
          title: "The Master Equation: Behavior = Motivation × Ability × Prompt (B = MAP)",
          duration: "7 min",
          hook: "Once you see this three-letter formula from Stanford's Behavior Design Lab, you cannot unsee it. It explains every skipped writing block—and every midnight YouTube spiral.",
          sections: [
            {
              heading: "Why Motivation Always Betrays You",
              type: "reality",
              paragraphs: [
                "When academics fail to write, we almost always blame **Motivation**. We watch an inspiring video, buy a new planner, promise ourselves 'this Monday I will care more,' and feel great on Sunday night.",
                "Then Monday morning arrives. You slept poorly, Reviewer 2 left a nasty comment, and your motivation drops to zero. Because your entire writing system depended on high motivation, the behavior collapses instantly."
              ]
            },
            {
              heading: "BJ Fogg's Behavior Model (B = MAP)",
              type: "science",
              paragraphs: [
                "Stanford researcher BJ Fogg formulated a clean, universal model of human action: **B = MAP** (*Behavior = Motivation + Ability + Prompt*) [[ref:fogg-2009-fbm]]. A behavior (**B**) happens if and only if three elements converge at the exact same moment:",
                "In **B = MAP**, high Motivation can compensate for low Ability—temporarily (like panic-writing before a grant deadline). When Motivation drops, as it always does in a multi-year PhD, only behaviors with high **Ability** (tiny, frictionless steps) and a clear **Prompt** survive [[ref:fogg-2019-tiny-habits]]."
              ],
              bullets: [
                "**M — Motivation:** Your desire or drive in that exact moment (unreliable, spiky, exhausted by stress).",
                "**A — Ability:** How easy the behavior is to execute right now—time, money, physical effort, cognitive load, and deviation from routine.",
                "**P — Prompt:** The internal or external trigger that says 'do this now' [[ref:gollwitzer-1999-implementation]]. Without a prompt, no behavior occurs, no matter how motivated you are."
              ],
              callout: {
                label: "The Action Line Rule",
                text: "Want a habit to survive your worst, most exhausted day? Stop trying to pump up Motivation (M). Shrink the task until Ability (A) is ridiculously high, and plant an unmistakable Prompt (P) right in front of you."
              }
            },
            {
              heading: "Diagnosing Any Stuck Behavior with B = MAP",
              type: "protocol",
              paragraphs: [
                "Whenever a writing session fails to happen—or a distraction habit happens effortlessly—run the 30-second **MAP Diagnostic** in exact reverse order:"
              ],
              steps: [
                {
                  title: "Check P (Prompt) first",
                  detail: "Did anything specific actually cue you to start writing at that moment, or was 'write today' floating vaguely in your head?"
                },
                {
                  title: "Check A (Ability) second",
                  detail: "Was the task too big, blurry, or cognitively heavy ('finish Discussion section' vs. 'write 3 bullet points for Discussion paragraph 1')?"
                },
                {
                  title: "Check M (Motivation) last",
                  detail: "Only after fixing Prompt and Ability do you examine emotional resistance or deeper meaning—never blame character first."
                }
              ]
            },
            {
              heading: "Why You Check Slack 40 Times a Day (B = MAP in Reverse)",
              type: "example",
              paragraphs: [
                "Why do you open Slack or email without thinking, even when you promised yourself deep work? Look at B = MAP: **Prompt** = bright red badge or buzzing phone on your desk. **Ability** = one tap or switching browser tabs (zero friction). **Motivation** = instant curiosity and relief from hard writing discomfort. All three converge above the Action Line every ten minutes.",
                "Now compare 'Write Paper 3': **Prompt** = none. **Ability** = hunt for three datasets, open RStudio, remember where you stopped last Thursday, decipher messy notes. **Motivation** = mild dread. No mystery why Slack wins."
              ]
            },
            {
              heading: "Two Diagnostic Traps When Applying B = MAP",
              type: "pitfalls",
              paragraphs: [
                "Avoid misusing the formula in two common ways:"
              ],
              bullets: [
                "**Trying to boost Motivation first:** Buying a fancy notebook or reading productivity threads gives a 20-minute dopamine spike, not reliable Ability.",
                "**Blurry Prompts:** 'I will write in the morning' is a wish, not a Prompt. A Prompt names an exact physical cue ('right after pouring morning coffee')."
              ]
            }
          ],
          exercise: {
            title: "Run B = MAP on One Stuck Writing Task",
            prompt: "Diagnose a writing task you avoided this week through all three levers of B = MAP.",
            fields: [
              {
                id: "c3-m2-l1-f1",
                label: "The avoided writing task",
                placeholder: "e.g., Revising the Introduction of my literature review",
                type: "text"
              },
              {
                id: "c3-m2-l1-f2",
                label: "Prompt failure + Ability friction (what made starting hard right at the moment of action?)",
                placeholder: "e.g., No fixed time trigger; file was buried in 4 folders; task felt huge ('rewrite intro') instead of 1 paragraph.",
                type: "textarea"
              },
              {
                id: "c3-m2-l1-f3",
                label: "One Ability upgrade + one Prompt upgrade you will apply tomorrow",
                placeholder: "e.g., Leave the exact file open tonight with a 1-sentence note; after morning coffee, write 50 words only.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Every behavior requires Motivation, Ability, and a Prompt converging at the same moment (B = MAP).",
            "Motivation is unstable; Ability (making the start laughably easy) and Prompt (reliable triggers) carry sustainable habits.",
            "Always troubleshoot Prompt and Ability before questioning your motivation or character."
          ],
          citationIds: [
            "ref:fogg-2009-fbm",
            "ref:fogg-2019-tiny-habits",
            "ref:gollwitzer-1999-implementation"
          ]
        },
        {
          id: "c3-m2-l2",
          number: "3.4",
          title: "The Habit Loop & Radical Honesty About Hidden Rewards",
          duration: "7 min",
          hook: "Your brain is not stupid. If you keep repeating a self-sabotaging academic habit—like formatting citations for two hours instead of writing—it is because that habit is paying you a real reward.",
          sections: [
            {
              heading: "Nothing Survives Without a Payoff",
              type: "reality",
              paragraphs: [
                "Academics love to call their bad habits 'irrational.' We say, 'Why did I spend 90 minutes reorganizing my PDF library when my manuscript is due Friday?'",
                "It is not irrational at all. Your brain is an exquisite reward-prediction machine. Every persistent routine—good or destructive—exists because it solves an immediate emotional problem for you right now."
              ]
            },
            {
              heading: "Cue → Routine → Reward and Mood Repair",
              type: "science",
              paragraphs: [
                "Charles Duhigg popularized the three-part neurological **Habit Loop**: **Cue → Routine → Reward** [[ref:duhigg-2012-power-of-habit]] (which James Clear expands into Cue, Craving, Response, Reward [[ref:clear-2018-atomic-habits]]). A cue triggers a craving, the routine executes, and the reward teaches the basal ganglia to automate that loop faster next time.",
                "Here is the trap for researchers: procrastination research by Sirois and Pychyl proves that academic avoidance is **short-term mood regulation** [[ref:sirois-2013-procrastination]]. When opening a messy draft triggers anxiety, ambiguity, or impostor dread, checking email or tidying references delivers an instant reward: **relief from discomfort** plus fake productivity. Meanwhile, workplace **FoMO (Fear of Missing Out)** pulls you toward Slack so you feel socially plugged in and safe [[ref:budnick-2020-workplace-fomo]]."
              ],
              callout: {
                label: "Radical Honesty Rule",
                text: "You cannot swap out a bad routine until you admit what hidden reward it is actually giving you. Moralizing ('I'm lazy') blinds you to the real payoff."
              }
            },
            {
              heading: "Expose the Hidden Reward of Your Top Time-Drain",
              type: "protocol",
              paragraphs: [
                "Take one academic procrastination or distraction habit you want gone. Trace the loop backward with zero self-judgment:"
              ],
              steps: [
                {
                  title: "Name the exact Cue",
                  detail: "What happens 10 seconds before you veer off course? (e.g., sitting before a blank Results section, hitting a coding error, 2 PM energy dip)."
                },
                {
                  title: "Log the Routine",
                  detail: "What exactly do you do? (Open news tab, check Google Scholar citations, answer trivial emails, scroll social feeds)."
                },
                {
                  title: "Confess the Hidden Reward",
                  detail: "What uncomfortable feeling vanished—or what cheap reward arrived—within 30 seconds? (Relief from feeling stupid, illusion of progress, novelty hit, social belonging)."
                }
              ]
            },
            {
              heading: "The 'One More Reference' Loop",
              type: "example",
              paragraphs: [
                "Tariq, a postdoc in educational psychology, couldn't finish his paper introduction because every 20 minutes he fell into a 45-minute Google Scholar rabbit hole.",
                "Once he got honest about the loop, the pattern was obvious: **Cue** = hitting a sentence where his argument felt shaky. **Routine** = opening Scholar to 'verify one claim.' **Hidden Reward** = escaping the vulnerability of writing an imperfect claim, replaced by the cozy feeling of 'doing research.' Naming that reward broke its spell."
              ]
            },
            {
              heading: "Why Shaming Yourself Feeds the Loop",
              type: "pitfalls",
              paragraphs: [
                "Guilt and harsh self-criticism don't cure mood-repair procrastination—they *increase* negative emotion, which triggers an even stronger craving for escape tomorrow. Treat your Habit Loop audit like lab diagnostics, not a moral trial."
              ]
            }
          ],
          exercise: {
            title: "Deconstruct One Academic Habit Loop",
            prompt: "Map your most frequent avoidance or distraction loop with radical honesty.",
            fields: [
              {
                id: "c3-m2-l2-f1",
                label: "The Cue (time, place, preceding action, or internal feeling right before it happens)",
                placeholder: "e.g., 9:05 AM, staring at reviewer comment #4 that I don't know how to answer yet.",
                type: "text"
              },
              {
                id: "c3-m2-l2-f2",
                label: "The Routine (what you actually do on autopilot)",
                placeholder: "e.g., Open inbox, clear 12 trivial newsletters, reorganize desktop folders.",
                type: "text"
              },
              {
                id: "c3-m2-l2-f3",
                label: "The Hidden Reward (the emotional relief or cheap hit your brain is buying)",
                placeholder: "e.g., Immediate relief from uncertainty + feeling busy and competent without risking rejection.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Every repeating habit—especially productive procrastination—survives because it delivers an immediate reward.",
            "Academic avoidance is usually emotion regulation: trading long-term progress for 30 seconds of relief from ambiguity or inadequacy.",
            "Radical honesty about the hidden reward gives you leverage to keep the cue and reward while replacing the routine."
          ],
          citationIds: [
            "ref:duhigg-2012-power-of-habit",
            "ref:clear-2018-atomic-habits",
            "ref:sirois-2013-procrastination",
            "ref:budnick-2020-workplace-fomo"
          ]
        }
      ]
    },
    {
      id: "c3-m3",
      number: "Part 3",
      title: "The protocol, steps 1 to 3",
      summary: "Execute the first three steps of the Seven-Step Habit Creation Protocol: survey your behavioral terrain, craft your Identity Rewrite, and build a Golden Behaviors Matrix anchored by a 50-word starter floor.",
      lessons: [
        {
          id: "c3-m3-l1",
          number: "3.5",
          title: "Step 1: Survey Your Terrain — Map Existing Routines & Friction Points",
          duration: "6 min",
          hook: "Trying to drop a shiny new writing habit onto a chaotic schedule without surveying your terrain first is like installing new software on a hard drive with zero free disk space.",
          sections: [
            {
              heading: "The 'Inside View' Delusion",
              type: "reality",
              paragraphs: [
                "Ask a PhD student what their typical Tuesday looks like, and they will give you an inspiring work of fiction: 'I read for two hours, write for three hours, run experiments in the afternoon.'",
                "Then you look at their actual calendar and browser history. Two ad-hoc meetings ate the morning, sleep was six hours, and 'writing' happened for 14 fragmented minutes between emails. If you design habits for the fantasy version of your week, your habits die on contact with reality."
              ]
            },
            {
              heading: "Outside View, Fragmentation & Sleep Debt",
              type: "science",
              paragraphs: [
                "Buehler, Griffin, and Ross's classic studies on the **Planning Fallacy** [[ref:buehler-1994-planning-fallacy]] showed that people systematically underestimate how long academic tasks (like theses) take because they adopt an optimistic *inside view* instead of anchoring on past empirical baselines (*outside view*).",
                "At the same time, Gloria Mark's work proves that fragmented interruptions force you to rush at higher stress [[ref:mark-2008-interrupted-work]], while Lim and Dinges's meta-analysis of 147 cognitive tests shows short-term total sleep deprivation (24–48 hours) causes a large impairment in sustained attention (Hedges' **g = -0.776**, a large negative effect size) [[ref:lim-2010-sleep-deprivation]]. Surveying your terrain reveals where Quadrant 3 busywork (urgent-feeling tasks that are not actually important) [[ref:covey-1989-7habits]] and low-energy windows actually sit."
              ]
            },
            {
              heading: "The 3-Layer Terrain Survey",
              type: "protocol",
              paragraphs: [
                "Before choosing *when* or *how* to write daily, map three real features of your current week on paper:"
              ],
              steps: [
                {
                  title: "Layer 1: Existing Anchor Routines",
                  detail: "List 5–8 things you already do almost every day without fail (waking up, brewing coffee, brushing teeth, walking into the building, eating lunch, closing your laptop)."
                },
                {
                  title: "Layer 2: Energy & Attention Peaks",
                  detail: "Mark the 2-hour window when your brain is sharpest and the 2-hour window when you are cognitively fried. Never plant a demanding writing habit in your afternoon zombie zone."
                },
                {
                  title: "Layer 3: Friction Landmines",
                  detail: "Identify the exact places your day leaks into Q3 (Urgent, Not Important busywork) or Q4 (Not Urgent, Not Important distraction) noise—such as morning inbox checks, shared lab chatter, or a phone on the table."
                }
              ]
            },
            {
              heading: "Mapping a Real Postdoc Tuesday",
              type: "example",
              paragraphs: [
                "Mei, a postdoc in cognitive neuroscience, assumed she had 'zero time to write.' Her 3-layer Terrain Survey showed a different story: her morning coffee at 8:15 AM was rock-solid (Anchor), her focus peaked from 8:30 to 10:30 AM (Peak), and opening Outlook right after sitting down triggered 75 minutes of Q3 (Urgent, Not Important) committee emails (Landmine). Moving email to 10:30 AM uncovered 10 weekly hours of prime writing terrain."
              ]
            },
            {
              heading: "Designing for Vacation Weeks Instead of Real Semesters",
              type: "pitfalls",
              paragraphs: [
                "Do not survey a quiet conference-free week and pretend that is your baseline. Survey a *messy, normal* teaching or lab week. If a habit cannot survive a week with two committee meetings and a rainy Wednesday, it is too fragile."
              ]
            }
          ],
          exercise: {
            title: "Complete Your Terrain Survey",
            prompt: "Map your real daily anchors, cognitive peak, and top friction landmine.",
            fields: [
              {
                id: "c3-m3-l1-f1",
                label: "5 reliable daily anchors you ALREADY perform every weekday",
                placeholder: "1. Turn on kettle at 7:45\n2. Sit at desk with coffee\n3. Walk back from lunch at 12:45...",
                type: "textarea"
              },
              {
                id: "c3-m3-l1-f2",
                label: "Your peak cognitive window & your #1 terrain landmine",
                placeholder: "Peak: 8:30–11:00 AM. Landmine: Opening Outlook right after sitting down.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Habits fail when designed for an idealized fantasy schedule rather than your empirical baseline (the outside view).",
            "Map existing automatic anchors first—they are the launchpads for every new habit you will stack later.",
            "Respect cognitive energy peaks and sleep realities before locking in your writing window."
          ],
          citationIds: [
            "ref:buehler-1994-planning-fallacy",
            "ref:covey-1989-7habits",
            "ref:mark-2008-interrupted-work",
            "ref:lim-2010-sleep-deprivation"
          ]
        },
        {
          id: "c3-m3-l2",
          number: "3.6",
          title: "Step 2: The Identity Rewrite — Anchor Writing to Who You Are Becoming",
          duration: "6 min",
          hook: "If you still secretly believe 'I'm a procrastinator who only writes under panic,' no productivity app on earth will save you. You will always act in a way that matches who you think you are.",
          sections: [
            {
              heading: "Outcome Goals vs. Identity Scripts",
              type: "reality",
              paragraphs: [
                "Most academics set outcome goals: 'I want three papers accepted this year.' Then they behave like someone who fears writing, avoids blank pages, and checks email to feel busy. When outcome and identity clash, identity wins every single time.",
                "Notice the quiet labels you carry in academia: *'I'm bad at finishing,' 'I'm a slow writer,' 'I only work well with a deadline breathing down my neck.'* Those aren't objective facts. They are old identity scripts—and every panicked sprint reinforces them."
              ]
            },
            {
              heading: "Identity Multiplies Practice Payoff",
              type: "science",
              paragraphs: [
                "In a 10-year longitudinal study of 157 learners, Evans and McPherson found that holding a long-term identity (*'I am a musician'*) dramatically multiplied the long-term achievement payoff of practice hours compared to short-term performance commitments [[ref:evans-2015-musical-identity]].",
                "James Clear captures the mechanism cleanly: every action is a **vote** for the type of person you wish to become [[ref:clear-2018-atomic-habits]]. Combined with **Self-Determination Theory** [[ref:ryan-2000-sdt]], choosing your own scholarly identity restores *Autonomy* and *Competence*—the exact antidote to feeling like academia is just happening to you. Structured workbook exercises like this (*bibliotherapy*) consistently outperform passive reading [[ref:cuijpers-1997-bibliotherapy]]."
              ],
              callout: {
                label: "Workbook Milestone: Identity Rewrite",
                text: "This is a core exercise in The PhD Power Trio Workbook. Do not skip writing it down—identity change starts as an explicit written declaration backed by tiny daily votes."
              }
            },
            {
              heading: "Writing Your Academic Identity Rewrite",
              type: "protocol",
              paragraphs: [
                "Replace vague aspirations ('become a prolific author') with specific, believable identity statements you can cast a vote for today:"
              ],
              steps: [
                {
                  title: "Retire the old story",
                  detail: "Write down one limiting academic label you've used ('I only write in frantic binges') and mark it as retired."
                },
                {
                  title: "Draft 2–3 present-tense identity anchors",
                  detail: "Use the Quick Start pattern: 'I am an academic who writes before opening the inbox' or 'I am a researcher who shows up for 50 words even on awful days.'"
                },
                {
                  title: "Define what counts as a 'vote'",
                  detail: "Make the voting threshold tiny. Writing 50 honest words casts a full vote for the new identity—zero perfection required."
                }
              ]
            },
            {
              heading: "Shifting from 'Binge Survivor' to 'Daily Builder'",
              type: "example",
              paragraphs: [
                "Compare two internal scripts when an exhausted postdoc sits down at 8:30 AM with a headache:",
                "**Old script:** *'I'm useless without 4 free hours. Might as well check Slack.'* (0 words, reinforces helplessness).",
                "**Rewritten script:** *'I am an academic who protects the first 25 minutes before noise, even if I only write 50 ugly words.'* (65 words drafted, 1 vote cast, momentum intact)."
              ]
            },
            {
              heading: "Empty Affirmations Without Daily Votes",
              type: "pitfalls",
              paragraphs: [
                "Repeating 'I am a prolific writer' in the mirror while avoiding your draft all week breeds cynicism. Your brain only updates its identity model when you pair the statement with small, verifiable daily votes."
              ]
            }
          ],
          exercise: {
            title: "Workbook Exercise: Your Identity Rewrite",
            prompt: "Write your official Identity Rewrite statement and define the smallest daily action that casts a vote for it.",
            fields: [
              {
                id: "c3-m3-l2-f1",
                label: "Retired old identity script (the story you are leaving behind)",
                placeholder: "e.g., I am someone who procrastinates until terror forces a 12-hour sprint.",
                type: "text"
              },
              {
                id: "c3-m3-l2-f2",
                label: "New Academic Identity Statement (present tense, grounded in daily behavior)",
                placeholder: "e.g., I am a scholar who does my most important writing before letting chaos into my day.",
                type: "textarea"
              },
              {
                id: "c3-m3-l2-f3",
                label: "Minimum daily vote (the tiny proof that makes this identity undeniable)",
                placeholder: "e.g., Write at least 50 words on an active manuscript before checking email.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Long-term identity alignment multiplies the payoff of daily practice far beyond fragile short-term willpower.",
            "Every tiny writing session casts a real vote for your new identity—even on messy, low-energy days.",
            "An Identity Rewrite must be paired with a ridiculously small voting threshold so you never get locked out of casting a vote."
          ],
          citationIds: [
            "ref:evans-2015-musical-identity",
            "ref:clear-2018-atomic-habits",
            "ref:ryan-2000-sdt",
            "ref:cuijpers-1997-bibliotherapy"
          ]
        },
        {
          id: "c3-m3-l3",
          number: "3.7",
          title: "Step 3: The Golden Behaviors Matrix & the 50-Word Starter Floor",
          duration: "7 min",
          hook: "A low-impact habit you actually do every day beats a heroic, high-impact habit you quit after four days. Every single time.",
          sections: [
            {
              heading: "The 'Gold-Plated Plan' Crash",
              type: "reality",
              paragraphs: [
                "When academics finally get serious about habits, we over-engineer. We brain-dump twelve ambitious routines: wake up at 6 AM, meditate 20 minutes, write 1,000 words, read 3 papers, zero sugar, gym at 5 PM.",
                "By Wednesday afternoon, one late lab meeting knocks over one domino, and the whole tower collapses. Then we blame ourselves for not wanting it badly enough."
              ]
            },
            {
              heading: "Tiny Habits & Impact-vs.-Ease Selection",
              type: "science",
              paragraphs: [
                "In BJ Fogg's **Focus Mapping** method [[ref:fogg-2019-tiny-habits]], you never pick habits solely by how impressive they look on paper. You evaluate candidate behaviors across two axes: **Impact** (how much this actually moves your scholarship and well-being) and **Feasibility / Ease** (whether you can genuinely do it on a terrible day under **B = MAP**: Behavior = Motivation + Ability + Prompt [[ref:fogg-2009-fbm]]).",
                "Meanwhile, Robert Boice's faculty interventions [[ref:boice-1990-professors-as-writers]] and Locke & Latham's Goal-Setting Theory [[ref:locke-2002-goal-setting]] show that clear, attainable process thresholds sustain persistence while overly steep targets trigger avoidance. That is why your writing habit needs a **50-word starter floor**."
              ],
              callout: {
                label: "The 50-Word Starter Floor",
                text: "Your *ceiling* can be 500 or 1,000 words on great mornings. Your *floor*—the non-negotiable minimum on sick, chaotic, low-sleep days—is **50 words**. Anyone with a pulse can write 50 terrible words. And once 50 words are written, friction disappears and you usually keep going."
              }
            },
            {
              heading: "Build Your Golden Behaviors Matrix",
              type: "protocol",
              paragraphs: [
                "Run a 5-minute pen-and-paper brain dump and map your candidate habits into the 2×2 **Golden Behaviors Matrix** (another core Power Trio Workbook exercise):"
              ],
              steps: [
                {
                  title: "Step A: Brain-dump 10–15 candidate behaviors",
                  detail: "List every writing, focus, or recovery habit you've been thinking about ('write 1,000 words/day,' '50-word morning floor,' 'phone in another room,' 'log 3 wins,' 'read 2 papers before bed')."
                },
                {
                  title: "Step B: Plot Impact (Y-axis) vs. Ease Right Now (X-axis)",
                  detail: "Be brutally honest about *Ease*. 'Write 1,000 words at 6 AM' goes in High Impact / Low Ease (do NOT start there). 'Write 50 words after morning coffee with phone in bag' goes in High Impact / High Ease—the **Golden Quadrant**."
                },
                {
                  title: "Step C: Pick 1–2 Golden Behaviors and shrink the floor",
                  detail: "Circle ONLY 1 or 2 Golden Behaviors for the next two weeks, and define a 30-second to 5-minute starter floor for each."
                }
              ]
            },
            {
              heading: "Three Academic Golden Behaviors vs. Fool's Gold",
              type: "example",
              paragraphs: [
                "**Fool's Gold (High Impact, Low Ease):** 'Finish a full manuscript section every day before noon.' Sounds heroic; dies on Day 3.",
                "**Golden Behaviors (High Impact, High Ease):**"
              ],
              ordered: [
                "Open the active manuscript and write **50 starter words** before opening email. (Ceiling: keep going for 25–90 minutes if flow hits).",
                "Put phone in backpack or another room before touching the keyboard.",
                "Log **1–3 wins** in **Gains Journal** before shutting the laptop."
              ]
            },
            {
              heading: "Mistaking Your Bad-Day Floor for Your Ceiling",
              type: "pitfalls",
              paragraphs: [
                "Two traps derail Golden Behaviors in Week 1:"
              ],
              bullets: [
                "**Secretly raising the floor:** If you tell yourself '50 words doesn't really count unless I write 500,' you will skip starting altogether on tired days.",
                "**Starting 5 behaviors at once:** Pick one or two Golden Behaviors max. Let them turn automatic before adding a third."
              ]
            }
          ],
          exercise: {
            title: "Workbook Exercise: Your Golden Behaviors Matrix",
            prompt: "Brain-dump candidate habits, filter for the Golden Quadrant (High Impact + High Ease), and lock in your 50-word floor.",
            fields: [
              {
                id: "c3-m3-l3-f1",
                label: "High Impact + Low Ease traps to DEFER for now (don't start here)",
                placeholder: "e.g., Write 1,500 words daily; wake up at 5:30 AM; read 5 papers every morning",
                type: "textarea"
              },
              {
                id: "c3-m3-l3-f2",
                label: "My 1–2 Golden Behaviors (High Impact + High Ease)",
                placeholder: "e.g., 1) After pouring coffee, write 50 starter words in my draft. 2) Put phone in coat pocket in hallway.",
                type: "textarea"
              },
              {
                id: "c3-m3-l3-f3",
                label: "My exact Bad-Day Floor (the non-negotiable minimum I can hit even with a headache)",
                placeholder: "e.g., 50 words typed—even bullet points or ugly sentences—plus 1 win logged.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "A modest Golden Behavior performed daily beats an ambitious routine abandoned by Thursday.",
            "The Golden Behaviors Matrix protects you from starting with High-Impact / Low-Ease traps.",
            "A 50-word starter floor bypasses initiation dread and preserves identity continuity on chaotic days."
          ],
          citationIds: [
            "ref:fogg-2019-tiny-habits",
            "ref:fogg-2009-fbm",
            "ref:boice-1990-professors-as-writers",
            "ref:locke-2002-goal-setting"
          ]
        }
      ]
    },
    {
      id: "c3-m4",
      number: "Part 4",
      title: "The protocol, steps 4 to 7",
      summary: "Complete the Seven-Step Habit Creation Protocol: wire effortless triggers with Habit Stacking, rewire your brain through celebration and Gains Journal, run N=1 (single-person self-experiment) habit tests, and respect the timeline of real change.",
      lessons: [
        {
          id: "c3-m4-l1",
          number: "3.8",
          title: "Step 4: Loopcraft & Habit Stacking — Attach Writing to Existing Daily Anchors",
          duration: "7 min",
          hook: "Do you want to know how a single morning cup of coffee quietly turned into 100 consecutive pushups? Not willpower. Just one sentence of Loopcraft.",
          sections: [
            {
              heading: "Time-Based Triggers Are Leaky",
              type: "reality",
              paragraphs: [
                "'I will write at 9:00 AM' sounds crisp until a supervisor calls at 8:55 AM, the bus is late, or you're still making breakfast at 9:03 AM. Once 9:00 AM passes, your brain thinks the trigger failed—and skips writing until tomorrow.",
                "Real human days don't run on atomic clocks. They run on chains of physical actions: waking up, brewing coffee, walking in the door, closing a meeting, packing your bag."
              ]
            },
            {
              heading: "Anchors, If–Then Plans & Zeigarnik Bridges",
              type: "science",
              paragraphs: [
                "BJ Fogg's **Tiny Habits Recipe** [[ref:fogg-2019-tiny-habits]] replaces shaky clock alarms with **Habit Stacking**: *'After I [EXISTING ANCHOR], I will [NEW TINY BEHAVIOR].'* Because your existing routine already fires reliably, it acts as a rock-solid **Prompt (P)**.",
                "This aligns directly with Peter Gollwitzer's **Implementation Intentions** research [[ref:gollwitzer-1999-implementation]]: across **94 independent tests**, specifying an explicit *if–then* situational cue produced a medium-to-large boost in goal attainment (standardized effect size **Cohen's d = 0.65**) [[ref:gollwitzer-2006-meta]]. And to cut starting friction even further, pair your stack with a **Ready-to-Resume** bookmark [[ref:leroy-2018-ready-to-resume]] or Hemingway mid-paragraph bridge leveraging the **Zeigarnik Effect** [[ref:zeigarnik-1927-effect]]."
              ],
              callout: {
                label: "The Coffee-to-Pushups Proof",
                text: "Start with: 'After I press start on the coffee machine, I will do 2 pushups.' Ridiculous? Yes. Impossible to fail? Also yes. Repeat it for months, scale gently when it feels effortless, and suddenly a morning coffee equals 100 pushups—zero negotiation. The exact same Loopcraft builds a 500-word morning paper habit."
              }
            },
            {
              heading: "Engineer Three Academic Habit Stacks",
              type: "protocol",
              paragraphs: [
                "Write your Loopcraft stacks using the exact syntax below—never leave the anchor vague:"
              ],
              steps: [
                {
                  title: "Match location & energy",
                  detail: "Do NOT stack 'write 50 words' onto 'brush teeth in the bathroom' if your laptop is in another room. Pick the anchor immediately preceding sitting with your device."
                },
                {
                  title: "Write the exact sentence",
                  detail: "'After I [finish pouring morning coffee / open my laptop at the café], I will [open the active manuscript and type 50 starter words].'"
                },
                {
                  title: "Leave a Ready-to-Resume hook the day before",
                  detail: "End every writing session by writing one unfinished bullet or bold placeholder (`[NEXT: write 3 sentences explaining table 2]`) so your stacked loop launches in 3 seconds."
                }
              ]
            },
            {
              heading: "Stacking the Academic Writing Chain",
              type: "example",
              paragraphs: [
                "Notice how three tiny stacks link seamlessly:"
              ],
              bullets: [
                "**Stack 1 (Environment):** *After I sit down at my writing table, I will drop my phone into my backpack and zip it shut.*",
                "**Stack 2 (Starter Floor):** *After I zip my backpack shut, I will open my manuscript to yesterday's `[NEXT:]` note and write 50 words.*",
                "**Stack 3 (Shutdown):** *After my timer ends, I will write tomorrow's `[NEXT:]` note before opening email.*"
              ]
            },
            {
              heading: "Mismatched Anchors That Snap the Chain",
              type: "pitfalls",
              paragraphs: [
                "Habit stacks usually break for one of two structural reasons:"
              ],
              bullets: [
                "**Picking an inconsistent anchor:** Stacking onto 'after lunch' fails if lunch shifts between 11:45 AM and 2:30 PM. Pick an anchor with tight timing and location.",
                "**Skipping the Ready-to-Resume hook:** Even a great anchor stalls if you spend the first 12 minutes staring at yesterday's text trying to remember what you meant."
              ]
            }
          ],
          exercise: {
            title: "Write Your Habit Stacking Recipes",
            prompt: "Anchor your Golden Behavior onto an existing daily action you never miss.",
            fields: [
              {
                id: "c3-m4-l1-f1",
                label: "Primary Writing Stack: After I [existing anchor], I will [50-word tiny action]",
                placeholder: "After I take my first sip of morning coffee at my desk, I will open my manuscript and write 50 words before touching email.",
                type: "textarea"
              },
              {
                id: "c3-m4-l1-f2",
                label: "Phone-Protection Stack: After I [anchor], I will [phone boundary]",
                placeholder: "After I sit down for a Power Block, I will place my phone on a shelf in the hallway.",
                type: "text"
              },
              {
                id: "c3-m4-l1-f3",
                label: "Ready-to-Resume Shutdown Stack: After I [finish writing], I will [leave bookmark]",
                placeholder: "After my writing timer chimes, I will type one bold [NEXT:] sentence for tomorrow morning.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Time-based intentions break when schedules shift; anchoring onto reliable existing routines makes Prompts bulletproof.",
            "Explicit if–then / after–I–will plans produce a medium-to-large empirical boost (Cohen's d = 0.65 across 94 studies) by automating action initiation.",
            "Leaving a Ready-to-Resume note at the end of today's block eliminates tomorrow's blank-page freeze."
          ],
          citationIds: [
            "ref:fogg-2019-tiny-habits",
            "ref:gollwitzer-1999-implementation",
            "ref:gollwitzer-2006-meta",
            "ref:zeigarnik-1927-effect",
            "ref:leroy-2018-ready-to-resume"
          ]
        },
        {
          id: "c3-m4-l2",
          number: "3.9",
          title: "Step 5: Celebration & Gains Journal (The Gap and the Gain)",
          duration: "7 min",
          hook: "If you finish 250 words and immediately think 'That wasn't enough, I'm still behind on my thesis,' congratulations—you just trained your brain to hate writing tomorrow.",
          sections: [
            {
              heading: "Academics Are Trained to Live in 'The Gap'",
              type: "reality",
              paragraphs: [
                "Academia is a Gap-measuring machine. You submit one paper and immediately stare at the four unwritten ones. You win a small grant and instantly compare yourself to the star lab down the hall with ten times your funding.",
                "When you punish yourself after every writing session for not doing *more*, your brain logs writing as an emotionally punishing experience. Then you wonder why you dread opening the file the next morning."
              ]
            },
            {
              heading: "Instant Celebration + Progress Principle + The Gain",
              type: "science",
              paragraphs: [
                "BJ Fogg emphasizes a step most high-achievers laugh off until they test it: **immediate celebration ('Shine')** [[ref:fogg-2019-tiny-habits]]. Dopamine wires habits *right after* the tiny action—within seconds, not six months later when a journal editor sends an acceptance email. A quiet fist pump, a genuine smile, or saying *'Nice—vote cast'* locks the loop in.",
                "At the end of the day, **Gains Journal** applies Dan Sullivan and Benjamin Hardy's **The Gap and the Gain** [[ref:sullivan-2021-gap-gain]]: measure *backward* from where you started (the Gain) rather than *forward* against an infinitely receding ideal (the Gap). Why? Because **negativity bias** ensures negative events and harsh criticism exert a markedly stronger, longer-lasting psychological impact than positive events of equal size [[ref:baumeister-2001-negativity-bias]]. Yet Amabile and Kramer's ~12,000-diary-entry study proved **small wins** occurred on **76% of best workdays** [[ref:amabile-2011-progress-principle]], daily achievement logging boosts next-day engagement [[ref:wang-2018-daily-motivators]], and Seligman's *Three Good Things* raised happiness and lowered depressive symptoms for **6 months** [[ref:seligman-2005-positive]]."
              ],
              callout: {
                label: "Interactive Tool: Gains Journal",
                text: "In the Tools tab of this workspace, **Gains Journal** operationalizes this in two minutes a day: log **3 wins you created today** (*Review Today's Magic*) and define **3 wins you will make happen tomorrow** (*Design Tomorrow's Victory*). Every day ends as documented evidence—not amnesia."
              }
            },
            {
              heading: "Micro-Celebration + Evening Gains Check-In",
              type: "protocol",
              paragraphs: [
                "Pair instant neurological reinforcement with the evening and weekly Gains Journal check-in ritual:"
              ],
              steps: [
                {
                  title: "Within 3 seconds of finishing your tiny floor",
                  detail: "Pause, breathe out, and give yourself an authentic micro-celebration ('Done. One more brick laid.'). Never follow a win with 'now I still have 10 pages left.'"
                },
                {
                  title: "Every evening (2 minutes in Gains Journal)",
                  detail: "Write 3 wins you created today—big or tiny (e.g., 'Wrote 65 words with headache,' 'Said no to unnecessary meeting,' 'Walked 20 min'). Then write 3 tiny wins for tomorrow."
                },
                {
                  title: "Weekly & Monthly Check-In Protocol",
                  detail: "Every Friday (10 min) in your Weekly Focus Planner: score how many weekday focus blocks you completed (**___ / 5** weekdays—hitting 4–5/5 without guilt keeps momentum sustainable), celebrate one headline win, and write one forward sentence for next week. Every 4 weeks: look back at a month of logged wins so your confidence has receipts."
                }
              ]
            },
            {
              heading: "Turning Gap Dread Into Documented Gain",
              type: "example",
              paragraphs: [
                "Amina, a PhD researcher in environmental engineering, used to close her laptop at 5 PM feeling defeated whenever her daily word count fell under 500. She started ticking a physical wall calendar the second she hit 50 words and spending two minutes in **Gains Journal** at 5:15 PM listing 3 created wins (e.g., *'Drafted 180 words of Discussion; ran robustness check; took 20-min phoneless walk'*). Within three weeks, opening her draft at 8:30 AM stopped feeling like walking into a courtroom."
              ]
            },
            {
              heading: "Feeling 'Fake' About Celebrating Small Wins",
              type: "pitfalls",
              paragraphs: [
                "If cheering feels cheesy, don't fake a theatrical jump. Use something natural to your personality: checking a physical box with a thick pen, taking a slow sip of coffee while looking out the window, or writing the win in Gains Journal. What matters is the genuine internal signal: *'This worked. Do this again tomorrow.'*"
              ]
            }
          ],
          exercise: {
            title: "Your First Gains Journal Entry + Celebration Cue",
            prompt: "Practice switching from Gap-thinking to Gain-thinking right now.",
            fields: [
              {
                id: "c3-m4-l2-f1",
                label: "My natural micro-celebration right after hitting my 50-word floor",
                placeholder: "e.g., Check the box on my paper tracker, smile, and say 'Vote cast.'",
                type: "text"
              },
              {
                id: "c3-m4-l2-f2",
                label: "Review Today's Magic: 3 wins you created today (work or life, big or tiny)",
                placeholder: "1. \n2. \n3. ",
                type: "textarea"
              },
              {
                id: "c3-m4-l2-f3",
                label: "Design Tomorrow's Victory: 3 realistic wins you'll make happen tomorrow",
                placeholder: "1. \n2. \n3. ",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Habits wire on immediate emotional reward—punishing yourself after writing trains avoidance, not consistency.",
            "Measuring the Gain (backward from baseline) rather than the Gap (forward to perfection) protects inner work life against academic negativity bias.",
            "Logging 3 daily wins in Gains Journal turns invisible progress into an undeniable evidence file."
          ],
          citationIds: [
            "ref:fogg-2019-tiny-habits",
            "ref:sullivan-2021-gap-gain",
            "ref:amabile-2011-progress-principle",
            "ref:seligman-2005-positive",
            "ref:wang-2018-daily-motivators",
            "ref:baumeister-2001-negativity-bias"
          ]
        },
        {
          id: "c3-m4-l3",
          number: "3.10",
          title: "Steps 6–7: Self-Experiments (N=1) & Respecting Time",
          duration: "6 min",
          hook: "If you tried a new writing routine for four days, missed Friday, and declared 'habits don't work for me,' you didn't run an experiment. You panicked mid-pilot.",
          sections: [
            {
              heading: "Impatience Kills More Habits Than Laziness",
              type: "reality",
              paragraphs: [
                "Academics who happily run six pilot studies to tune a lab protocol will abandon a writing habit after three rocky mornings. We expect neural pathways built over ten years of deadline-driven panic to rewire in a long weekend.",
                "And when we miss a single day—because a kid got sick, a grant exploded, or we caught a cold—we fall into all-or-nothing collapse. One missed Tuesday turns into three dead weeks."
              ]
            },
            {
              heading: "Iteration, Automaticity Timelines & Recovery",
              type: "science",
              paragraphs: [
                "In **Tiny Habits** [[ref:fogg-2019-tiny-habits]] and **Atomic Habits** [[ref:clear-2018-atomic-habits]], habit formation is treated as **design iteration**, not moral testing. Real-world habit automaticity does not magically click in 21 days—depending on complexity, it routinely takes 6 to 12 weeks of consistent repetition in the same context.",
                "Just like in **The 12 Week Year** [[ref:moran-2013-12-week-year]], you treat each week as a clean **N=1 (single-person) self-experiment**: change one variable, track lead execution (aiming for **5/7 days** on your 7-day Walk · Work · Win tracker, or **4–5/5 weekdays** in your Weekly Focus Planner—never fragile 100% perfection), and protect **psychological detachment** in the evenings [[ref:sonnentag-2007-detachment]] so your brain actually recovers between reps."
              ],
              callout: {
                label: "The Never-Miss-Twice Rule",
                text: "Missing one day is life. Missing two days in a row is the start of a new habit (not writing). On Day 2 after a miss, drop all ego and execute ONLY your 50-word floor."
              }
            },
            {
              heading: "Step 6 (N=1 Iteration) & Step 7 (Respecting Time)",
              type: "protocol",
              paragraphs: [
                "Lock in your final two steps of the 7-Step Creation Protocol:"
              ],
              steps: [
                {
                  title: "Step 6: Run 2-Week N=1 (Single-Person) Habit Experiments",
                  detail: "Test ONE tweak for 14 days (e.g., café vs. home desk, 8:00 AM vs. 10:30 AM, lo-fi audio vs. silence). Keep a single tick-mark log. Never overhaul three variables at once."
                },
                {
                  title: "Step 7: Respect Time & Scale Only After Automaticity",
                  detail: "Stay at your tiny floor until starting feels boringly automatic (2–4 weeks). Only THEN scale from 50 words to 250 words, or 25 minutes to a 60–90 minute Power Block."
                },
                {
                  title: "Protect Hard Shutdowns",
                  detail: "Once your block and daily wins are done, detach guilt-free in the evening [[ref:sonnentag-2007-detachment]]. Rest is part of the repetition engine."
                }
              ]
            },
            {
              heading: "Scaling Without Breaking",
              type: "example",
              paragraphs: [
                "Instead of jumping from 0 daily words to 90-minute mornings, run the ladder cleanly: **Weeks 1–2** = 50-word starter floor right after coffee. **Weeks 3–4** = 250-word cafeteria ritual. **Weeks 5–12** = full 60–90 minute Power Block protecting your #1 paper. Each rung locks in before you climb."
              ]
            },
            {
              heading: "Changing Three Variables Every Monday",
              type: "pitfalls",
              paragraphs: [
                "When a week feels bumpy, resist the urge to throw out your morning walk, change your writing spot, and switch apps all at once. In N=1 experimentation, changing multiple variables simultaneously destroys your signal—adjust one lever for 14 days and read the data cleanly."
              ]
            }
          ],
          exercise: {
            title: "Design Your First 14-Day N=1 Self-Experiment",
            prompt: "Define the exact experiment you will run for the next two weeks—including your miss-recovery rule.",
            fields: [
              {
                id: "c3-m4-l3-f1",
                label: "Hypothesis for Weeks 1–2 (If I do [tiny stack] at [context], I will hit 5/7 days on my Walk · Work · Win tracker)",
                placeholder: "If I write 50 words at the kitchen table right after making coffee (phone in hallway), I will hit at least 5 out of 7 days (Mon–Sun).",
                type: "textarea"
              },
              {
                id: "c3-m4-l3-f2",
                label: "My Never-Miss-Twice Recovery Plan (what happens the morning after a missed day)",
                placeholder: "Drop all guilt, shrink target to 50 words or 5 minutes, and log it in Gains Journal immediately.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Treat missed reps as data from an N=1 (single-person) self-experiment, never as proof of personal failure.",
            "Five out of seven days on Walk · Work · Win (or 4–5/5 weekdays on your Focus Planner) beats burning out by Wednesday; protect Never-Miss-Twice continuity.",
            "Respect the timeline: earn automaticity at a tiny floor before scaling duration or word counts."
          ],
          citationIds: [
            "ref:fogg-2019-tiny-habits",
            "ref:clear-2018-atomic-habits",
            "ref:sonnentag-2007-detachment",
            "ref:moran-2013-12-week-year"
          ]
        }
      ]
    },
    {
      id: "c3-m5",
      number: "Part 5",
      title: "Stopping bad habits, part one",
      summary: "Before you rip out destructive academic habits, fix the psychology underneath them: rebuild Bandura self-efficacy against impostor spirals, and harness pain-and-pleasure leverage over emotional procrastination.",
      lessons: [
        {
          id: "c3-m5-l1",
          number: "3.11",
          title: "Beliefs, Bandura's Self-Efficacy & the Imposter Reset Protocol",
          duration: "7 min",
          hook: "You can memorize every habit formula on earth, and still stall on Monday morning if a quiet voice inside your head whispers: 'Who are you kidding? Everyone else in this department actually knows what they're doing.'",
          sections: [
            {
              heading: "The Quiet Sabotage of Impostor Feelings",
              type: "reality",
              paragraphs: [
                "Bad academic habits—over-preparing slides until midnight, hiding behind endless reading, avoiding submitting a ready paper—rarely come from laziness. They come from self-doubt dressed up as 'high standards.'",
                "When I walked into senior faculty rooms early in my career, I assumed everyone else had a secret manual I missed. That belief makes you either freeze (procrastinate so failure doesn't test your talent) or overwork yourself into exhaustion to prove you aren't a fraud."
              ]
            },
            {
              heading: "Self-Efficacy & the Impostor Attribution Trap",
              type: "science",
              paragraphs: [
                "Albert Bandura's **Self-Efficacy Theory** [[ref:bandura-1977-self-efficacy]], [[ref:bandura-1997-self-efficacy]] shows that belief in your capability to execute specific tasks governs persistence, effort, and stress resilience—and that **personal mastery experiences** (documented wins) are the #1 source of self-efficacy, far stronger than empty pep talks.",
                "Meanwhile, Clance and Imes [[ref:clance-1978-impostor]] defined the **Impostor Phenomenon**, where high achievers credit wins to luck and blame setbacks on permanent incompetence. Systematic reviews confirm how widespread this is: Bravata et al. (2020) documented prevalence ranging from **9% to 82%** across 62 studies depending on screening tool and cutoff, often clustering high in student and academic cohorts [[ref:bravata-2020-impostor-review]], while Salari et al. (2025) reported a **62%** pooled prevalence across 30 studies (*N* = 11,483) of trainees and providers [[ref:salari-2025-impostor]]. Generic cheerleading fails researchers because it lacks evidence; **Dialectical ('Both/And') reframing** [[ref:linehan-1993-dbt]] plus an objective evidence audit actually restores agency."
              ],
              callout: {
                label: "Interactive Tool: Imposter Reset Protocol",
                text: "Whenever self-doubt hijacks a writing session, open the **Imposter Reset Protocol** in the Tools tab: start with one grounding breath (Step 0), then run the 5 one-minute steps — **1. Spot the Fraud Narrative → 2. Collect 3–5 Objective Evidence Points → 3. Rewrite with 'Both/And' → 4. Build Self-Compassion & Credit Your Toolkit → 5. Take one small connecting action**."
              }
            },
            {
              heading: "Reset Beliefs Before Trying to Break a Habit",
              type: "protocol",
              paragraphs: [
                "You cannot sustain behavior change while believing you are fundamentally broken. Run this 3-part belief reset:"
              ],
              steps: [
                {
                  title: "Spot the Fraud Attribution",
                  detail: "Catch phrases like 'My paper only got accepted because the reviewers were tired' or 'I just can't write consistently.'"
                },
                {
                  title: "Pull Objective Receipts",
                  detail: "Write 3 concrete facts from your actual record (degrees earned, methods mastered, revisions survived, wins in Gains Journal)."
                },
                {
                  title: "Use a Dialectical 'Both/And' Reframe",
                  detail: "Replace 'I'm an impostor' with: 'I feel uncertain about this section right now **AND** I have figured out hard problems before and can write 50 words next' [[ref:linehan-1993-dbt]]."
                }
              ]
            },
            {
              heading: "Defusing Post-Committee Doubt in 5 Minutes",
              type: "example",
              paragraphs: [
                "After a tense committee meeting, Kofi—a fourth-year clinical psychology PhD candidate—spent two days avoiding his Discussion section, convinced he had tricked his advisors into admitting him. Running the **Imposter Reset Protocol** took five minutes: he breathed (Step 0), named the fraud script (Step 1), pulled three concrete receipts from Gains Journal including two accepted abstracts and a completed dataset (Step 2), wrote a *Both/And* reframe (Step 3), gave himself the same compassion he'd offer a lab mate and credited his writing toolkit (Step 4), and texted a peer co-writing buddy before drafting 60 words (Step 5)."
              ]
            },
            {
              heading: "Waiting for Confidence Before Acting",
              type: "pitfalls",
              paragraphs: [
                "Confidence does not precede mastery; Bandura proved mastery experiences *create* confidence [[ref:bandura-1977-self-efficacy]]. Act small first, log the evidence, and let self-efficacy catch up."
              ]
            }
          ],
          exercise: {
            title: "5-Minute Imposter & Self-Efficacy Reset",
            prompt: "Defuse one recurring self-limiting belief that keeps your worst writing avoidance habits alive.",
            fields: [
              {
                id: "c3-m5-l1-f1",
                label: "The limiting belief / impostor narrative that stalls your writing",
                placeholder: "e.g., My writing isn't rigorous enough yet, so I shouldn't draft until I read 15 more papers.",
                type: "text"
              },
              {
                id: "c3-m5-l1-f2",
                label: "3 objective evidence points from your actual academic track record",
                placeholder: "1. Passed qualifying exam / thesis proposal\n2. Solved nasty data pipeline bug last month\n3. Received positive feedback on methods clarity",
                type: "textarea"
              },
              {
                id: "c3-m5-l1-f3",
                label: "Your Both/And Reframe + next 50-word action",
                placeholder: "I feel nervous exposing an unfinished argument AND I have mastered hard drafts before by writing ugly first versions—next step: draft 50 words of paragraph 2.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Self-efficacy is built on logged mastery experiences (receipts), not generic positive affirmations.",
            "Impostor feelings are widespread across academia (9%–82% across studies; ~62% pooled in trainee meta-analyses) and silently drive perfectionist procrastination and overwork.",
            "Dialectical 'Both/And' reframing paired with self-compassion lets you feel nervous AND still take the next tiny behavioral step."
          ],
          citationIds: [
            "ref:bandura-1977-self-efficacy",
            "ref:bandura-1997-self-efficacy",
            "ref:clance-1978-impostor",
            "ref:bravata-2020-impostor-review",
            "ref:salari-2025-impostor",
            "ref:linehan-1993-dbt"
          ]
        },
        {
          id: "c3-m5-l2",
          number: "3.12",
          title: "Pain-and-Pleasure Leverage & Procrastination as Emotion Regulation",
          duration: "7 min",
          hook: "Why can you ignore a vital manuscript for three weeks—and then suddenly write 3,000 words in 18 hours the night before submission? Because at 11 PM, the pain of failing finally beat the pain of starting.",
          sections: [
            {
              heading: "We Move Toward Pleasure and Away From Pain",
              type: "reality",
              paragraphs: [
                "Academics pretend we make logical cost-benefit calculations. In reality, our nervous system makes moment-to-moment emotional trades. Every morning you skip writing to answer emails, your brain made a fast trade: 'Avoid the awkwardness of an unclear paragraph; grab the mild comfort of an empty inbox.'",
                "As long as procrastination feels painless *today* and the penalty sits three months away, your bad habit wins effortlessly."
              ]
            },
            {
              heading: "Temporal Motivation, Emotion Regulation & Mental Contrasting",
              type: "science",
              paragraphs: [
                "Piers Steel's meta-analysis (**Temporal Motivation Theory**) [[ref:steel-2007-procrastination]] explains why distant deadlines collapse: Utility drops sharply when **Delay (D)** is large and **Task Aversiveness** is high. Sirois and Pychyl [[ref:sirois-2013-procrastination]] show that procrastination is fundamentally **short-term mood repair**—sacrificing Future Self so Present Self feels slightly less anxious right now.",
                "How do you flip that leverage constructively without terrorizing yourself? Gabriele Oettingen's **Fantasy Realization Theory (FRT)** and **Mental Contrasting with Implementation Intentions (MCII)** [[ref:oettingen-2001-frt]], [[ref:oettingen-2010-mcii]] prove that pairing vivid future **pleasure** with honest present **obstacles and consequences** creates genuine physiological energization. Pair this with **affective forecasting** checks [[ref:wilson-2005-affective-forecasting]] (the **10-10-10 Rule**: how will this choice feel in 10 minutes, 10 months, 10 years?) to break short-term emotional hijacks."
              ],
              callout: {
                label: "Dual-Valence Leverage",
                text: "Just like Step 4 of the *Weekly Focus Planner*, combine **Pleasure** (vividly picture finishing your paper and closing your laptop at 5 PM guilt-free) with honest **Pain** (picture repeating this exact anxious loop six months from now). Don't wait for deadline panic to manufacture pain—bring it gently into focus now."
              }
            },
            {
              heading: "Rewire the Emotional Math of Starting",
              type: "protocol",
              paragraphs: [
                "Use this two-part leverage reset whenever a bad habit (scrolling, inbox-hiding, binge-reading) keeps beating your writing block:"
              ],
              steps: [
                {
                  title: "Step 1: Name the emotion you are trying to escape",
                  detail: "Before opening a distraction tab, pause 10 seconds and label the feeling: 'I'm feeling confused / exposed / bored with this Methods table.' Naming lowers emotional threat."
                },
                {
                  title: "Step 2: Apply the 10-10-10 Pain-and-Pleasure Check",
                  detail: "Ask: How will scrolling feel in 10 minutes (numb, guilty) vs. writing 50 words for 10 minutes (relieved, proud)? How will this compound in 10 months?"
                },
                {
                  title: "Step 3: Link Pleasure to the First Step",
                  detail: "Connect today's 50-word start directly to your **SMARTER goal** (a Specific, Measurable, Achievable, Relevant, Time-bound 12-week target charged with emotional Pleasure and Pain anchors)—what freedom, graduation, or relief it unlocks for you and the people you care about."
                }
              ]
            },
            {
              heading: "Flipping the Sunday Night Dread",
              type: "example",
              paragraphs: [
                "Notice how the Weekly Focus Planner uses this trick deliberately: first visualize **succeeding** at every Tiny Win this week and how Friday evening feels; then deliberately visualize **failing** to finish because of your #1 distraction. Turning fear from a paralyzing fog into targeted fuel pulls you onto the page on Monday morning."
              ]
            },
            {
              heading: "All-Pain Scare Tactics Without a Tiny Next Move",
              type: "pitfalls",
              paragraphs: [
                "Picturing failure *without* an attainable 50-word starting step just spikes anxiety and sends you straight back into avoidance. Always pair honest cost with a ridiculously easy opening move."
              ]
            }
          ],
          exercise: {
            title: "Build Your Pain-and-Pleasure Leverage Anchor",
            prompt: "Make the hidden long-term cost of your bad habit visible today—and anchor real pleasure to showing up.",
            fields: [
              {
                id: "c3-m5-l2-f1",
                label: "The uncomfortable emotion that usually drives my procrastination",
                placeholder: "e.g., Fear that my analysis is flawed; dread of blank-page ambiguity.",
                type: "text"
              },
              {
                id: "c3-m5-l2-f2",
                label: "Pain Leverage: What stays painful in 10 months if this bad habit keeps winning?",
                placeholder: "e.g., Still stuck in PhD year 5 with zero first-author submissions, hating weekends, constant low-grade guilt.",
                type: "textarea"
              },
              {
                id: "c3-m5-l2-f3",
                label: "Pleasure Leverage: What feels genuinely good 10 minutes after I finish today's Power Block?",
                placeholder: "e.g., Walking outside guilt-free, enjoying dinner without carrying an unfinished draft in my head.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Procrastination is emotion regulation, not poor calendar math: Present Self trades Future Self's peace for 30 seconds of comfort.",
            "Dual-valence visualization (pairing honest cost of inaction with vivid reward of completion) energizes action without panic.",
            "Using the 10-10-10 perspective exposes how cheap distractions sour quickly while small writing reps feel great within minutes."
          ],
          citationIds: [
            "ref:sirois-2013-procrastination",
            "ref:steel-2007-procrastination",
            "ref:oettingen-2001-frt",
            "ref:oettingen-2010-mcii",
            "ref:wilson-2005-affective-forecasting"
          ]
        }
      ]
    },
    {
      id: "c3-m6",
      number: "Part 6",
      title: "Stopping bad habits, part two",
      summary: "Four concrete protocols to dismantle any destructive academic habit: remove the prompt, break the 5-link chain, replace the routine, or outgrow the weed entirely using the Garden Metaphor.",
      lessons: [
        {
          id: "c3-m6-l1",
          number: "3.13",
          title: "Protocols 1–2: Remove the Prompt & Break the Habit Chain",
          duration: "7 min",
          hook: "Trying to 'resist' a smartphone sitting face-up beside your keyboard while writing a tough paragraph is like trying to diet while holding an open box of warm donuts. Stop negotiating with the trigger.",
          sections: [
            {
              heading: "Resisting Prompts Drains You Dry",
              type: "reality",
              paragraphs: [
                "Most academics try to quit bad habits at the very end of the chain—right when their hand is already reaching for Slack, social media, or the snack drawer. By then, the cue already fired.",
                "Remember **B = MAP** (*Behavior = Motivation + Ability + Prompt*) [[ref:fogg-2009-fbm]]: remove the **Prompt (P)** or spike the friction so **Ability (A)** collapses, and the bad habit simply cannot execute. Zero willpower required."
              ]
            },
            {
              heading: "Brain Drain & Cognitive Switching Costs",
              type: "science",
              paragraphs: [
                "A famous controlled experiment by Ward et al. (**Brain Drain**) [[ref:ward-2017-brain-drain]] proved that having your own smartphone sitting *on your desk*—even face down and completely silenced—measurably reduces available working memory and fluid intelligence compared to leaving the phone **in another room**.",
                "Every quick glance also triggers Sophie Leroy's **Attention Residue** [[ref:leroy-2009-attention-residue]], leaving part of your mind stuck on the email or post you just read, shattering the deep cognitive immersion required for real research [[ref:newport-2016-deep-work]]."
              ],
              callout: {
                label: "Why 'Silent Mode on the Desk' Fails",
                text: "Your brain burns active cognitive bandwidth inhibiting the urge to check a visible phone. Put it in another room, a zipped backpack, or a hallway locker during writing blocks."
              }
            },
            {
              heading: "Surgical Disassembly (Protocols 1 & 2)",
              type: "protocol",
              paragraphs: [
                "Use the first two habit-stopping protocols to cut bad academic behaviors off before they reach full speed:"
              ],
              steps: [
                {
                  title: "Protocol 1: Remove the Prompt (Zero-Signal Environment)",
                  detail: "Make the cue physically vanish during deep work: phone in another room, email client closed (not minimized), desktop notifications disabled, distracting sites blocked or logged out, laptop booted straight into your writing folder."
                },
                {
                  title: "Protocol 2: Break the 5-Link Chain Early",
                  detail: "Every bad habit is a 5-link sequence (e.g., 1. Hit hard sentence -> 2. Open new browser tab -> 3. Type social/news URL -> 4. Scroll feed -> 5. 40 minutes gone). Intervene at Link 1 or 2—never Link 4! For example, remove distracting bookmarks, turn off Wi-Fi before opening your draft, or use a physical timer that keeps your hands away from opening a new browser tab."
                }
              ]
            },
            {
              heading: "Breaking the Evening Scroll & Morning Inbox Chains",
              type: "example",
              paragraphs: [
                "**5-Link Morning Inbox Chain:** 1. Sit at desk -> 2. Open browser -> 3. Click pinned Outlook tab -> 4. Read demanding admin email -> 5. Spend 2 hours reactive. **Cut Link 2/3:** Unpin email, keep Wi-Fi off until 250 words are written, or write in a standalone plain-text / Word window before opening any browser.",
                "**5-Link Late-Night Screen Chain:** 1. Tired after dinner -> 2. Sit on sofa with phone -> 3. Open short-form video -> 4. Bed at 1 AM -> 5. Foggy Tuesday writing block. **Cut Link 2:** Plug the phone charger in the kitchen, not beside the sofa or bed."
              ]
            },
            {
              heading: "Leaving 'Just One Tab' Open",
              type: "pitfalls",
              paragraphs: [
                "Relying on willpower at Link 4 ('I'll just glance at my inbox for 60 seconds while my code compiles') almost always fails. If the browser tab or phone is within one click, your tired brain will take it—cut Link 1 or Link 2 instead."
              ]
            }
          ],
          exercise: {
            title: "Map & Cut Your 5-Link Bad Habit Chain",
            prompt: "Choose one distracting habit and apply Protocol 1 (Prompt Removal) and Protocol 2 (Early Chain Break).",
            fields: [
              {
                id: "c3-m6-l1-f1",
                label: "Write all 5 links of your worst workday distraction chain",
                placeholder: "1. Hit confusing paragraph\n2. Reach for mouse\n3. Open browser tab\n4. Visit news/social feed\n5. Lose 35 minutes",
                type: "textarea"
              },
              {
                id: "c3-m6-l1-f2",
                label: "Exact prompt removal & early chain cut (at Link 1 or 2)",
                placeholder: "Phone stays in backpack across the room; browser closed & Wi-Fi off for first 30 min; keep paper scratchpad beside laptop to jot doubts instead of clicking.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Even a silenced phone on your desk quietly steals working-memory capacity (Brain Drain).",
            "Removing the Prompt makes willpower unnecessary—if the cue never fires, the habit loop stays asleep.",
            "Break multi-step distraction habits at Link 1 or 2, long before you are deep inside the feed or inbox."
          ],
          citationIds: [
            "ref:ward-2017-brain-drain",
            "ref:fogg-2009-fbm",
            "ref:leroy-2009-attention-residue",
            "ref:newport-2016-deep-work"
          ]
        },
        {
          id: "c3-m6-l2",
          number: "3.14",
          title: "Protocols 3–4: Replace the Routine & Outgrow It (The Garden Metaphor)",
          duration: "7 min",
          hook: "If you rip out a weed and leave bare dirt, another weed grows back twice as fast. Stop obsessing over pulling weeds—start planting flowers until the weeds lose their ground.",
          sections: [
            {
              heading: "Vacuum Habits Always Refill",
              type: "reality",
              paragraphs: [
                "Have you ever tried to simply *stop* checking Slack, *stop* doomscrolling at 3 PM, or *stop* comparing yourself on Google Scholar—without putting anything else in that slot? It lasts three days, feels miserable, and snaps back.",
                "Why? Because the trigger (desk stress, afternoon slump, loneliness) didn't disappear, and your brain still craves the relief or stimulation that habit gave you."
              ]
            },
            {
              heading: "The Golden Rule of Habit Change & Outgrowing Traps",
              type: "science",
              paragraphs: [
                "Charles Duhigg's **Golden Rule of Habit Change** [[ref:duhigg-2012-power-of-habit]] states that you rarely extinguish a habit loop cleanly—instead, you **keep the same Cue and deliver a comparable Reward, while swapping in a healthier Routine** [[ref:clear-2018-atomic-habits]].",
                "Even deeper is **outgrowing** toxic academic habits—such as obsessive **social comparison** on academic social media [[ref:festinger-1954-social-comparison]], **pluralistic ignorance** (thinking everyone else finds research effortless) [[ref:prentice-1993-pluralistic-ignorance]], and chasing the **Hedonic Treadmill** of 'I'll finally relax after the next paper/grant' [[ref:brickman-1971-hedonic-treadmill]]. When you fill your mornings with meaningful writing, outdoor walks, and real peer community, shallow comparison and frantic busywork simply lose their oxygen."
              ],
              callout: {
                label: "The Garden Metaphor",
                text: "Think of your academic life as a garden. You can spend all summer furiously pulling weeds (trying to 'quit procrastination' through guilt)—or you can plant flowers (a 250-word morning ritual, a 20-minute phoneless walk, an evening Gains Journal entry, real friendships outside lab). **Plant flowers, and the weeds lose their ground.**"
              }
            },
            {
              heading: "Swap & Outgrow (Protocols 3 & 4)",
              type: "protocol",
              paragraphs: [
                "Apply Protocols 3 and 4 when a cue cannot simply be deleted:"
              ],
              steps: [
                {
                  title: "Protocol 3: Replace the Routine (Keep Cue + Reward)",
                  detail: "When the afternoon 2:30 PM slump hits (Cue) and you crave mental relief (Reward), swap 30 minutes of doomscrolling for a 10-minute outdoor walk, a 10-minute **NSDR** (*Non-Sleep Deep Rest*, a guided audio relaxation protocol), or stretching with tea. Same break relief, zero attention hangover."
                },
                {
                  title: "Protocol 3 (Writing Edition): Swap Avoidance for the 5-Minute Ugly Outline",
                  detail: "When blank-page dread hits (Cue), swap 'open Google Scholar for 45 min' with 'write 3 ugly bullet points with `[CHECK REF]` placeholders'—gives you the same relief of moving forward without derailing."
                },
                {
                  title: "Protocol 4: Outgrow the Habit (Garden Design)",
                  detail: "Invest your prime energy in positive identity anchors—Walk, Work, Win, sprint pods, hobbies after 6 PM. As your life gets fuller and your system generates steady outputs, cheap distraction loops lose their pull naturally."
                }
              ]
            },
            {
              heading: "Replacing the 'Compare & Despair' Loop",
              type: "example",
              paragraphs: [
                "**Old loop:** Cue = finish awkward lab meeting -> Routine = scroll academic social feeds or Google Scholar profiles of peers -> Reward = distraction (paired with toxic upward comparison). **Replaced & Outgrown:** Swap the post-meeting break for a 10-minute phoneless walk + open **Gains Journal** to log one personal Gain. After two months of steady paper output, the urge to obsess over strangers' CV metrics largely evaporates."
              ]
            },
            {
              heading: "Swapping in a 'Reward' That Delivers Zero Relief",
              type: "pitfalls",
              paragraphs: [
                "If your replacement routine feels like extra punishment ('instead of scrolling at 3 PM, I'll reorganize my tax receipts'), your brain will reject the trade within 48 hours. Pick a swap that genuinely satisfies the need for rest, novelty, or progress."
              ]
            }
          ],
          exercise: {
            title: "Design Your Routine Swap & Garden Plan",
            prompt: "Apply Protocol 3 (Replace) and Protocol 4 (Outgrow) to one persistent academic habit.",
            fields: [
              {
                id: "c3-m6-l2-f1",
                label: "Protocol 3 Swap: Same Cue + Same Reward -> New Healthy Routine",
                placeholder: "Cue: 2:30 PM mental fatigue. Old routine: 25 min YouTube/news. New routine (same break reward): 10-min outdoor walk + cold water.",
                type: "textarea"
              },
              {
                id: "c3-m6-l2-f2",
                label: "Protocol 4 Garden: 2 'flowers' (positive habits/activities) I will plant this month so weeds lose ground",
                placeholder: "1. Daily 8:30 AM 250-word writing ritual\n2. Guilt-free evening hobby (guitar/gym) starting at 6:00 PM",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Deleting a bad routine without satisfying the underlying need leaves a vacuum that pulls you right back.",
            "The Golden Rule of Habit Change keeps the cue and reward intact while substituting a constructive routine.",
            "The Garden Metaphor works: building meaningful work rituals and detached evening recovery naturally crowds out destructive habits."
          ],
          citationIds: [
            "ref:duhigg-2012-power-of-habit",
            "ref:clear-2018-atomic-habits",
            "ref:brickman-1971-hedonic-treadmill",
            "ref:festinger-1954-social-comparison",
            "ref:prentice-1993-pluralistic-ignorance"
          ]
        }
      ]
    },
    {
      id: "c3-m7",
      number: "Part 7",
      title: "Troubleshooting and the top 10 mistakes",
      summary: "Learn how to troubleshoot stalled habits using scheduling and social accountability—and avoid the top 10 mistakes in academic behavior change while locking in the complete 1 + 1 + 1 = 4 Power Trio Operating System (OS).",
      lessons: [
        {
          id: "c3-m7-l1",
          number: "3.15",
          title: "Habit Troubleshooting, Scheduling & Social Accountability",
          duration: "7 min",
          hook: "So you designed a clean stack, shrank your floor to 50 words, and by Week 3 it still started slipping. Good. Now we put on our scientist hat and troubleshoot the machine—without blaming your soul.",
          sections: [
            {
              heading: "Every System Drifts Without Maintenance",
              type: "reality",
              paragraphs: [
                "Semesters mutate. Teaching starts, field data breaks, deadlines cluster, and suddenly the 8:30 AM slot you loved gets swallowed by a standing lab meeting.",
                "Most academics treat drift as personal defeat. System builders treat drift as routine mechanical calibration—just like re-zeroing a lab scale when the room temperature shifts."
              ]
            },
            {
              heading: "Scheduling, 'Who Not How' & Spaced Retrieval",
              type: "science",
              paragraphs: [
                "Paul Silvia emphasizes two unglamorous tools that keep academic writers moving year after year: **calendar-defended writing slots** (if it isn't on the calendar as an unmovable appointment, someone else will book over it) and structured peer writing accountability groups (which Silvia playfully calls *'Agraphia'* groups) [[ref:silvia-2018-write-a-lot]].",
                "Dan Sullivan and Benjamin Hardy's **Who Not How** [[ref:sullivan-2020-who-not-how]] pushes the same point: stop trying to brute-force every obstacle alone in isolation. Co-working sessions, **LaunchPad Sprint Pods**, or even a quiet peer check-in dramatically raise follow-through. And to keep these mental models active under stress rather than forgotten two weeks after finishing a lesson, **MindFlip** leverages retrieval practice and distributed practice—the two highest-utility learning strategies identified across cognitive psychology [[ref:dunlosky-2013-learning]], [[ref:karpicke-2008-retrieval]]."
              ],
              callout: {
                label: "Interactive Tool: MindFlip + Sprint Pods",
                text: "Re-reading notes is low-utility passive comfort [[ref:dunlosky-2013-learning]]. Five minutes a week flipping **MindFlip** reframe cards—paired with a peer check-in pod—keeps your habit OS top-of-mind when deadline chaos hits."
              }
            },
            {
              heading: "The 4-Point Habit Troubleshooting Checklist",
              type: "protocol",
              paragraphs: [
                "Whenever a habit stalls for 3+ days, walk through these four checks in order:"
              ],
              steps: [
                {
                  title: "1. Check Calendar Protection (Scheduling)",
                  detail: "Did meetings or student drop-ins invade your writing block? Put recurring 'Research / Writing — Busy' blocks on your shared calendar and treat them like teaching lectures."
                },
                {
                  title: "2. Check Behavior Friction (B = MAP)",
                  detail: "Under BJ Fogg's Behavior Model (**B = MAP**: Behavior = Motivation + Ability + Prompt) [[ref:fogg-2009-fbm]], did the floor silently creep back up from 50 words to 'finish whole section'? Shrink it back down until starting feels effortless again."
                },
                {
                  title: "3. Check the Prompt Stability",
                  detail: "Did your anchor change (e.g., new semester commute)? Re-anchor the stack onto a stable current routine."
                },
                {
                  title: "4. Add Social Accountability ('Who')",
                  detail: "Book two 45-minute silent co-writing sessions a week with a colleague, join a Sprint Pod, or text a lab mate: 'Starting my 250 words now—ping you in 30 min.'"
                }
              ]
            },
            {
              heading: "Rescuing a Derailed Semester Habit in 48 Hours",
              type: "example",
              paragraphs: [
                "When autumn teaching started, Tomas lost his 9 AM writing block to prep anxiety. Instead of quitting until December, he ran the 4-point check: moved his calendar block to 7:45–8:30 AM *before* campus prep, shrunk his floor back to 50 words, and booked a Tuesday/Thursday silent Zoom co-writing room with two peers from his cohort. Writing resumed within 48 hours."
              ]
            },
            {
              heading: "Waiting for a 'Quiet Month' to Restart",
              type: "pitfalls",
              paragraphs: [
                "Telling yourself 'I'll restart my writing habit once midterms / grading / this conference are over' guarantees permanent interruption. Troubleshoot inside the busy week by shrinking your floor to 50 words and booking one 30-minute peer co-writing slot."
              ]
            }
          ],
          exercise: {
            title: "Build Your Calendar Lock & Accountability Protocol",
            prompt: "Protect your writing block on your calendar and choose one simple social accountability mechanism.",
            fields: [
              {
                id: "c3-m7-l1-f1",
                label: "My calendar-blocked writing slots (days, exact times, marked 'Busy')",
                placeholder: "Mon–Fri, 8:15–9:00 AM ('Deep Writing Block — Do Not Book')",
                type: "text"
              },
              {
                id: "c3-m7-l1-f2",
                label: "My Social Accountability 'Who' (peer check-in, silent co-writing buddy, or Sprint Pod)",
                placeholder: "e.g., Text Lina every morning when 50 words are done + 2x/week silent library writing session.",
                type: "text"
              },
              {
                id: "c3-m7-l1-f3",
                label: "Troubleshooting Checklist: Actions to lock in this week",
                type: "checklist",
                items: [
                  "Block recurring writing appointments on my calendar for the next 4 weeks",
                  "Re-verify my 50-word floor feels genuinely easy on a tired day",
                  "Set up a 1-person or small-group accountability ping",
                  "Run a 3-minute MindFlip session to lock in core reframes"
                ]
              }
            ]
          },
          keyTakeaways: [
            "Unscheduled writing time gets eaten by whoever shouts loudest; defend it on your calendar like a lecture.",
            "When a habit stalls, troubleshoot Scheduling, Ability friction, Prompt drift, and Social support—never character.",
            "Active retrieval (MindFlip) and lightweight peer accountability keep your system alive during chaotic semesters."
          ],
          citationIds: [
            "ref:silvia-2018-write-a-lot",
            "ref:sullivan-2020-who-not-how",
            "ref:dunlosky-2013-learning",
            "ref:karpicke-2008-retrieval",
            "ref:fogg-2009-fbm"
          ]
        },
        {
          id: "c3-m7-l2",
          number: "3.16",
          title: "Top 10 Behavior-Change Mistakes & Running the Full Power Trio OS",
          duration: "9 min",
          hook: "Here is the capstone filter that keeps you out of the traps almost every smart academic falls into—and shows how Direction, Execution, and Automation fuse into one unstoppable operating system.",
          sections: [
            {
              heading: "Smart People Make Predictable Mistakes",
              type: "reality",
              paragraphs: [
                "PhDs are trained to critique everything, optimize prematurely, and suffer silently. That exact academic training causes people to sabotage simple behavior change. Knowing these ten traps ahead of time saves you months of spinning your wheels."
              ]
            },
            {
              heading: "The Top 10 Mistakes in Academic Behavior Change",
              type: "pitfalls",
              paragraphs: [
                "Spot which of these ten mistakes you have made before—and keep this list handy whenever you feel tempted to overcomplicate things [[ref:clear-2018-atomic-habits]]:"
              ],
              ordered: [
                "**Relying on motivation instead of systems.** Waiting to 'feel like it' guarantees binge-and-crash cycles.",
                "**Starting way too big.** Choosing 1,000 words on Day 1 instead of a 50-word floor.",
                "**Changing too many habits at once.** Installing five new routines Monday morning crashes by Wednesday.",
                "**Ignoring prompts and environment.** Leaving your phone on the desk and email open while hoping for focus.",
                "**Missing celebration (living in The Gap).** Finishing 250 words and beating yourself up for not doing 1,000.",
                "**Quitting after one missed day.** Treating a messy Tuesday as total failure instead of invoking Never-Miss-Twice.",
                "**Copying someone else's exact schedule.** Ignoring your own Terrain Survey and chronotype.",
                "**Treating reading/formatting as writing.** Hiding behind Zotero, LaTeX styling, and extra papers instead of generating prose.",
                "**Trying to solo everything in isolation.** Refusing peer accountability, co-writing, or honest support.",
                "**'Self-sabotage with a PhD.'** Refusing to test a practical tool unless a randomized controlled trial proves it works for 100% of humans, instead of running a 14-day N=1 (single-person) self-experiment."
              ]
            },
            {
              heading: "Why 1 + 1 + 1 = 4 Across All Three Subsystems",
              type: "science",
              paragraphs: [
                "Now zoom out and look at the entire **PhD Power Trio Academic Operating System (OS)**. Each subsystem solves one specific failure mode, and together they multiply each other:"
              ],
              bullets: [
                "**Direction (*The 12-Week Paper System*):** Eliminates Q3 (Urgent, Not Important busywork) and Q4 (Not Urgent, Not Important distraction) drift via **Power Audit**, picks ONE 12-week **SMARTER** North Star goal (*Specific, Measurable, Achievable, Relevant, Time-bound*, plus Pleasure/Pain emotional anchors), and automates daily obstacle handling with **MCII** (Mental Contrasting with Implementation Intentions) and **WOOP** (Wish, Outcome, Obstacle, Plan) in **LaunchPad** [[ref:oettingen-2014-woop]].",
                "**Execution (*The Focus Reset*):** Repairs your 5 Focus Factors (Biology, Psychology, Environment, Behavior, Social) via **Focus Radar** and protects bounded 90-minute Power Blocks so Parkinson's Law [[ref:parkinson-1955-law]], [[ref:bryan-1967-parkinson]] works *for* you instead of letting tasks sprawl all day.",
                "**Automation (*The Writing Habit*):** Eliminates daily decision fatigue using **B = MAP** (*Behavior = Motivation + Ability + Prompt*), **Identity Rewrite Studio**, **Golden Behaviors Matrix** (with 50-word floors), Habit Stacking, **Gains Journal** [[ref:amabile-2011-progress-principle]], and bad-habit protocols—supported by the cross-cutting **Resilience** tools (**MindFlip** and **Imposter Reset Protocol**)."
              ]
            },
            {
              heading: "Your Daily & 12-Week Operating Cadence: Walk · Work · Win",
              type: "protocol",
              paragraphs: [
                "You do not need 47 productivity hacks. Run the **Walk · Work · Win** minimum viable daily OS and let the nine interactive workspace tools hand off cleanly across your day, week, and 12-week sprint:"
              ],
              steps: [
                {
                  title: "1. WALK (Daily Morning Starter — Execution + Creativity)",
                  detail: "20–45 minutes outdoors without audio/phone (tiny floor: 10 minutes) to boost divergent thinking ~60% [[ref:oppezzo-2014-walking]] and restore directed attention [[ref:berman-2008-nature]]."
                },
                {
                  title: "2. WORK (Daily Protected Power Block — Direction + Execution + Automation)",
                  detail: "Stacked right after your morning anchor: phone in another room, a 2-to-5-minute **LaunchPad** daily WOOP check, one Q2 (Important, Not Urgent deep work) SMARTER milestone, and your active **Golden Behaviors Matrix** 50-word starter floor scaling into a bounded 90-minute (or 25-minute tiny) Power Block before opening email."
                },
                {
                  title: "3. WIN (Daily Evening Log — Automation + Resilience)",
                  detail: "Log 3 concrete wins in **Gains Journal** (tiny floor: 1 win), cast an evidence vote in **Identity Rewrite Studio**, and plan 3 tomorrow wins. Use **MindFlip** (5 min/week) or **Imposter Reset Protocol** whenever doubt strikes, then detach guilt-free."
                },
                {
                  title: "4. Weekly & Monthly Cadence (9-Tool Handoff)",
                  detail: "Every Sunday/Monday (15 min): pick 3 Tiny Wins in the **Weekly Focus Planner** (aiming for 4–5/5 weekdays). Every Friday (10 min): score your planner, review **Walk · Work · Win** (5/7 days beats burning out by Wednesday!), and celebrate wins. Every 4 weeks: re-run **Power Audit**, **Focus Radar**, and your **Golden Behaviors Matrix** alongside your **LaunchPad** monthly check-in."
                }
              ],
              callout: {
                label: "The Bottom Line",
                text: "Academic suffering is optional. Five out of seven days on Walk · Work · Win beats burning out by Wednesday. Run the OS, trust your N=1 self-experiment data, and watch a calm 90 minutes before lunch beat an entire old 10-hour anxious workday."
              }
            },
            {
              heading: "One Complete Week Running All Three Subsystems",
              type: "example",
              paragraphs: [
                "Hannah, an applied-economics postdoc, kicked off her 12-week cycle with a Sunday **Power Audit** (spotting 11 hours of Q3 meeting sprawl) and locked one **LaunchPad** SMARTER goal: submit her revision by Week 12. Monday through Friday she ran **Walk · Work · Win**: a 20-minute phoneless walk, a 2-minute WOOP check, and a 50-word starter floor stacked after coffee that carried into a 90-minute Power Block before email. When Reviewer 2 anxiety spiked Wednesday, five minutes in **Imposter Reset Protocol** got her back to the keyboard, and her 2-minute **Gains Journal** entry each evening built the receipts for Friday's **4 / 5** weekday review."
              ]
            }
          ],
          exercise: {
            title: "Power Trio Integration Blueprint (1 + 1 + 1 = 4)",
            prompt: "Lock in your complete daily Academic Operating System combining Direction, Execution, and Automation.",
            fields: [
              {
                id: "c3-m7-l2-f1",
                label: "Which 2 of the Top 10 Mistakes have burned you most in the past—and your exact guard against them?",
                placeholder: "e.g., Mistake #2 (starting too big) & #8 (hiding behind reading). Guard: 50-word floor before opening Zotero.",
                type: "textarea"
              },
              {
                id: "c3-m7-l2-f2",
                label: "My Integrated Daily WWW Loop (Walk + Stacked Work Power Block + Evening Wins)",
                placeholder: "WALK: 20-min outdoor loop at 7:45 AM. WORK: After coffee, phone in hallway, 50-word floor -> 60-min Power Block on Paper 1. WIN: 3 Gains logged at 5:15 PM.",
                type: "textarea"
              },
              {
                id: "c3-m7-l2-f3",
                label: "Power Trio Graduation Checklist",
                type: "checklist",
                items: [
                  "Direction locked: I have ONE 12-week SMARTER goal + weekly North Star",
                  "Execution locked: Phone leaves the desk & top Focus Radar leak addressed",
                  "Automation locked: Habit Stack + 50-word starter floor + Gains Journal active",
                  "I commit to 5/7 days of Walk · Work · Win for the next 14 days as an N=1 self-experiment"
                ]
              }
            ]
          },
          keyTakeaways: [
            "Most behavior-change failures trace directly to the Top 10 Mistakes—especially starting too big, chasing motivation, and quitting after one miss.",
            "Direction (The 12-Week Paper System), Execution (The Focus Reset), and Automation (The Writing Habit) multiply each other: 1 + 1 + 1 = 4.",
            "Walk · Work · Win gives you a zero-bloat daily operating loop you can run cleanly in ~2 hours before lunch."
          ],
          citationIds: [
            "ref:clear-2018-atomic-habits",
            "ref:oppezzo-2014-walking",
            "ref:berman-2008-nature",
            "ref:parkinson-1955-law",
            "ref:bryan-1967-parkinson",
            "ref:oettingen-2014-woop",
            "ref:amabile-2011-progress-principle"
          ]
        }
      ]
    }
  ]
});
