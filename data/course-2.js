window.PowerTrio = window.PowerTrio || {};
window.PowerTrio.DATA = window.PowerTrio.DATA || { meta: null, courses: [], references: [] };

window.PowerTrio.DATA.courses.push({
  id: "course-2",
  order: 2,
  pillar: "Execution",
  title: "The Focus Reset",
  subtitle: "Win back two to three hours of real deep work a day, without more willpower.",
  epigraph: "The most productive scholars aren't smarter than you. They just focus better. That's literally the only difference.",
  durationLabel: "~75 min · 7 lessons",
  overview: [
    "Knowing *what* to work on (Direction) solves only half the problem. Plenty of academics know their paper deadline, open their laptop at 8:30 AM with fresh coffee, and still watch four hours evaporate into inbox triage, Slack threads, Zotero tidying, and twenty fragmented minutes of staring at an Introduction.",
    "You aren't lazy, and you don't need another productivity app or a 10-hour grind day. Academic Suffering Culture tells you that exhaustion proves seriousness. The research says the opposite: deep scholarship depends on protecting one 90-minute **Power Block** of distraction-free cognition [[ref:newport-2016-deep-work]]—and eliminating the **attention residue** [[ref:leroy-2009-attention-residue]], **~23-minute interruption recovery cost** [[ref:mark-2005-interruption-cost]], and **speed-vs-stress switching penalties** [[ref:mark-2008-interrupted-work]] that quietly shred your working memory.",
    "**The Focus Reset** rebuilds your Execution subsystem from the ground up across the **Five Factors of Focus**: **Biology** (sleep, energy rhythms, Non-Sleep Deep Rest [NSDR], light, caffeine + L-theanine) [[ref:lim-2010-sleep-deprivation]], **Psychology** (pen-and-paper journaling, 20–45 minute phoneless walks, task chunking, unsticking), **Environment** (the ~70 dB [decibels] Coffee Shop Effect, sound, lighting, clutter, nature), **Behavior** (BJ Fogg's **B = MAP** [Behavior = Motivation + Ability + Prompt] formula, phone exile, self-interruption capture, trigger prompts) [[ref:fogg-2009-fbm]], and **Social** (protecting Power Blocks, saying no without guilt, managing upward, beating workplace FoMO [Fear of Missing Out]). Paired with **Focus Radar**, you turn vague frustration into measurable weekly N=1 (single-person) experiments."
  ].join("\n\n"),
  keyOutcomes: [
    "Diagnose exactly where your concentration breaks down across the 5 Factors of Focus using Focus Radar (0–30 / 0–100% Academic Focus Score).",
    "Protect a daily 90-minute Power Block (or 25-minute minimum floor) before email and Slack hijack your peak cognitive window.",
    "Align sleep, circadian peaks, morning light, afternoon NSDR (Non-Sleep Deep Rest) resets, and optional caffeine + L-theanine with your hardest analytical and writing work.",
    "Clear mental static in 5–20 minutes using pen-and-paper brain dumps, 20–45 minute phoneless nature walks (10-min bad-day floor), micro-chunking, and stuck-state reframes.",
    "Engineer your desk, soundscape (~70 dB [decibels] Coffee Shop Effect), smartphone placement, and upward supervisor boundaries so deep focus becomes the easy default."
  ],
  toolIds: ["focus-radar", "www-tracker"],
  modules: [
    {
      id: "c2-m1",
      number: "Module 1",
      title: "Focus in the attention era",
      summary: "Why concentration got so hard, what context switching actually costs your brain, and the five factors that quietly decide how well you focus every day.",
      lessons: [
        {
          id: "c2-m1-l1",
          number: "2.1",
          title: "Why Concentration Broke & The Five Factors of Focus",
          duration: "10 min",
          hook: "You open your laptop at 8:15 AM determined to finish the Results section. Just before typing, you check one email from a co-author. That email needs a quick figure from R, which reminds you to answer two Slack messages, which turns into a 40-minute department calendar thread. By noon you've stared at your manuscript for 18 minutes and written four words. Sound familiar? You aren't broken—your focus infrastructure is.",
          sections: [
            {
              heading: "The Myth of the 10-Hour Academic Workday",
              type: "reality",
              paragraphs: [
                "Academic Suffering Culture teaches a toxic equation: *pain + hours = scholarship*. I bought into that same grind for years—stacking anxiety alongside papers, sitting at my screen until evening, and wondering why a single paragraph felt so heavy. If you skip lunch and feel wrung out by 7 PM, you tell yourself you worked hard—even if your manuscript moved forward by half a paragraph.",
                "Here is the uncomfortable truth: most academics don't have a time shortage. They have an **attention-fragmentation problem**. Real academic output—synthesizing 30 conflicting papers, designing a clean study, debugging a stubborn model, or writing prose clear enough to survive Reviewer 2—requires sustained **Deep Work** [[ref:newport-2016-deep-work]].",
                "When you try to do deep cognitive work inside a fractured 15-minute-check-in workday, you burn twice the energy for a fraction of the output. Two or three genuinely protected hours of focus per day will outperform ten fragmented hours every single week."
              ],
              callout: {
                label: "Core Reframe",
                text: "Hours at your desk are not results. Ninety uninterrupted minutes on your highest-leverage research task beats an eight-hour patchwork of half-attention."
              }
            },
            {
              heading: "Attention Residue & The Cognitive Switching Penalty",
              type: "science",
              paragraphs: [
                "Why does \"just checking Slack for 30 seconds\" ruin the next half hour of writing? Because human attention does not snap cleanly from Task A to Task B like a browser tab.",
                "In landmark experimental research, **Sophie Leroy** demonstrated the phenomenon of **attention residue** [[ref:leroy-2009-attention-residue]]: when you switch away from Task A before finishing it, a meaningful slice of your cognitive processing stays stuck ruminating on Task A. Worse, that residue directly degrades your accuracy, speed, and analytical depth on Task B. Combined with the **Zeigarnik effect**—our brain's tendency to keep uncompleted loops active in working memory [[ref:zeigarnik-1927-effect]]—every half-answered message leaves an invisible tax running in the background.",
                "Observational and experimental studies by **Gloria Mark** and colleagues reveal the twin price of interruptions. First, in workplace field observations (**Mark, Gonzalez, & Harris, 2005**), it took roughly **23 minutes** (23 min 15 sec on average) to regain deep immersion after switching away [[ref:mark-2005-interruption-cost]]—meaning three \"quick checks\" an hour leave you at zero minutes of true depth. Second, in controlled lab experiments (**Mark, Gudith, & Klocke, 2008**), interrupted workers tried to compensate by working *faster*, maintaining surface output only at the cost of significantly higher **stress, frustration, time pressure, and mental effort** [[ref:mark-2008-interrupted-work]]. Meanwhile, **Csikszentmihalyi's Flow research** [[ref:csikszentmihalyi-1990-flow]] shows that effortless absorption only appears once you cross the initial friction wall into uninterrupted engagement."
              ],
              bullets: [
                "**Attention residue (Leroy, 2009):** Unfinished switches leave part of your brain behind, shrinking working memory for writing and analysis [[ref:leroy-2009-attention-residue]].",
                "**Resumption cost (Mark, Gonzalez, & Harris, 2005):** Field observations show it takes roughly **23 minutes** (often 10–25 minutes) to re-enter deep concentration after a task switch [[ref:mark-2005-interruption-cost]].",
                "**Stress & compensation penalty (Mark, Gudith, & Klocke, 2008):** Controlled experiments show interruptions force faster, higher-stress compensation and elevated frustration [[ref:mark-2008-interrupted-work]].",
                "**Parkinson's containment (Bryan & Locke, 1967):** Unbounded \"work on paper all afternoon\" invites drift; tight 90-minute containers sharpen internal performance goals without lowering quality [[ref:parkinson-1955-law]] [[ref:bryan-1967-parkinson]]."
              ]
            },
            {
              heading: "The Five Factors of Focus & Your Power Block Baseline",
              type: "protocol",
              paragraphs: [
                "Most focus advice fails because it treats focus as a single dial (\"just put on a Pomodoro timer!\"). In reality, your ability to sit down and produce deep academic work is governed by **five interacting factors**. If four are strong and one is broken, that single leak drains the whole system:"
              ],
              bullets: [
                "**1. Biology:** Sleep quality, daytime energy rhythms, hydration, light, and physiological state.",
                "**2. Psychology:** Mental static, emotional avoidance, journaling clarity, walking resets, and task chunking.",
                "**3. Environment:** Desk clutter, sightlines, ambient sound (~70 dB, or decibels), lighting, and daily nature exposure.",
                "**4. Behavior:** Reliable start triggers, micro-deliverables, self-interruption capture, and phone exile.",
                "**5. Social:** Calendar boundaries, saying no without guilt, supervisor alignment, and silencing workplace FoMO (Fear of Missing Out)."
              ],
              steps: [
                {
                  title: "Run your 3-minute Focus Radar baseline",
                  detail: "Open the Focus Radar tool and rate all 15 questions (1–10) honestly for the past 7 days. Note your overall Academic Focus Score (0–30 / 0–100%) and identify your single lowest factor—your Biggest Focus Leak."
                },
                {
                  title: "Install one daily 90-minute Power Block",
                  detail: "Pick tomorrow's #1 Quadrant-2 (Important, Not Urgent) research deliverable before closing your laptop today. Protect 90 minutes before checking email or Slack (tiny bad-day floor: 25 minutes on the one thing) [[ref:bryan-1967-parkinson]]."
                },
                {
                  title: "Close every block with a Ready-to-Resume note",
                  detail: "Leroy & Glomb (2018) showed that spending 60 seconds writing where you stopped and your exact next micro-step cuts attention residue when you switch or pause [[ref:leroy-2018-ready-to-resume]]."
                }
              ]
            },
            {
              heading: "In Practice: From 55 Fragmented Hours to 6 Focused Hours a Week",
              type: "example",
              paragraphs: [
                "**Dr. Clara (a 2nd-year postdoc in computational biology)** logged 55 hours a week and felt perpetually behind on two manuscripts. Her Focus Radar baseline scored **13/30 (43%)**: Biology (3.2/6), Psychology (2.8/6), Environment (3.2/6), Behavior (1.8/6), Social (2.0/6).",
                "Instead of trying to fix her entire life on Monday, she attacked Behavior and Social first: she protected **08:30–10:00** four mornings a week as a single Power Block before opening Slack, left her phone in her coat pocket across the lab, and ended each block by writing a two-line **Ready-to-Resume** note in her lab notebook. Within two weeks, those 6 weekly Power Block hours produced 2,400 words of clean Results prose and two finished figures—more real progress than her previous 55-hour firefighting weeks."
              ]
            },
            {
              heading: "Three Pitfalls That Break Focus Resets in Week 1",
              type: "pitfalls",
              paragraphs: [
                "Watch out for these classic academic traps before you start Module 2:"
              ],
              bullets: [
                "**Overhauling all 5 factors simultaneously:** You are running N=1 (single-person) experiments, not entering a monastery. Fix your lowest Focus Radar factor first; small wins compound.",
                "**Confusing \"deep work\" with 4-hour marathons:** Beyond 90 minutes without a break, cognitive quality drops sharply. One crisp 90-minute Power Block plus a second optional afternoon block beats heroic burnout.",
                "**Moralizing distraction:** Calling yourself \"undisciplined\" changes nothing. Diagnose which of the five factors failed at the moment focus broke."
              ]
            }
          ],
          exercise: {
            title: "Your Focus Baseline & Power Block Target",
            prompt: "Run a quick baseline on yesterday's workday and lock in tomorrow's single protected Power Block.",
            fields: [
              {
                id: "c2m1_leak",
                label: "Your Focus Radar Score & Weakest Factor (run Focus Radar first if you haven't)",
                placeholder: "e.g., 14/30 (47%) — Weakest: Behavior (1.9/6) & Social (2.2/6)",
                type: "text"
              },
              {
                id: "c2m1_switches",
                label: "Audit yesterday's context switches (what pulled you out of deep work?)",
                placeholder: "List the top 3 interruptions (e.g., 9:05 AM Slack ping, checking email between paragraphs, phone on desk)...",
                type: "textarea"
              },
              {
                id: "c2m1_block",
                label: "Tomorrow's 90-Minute Power Block (time + exact deliverable + Ready-to-Resume plan)",
                placeholder: "e.g., 08:30–10:00 — Draft 400 words of Methods 3.2; at 09:58 write exact next sentence before opening email.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Concentration didn't fail because you lack intelligence or grit—attention residue and ~23-minute interruption recovery costs make fragmented workdays mathematically broken.",
            "Focus rests on five interlocking factors: Biology, Psychology, Environment, Behavior, and Social.",
            "Protecting one 90-minute Power Block before the inbox opens—and ending with a 60-second Ready-to-Resume note—reclaims more deep scholarship than adding extra evening hours.",
            "Use Focus Radar to find your single biggest focus leak first instead of trying to fix everything at once."
          ],
          citationIds: [
            "ref:newport-2016-deep-work",
            "ref:leroy-2009-attention-residue",
            "ref:leroy-2018-ready-to-resume",
            "ref:mark-2005-interruption-cost",
            "ref:mark-2008-interrupted-work",
            "ref:zeigarnik-1927-effect",
            "ref:csikszentmihalyi-1990-flow",
            "ref:parkinson-1955-law",
            "ref:bryan-1967-parkinson"
          ]
        }
      ]
    },
    {
      id: "c2-m2",
      number: "Module 2",
      title: "Biological focus",
      summary: "Sleep, hydration, light, circadian energy alignment, NSDR (Non-Sleep Deep Rest) resets, and short pre-work rituals that switch your brain into a focused state before you start.",
      lessons: [
        {
          id: "c2-m2-l1",
          number: "2.2",
          title: "Biology First: Sleep, Energy Rhythms, Deep Rest (NSDR) & Caffeine Priming",
          duration: "12 min",
          hook: "Low energy is a master of disguise. It doesn't announce itself as \"mild adenosine accumulation and circadian misalignment.\" It whispers: \"You're lazy. Everyone else in the lab writes faster than you. Maybe you aren't cut out for this.\" Before you diagnose a character flaw, check the hardware.",
          sections: [
            {
              heading: "The Academic Sleep Brag and the 9 AM Email Trap",
              type: "reality",
              paragraphs: [
                "Academia still wears exhaustion like a varsity jacket. Graduate students brag about 5-hour nights before a conference deadline, survive on afternoon espresso, and wonder why a two-page literature synthesis takes six agonizing hours.",
                "Even when scholars do sleep decently, they commit a quieter biological crime: **they spend their sharpest two cognitive hours of the morning answering routine emails, formatting citations, or attending status meetings**—and then try to write original theory at 3:30 PM when their prefrontal battery is at 12%."
              ]
            },
            {
              heading: "What Sleep Loss, NSDR, and Caffeine + L-Theanine Actually Do to Attention",
              type: "science",
              paragraphs: [
                "**Short-term total sleep deprivation (24–48 hours) destroys attention first—and hides the damage from you.** In a landmark meta-analysis across **70 articles and 147 cognitive tests**, **Julian Lim and David Dinges (2010)** [[ref:lim-2010-sleep-deprivation]] measured the effect of **24–48 hours of total sleep deprivation** across six cognitive domains. The single largest impairment hit **simple sustained attention and vigilance lapses** (a large negative effect, **Hedges' *g* = -0.776**), alongside complex attention—far worse than basic reasoning accuracy (a very small effect, *g* = -0.125). That is why exhausted researchers feel \"fine enough to work\" in conversation yet re-read the same paragraph four times without absorbing it.",
                "**Afternoon alertness can be restored without wrecking tonight's sleep.** Using brain imaging (PET scans), **Kjær et al. (2002)** [[ref:kjaer-2002-yoga-nidra]] found that **Yoga Nidra**—practiced today as **Non-Sleep Deep Rest (NSDR)**—boosted **deep-brain dopamine tone by roughly 65%** alongside calm waking brainwaves (theta activity). A 10-to-20-minute guided NSDR rest after lunch restores cognitive readiness and motivation without late-day caffeine.",
                "**Targeted chemical pairing beats brute-force espresso.** In a randomized, placebo-controlled crossover trial, **Owen et al. (2008)** [[ref:owen-2008-caffeine-theanine]] compared **50 mg caffeine** alone against **50 mg caffeine + 100 mg L-theanine** (an amino acid naturally abundant in green tea and matcha). The combination improved *both* speed and accuracy on attention-switching at 60 minutes and significantly **reduced susceptibility to distracting information** at 60 and 90 minutes, outperforming caffeine alone with fewer jitters."
              ],
              callout: {
                label: "N=1 Physiology Note",
                text: "Nothing beats 7–8 hours of consistent sleep, water, daylight, and energy-aligned scheduling. Treat caffeine + L-theanine as an optional lever—not a substitute for sleep—and skip anything that conflicts with your health."
              }
            },
            {
              heading: "The Biological Focus Protocol: Morning to Afternoon Reset",
              type: "protocol",
              paragraphs: [
                "Listen: I'm not handing you an influencer's 90-minute ice-bath routine. Try having kids or hitting a major conference or journal deadline with that nonsense. Install these five lightweight biological defaults instead:"
              ],
              steps: [
                {
                  title: "Protect your sleep anchor and track 7 days honestly",
                  detail: "Set a realistic lights-out window that gives you 7–8 hours in bed, and keep wake-up time within a 45-minute band. Track sleep quality 1–10 for one week alongside your focus ratings—seeing the correlation cures late-night \"just one more edit\" illusions [[ref:lim-2010-sleep-deprivation]]."
                },
                {
                  title: "Run the 3-minute Morning Wakefulness Sequence",
                  detail: "Drink 500 ml of water before coffee, get outdoor daylight onto your eyes during your morning walk [[ref:berman-2008-nature]], and right before sitting down try a 10–15 second upward ceiling gaze (which recruits brainstem alertness signals) or a 30-second single-dot visual focus primer on your screen/wall to narrow visual attention before typing."
                },
                {
                  title: "Put your hardest cognitive work in your peak energy window",
                  detail: "Most scholars peak 1–4 hours after waking (night owls may peak later—test your own N=1 [single-person] curve). Schedule your Quadrant-2 (Important, Not Urgent) writing, proofs, or analysis Power Block in that peak window, and shove meetings, email, and admin forms into your afternoon trough [[ref:covey-1989-7habits]]."
                },
                {
                  title: "Use caffeine + L-theanine early, never late",
                  detail: "If you use caffeine, pair a moderate dose with roughly a 1:2 ratio of L-theanine (e.g., green tea/matcha or 50–100 mg caffeine + 100–200 mg L-theanine) ahead of a deep block [[ref:owen-2008-caffeine-theanine]]. Enforce a strict caffeine curfew 8–10 hours before bedtime so tonight's deep sleep stays intact."
                },
                {
                  title: "Replace the 2 PM espresso with 10–20 minutes of NSDR",
                  detail: "When post-lunch fog hits, lie down or recline with eyes closed for a 10–20 minute guided NSDR / Yoga Nidra audio instead of doomscrolling or reaching for a late coffee [[ref:kjaer-2002-yoga-nidra]]. You emerge with replenished dopamine tone and clear working memory for an afternoon block."
                }
              ]
            },
            {
              heading: "In Practice: Flipping the Chronotype Tax",
              type: "example",
              paragraphs: [
                "**Mateo (a 3rd-year PhD candidate in robotics)** thought he was \"burnt out beyond repair.\" His typical day: arrive at 9:00 AM groggy after sleeping 6 hours, \"warm up\" with email and GitHub issues until 11:30 AM, crash after lunch, drink a double espresso at 4:00 PM to force paper writing until 7:30 PM, and lie awake until 1:00 AM.",
                "His Focus Radar Biology score was **2.2/6**. Over 14 days he changed two structural defaults: (1) moved his 90-minute paper-writing Power Block to **08:30–10:00** right after a glass of water and a 15-minute walk, deferring all email and lab Slack to 10:15 and 14:30; (2) cut caffeine after 13:00 and inserted a 12-minute NSDR track at 13:30. Within two weeks his average sleep climbed by 55 minutes, his morning writing felt effortless, and his Biology score jumped to **5.1/6**."
              ]
            },
            {
              heading: "Three Biological Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Even well-meaning researchers leak huge biological focus through these habits:"
              ],
              bullets: [
                "**\"Warming up\" with email or admin:** Spending your crispest morning neurotransmitters on Q3 (Urgent, Not Important) busywork leaves scraps for your thesis.",
                "**Masking sleep debt with 4 PM caffeine:** Borrowing alertness from tonight's slow-wave sleep guarantees tomorrow's attentional lapses.",
                "**All-or-nothing wellness perfectionism:** If a grant deadline steals one night of sleep, don't spiral. Drink water, walk outside for 10 minutes, do a 25-minute tiny block, and run 15 minutes of NSDR after lunch."
              ]
            }
          ],
          exercise: {
            title: "Design Your Biological Focus Defaults",
            prompt: "Map your actual daily energy peak and pick one biological lever to test for 7 days.",
            fields: [
              {
                id: "c2m2_peak",
                label: "When is your genuine 2–3 hour peak cognitive window, and what are you currently putting there?",
                placeholder: "e.g., Peak: 08:30–11:00. Currently wasting 08:30–09:45 on email and Slack.",
                type: "text"
              },
              {
                id: "c2m2_checklist",
                label: "Select the biological protocols you will install this week",
                type: "checklist",
                items: [
                  "Protect 7–8h sleep anchor + rate morning alertness (1–10) for 7 days",
                  "500 ml water + morning outdoor daylight before opening inbox",
                  "Move hardest Power Block into peak energy window (meetings to afternoon)",
                  "Run a 10–20 min afternoon NSDR / Yoga Nidra reset instead of late caffeine",
                  "Test 30-second single-dot visual focus primer right before starting"
                ]
              },
              {
                id: "c2m2_exp",
                label: "Your 7-Day N=1 (Single-Person) Biology Experiment (one change + how you'll measure it)",
                placeholder: "e.g., Cut caffeine after 13:00 + 12-min NSDR at 13:30 for 7 days; track morning focus score (1–10) and sleep latency.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Short-term total sleep deprivation (24–48 hours) hits sustained attention hardest (a large impairment, Hedges' g = -0.776 in Lim & Dinges's 70-article meta-analysis) while tricking you into thinking your reasoning is still fine.",
            "Match task difficulty to circadian energy: put writing, modeling, and synthesis in your morning peak and banish routine admin to the afternoon.",
            "A 10–20 minute afternoon NSDR (Yoga Nidra) session restores dopamine tone and alertness without sabotaging night sleep.",
            "Moderate caffeine paired 1:2 with L-theanine improves attention-switching and distractor filtering better than caffeine alone."
          ],
          citationIds: [
            "ref:lim-2010-sleep-deprivation",
            "ref:kjaer-2002-yoga-nidra",
            "ref:owen-2008-caffeine-theanine",
            "ref:berman-2008-nature",
            "ref:covey-1989-7habits"
          ]
        }
      ]
    },
    {
      id: "c2-m3",
      number: "Module 3",
      title: "Psychological focus",
      summary: "Pen-and-paper expressive journaling, 20–45 minute phoneless walks, task chunking, visualization, and reframing stuck states so starting becomes almost effortless.",
      lessons: [
        {
          id: "c2-m3-l1",
          number: "2.3",
          title: "Quiet the Mental Noise: Pen-and-Paper Journaling, Phoneless Walks & Unsticking",
          duration: "12 min",
          hook: "Your biology is dialed in, your phone is in the other room, and your document is open. Yet the second you look at the cursor, a fog of dread rolls in: \"Reviewer 2 hated the framing... I don't even know where this Discussion goes... Everyone else publishes twice as fast.\" You can't focus through internal static. Today we clear the static.",
          sections: [
            {
              heading: "Why Procrastination Is Emotion Regulation, Not Laziness",
              type: "reality",
              paragraphs: [
                "Academics assume they avoid writing because they lack time-management discipline. So they download a stricter calendar app—and avoid the draft anyway.",
                "In reality, **Fuschia Sirois and Timothy Pychyl (2013)** [[ref:sirois-2013-procrastination]] showed that procrastination is primarily an **emotion-regulation failure**: when a task triggers anxiety, boredom, uncertainty, or self-doubt, your brain prioritizes *short-term mood repair* (checking news, reorganizing Zotero, cleaning the kitchen) over long-term goals. **Piers Steel's (2007)** meta-analysis [[ref:steel-2007-procrastination]] confirms that high **task aversiveness**, **impulsiveness/distractibility**, and **low expectancy/self-efficacy** are the strongest empirical drivers of avoidance.",
                "If you don't disarm the emotional noise before sitting down, your cursor becomes a threat cue."
              ]
            },
            {
              heading: "The Science of Expressive Writing, Phoneless Walks & Chunking",
              type: "science",
              paragraphs: [
                "**1. Pen-and-paper expressive journaling clears working memory.** Building on **Pennebaker & Beall's (1986)** disclosure paradigm [[ref:pennebaker-1986-disclosure]], **Joanne Frattaroli's (2006)** meta-analysis of **146 randomized studies** [[ref:frattaroli-2006-disclosure]] established that structured expressive writing measurably reduces psychological distress and cognitive intrusion, especially when targeting unresolved stressors. Putting messy thoughts onto physical paper slows your racing mind down to handwriting speed—and serves as healthy rebellion against living every thought through screens and LLMs (large language models).",
                "**2. A 20–45 minute phoneless walk unlocks divergent ideation and restores attention.** Half my own paper outlines get untangled somewhere around kilometer two. In four Stanford experiments, **Marily Oppezzo and Daniel Schwartz (2014)** [[ref:oppezzo-2014-walking]] proved that walking boosted creative, divergent thinking for **81% of participants** by an average of **~60%** compared to sitting—and critically, that boost showed a **residual carryover effect** after participants sat back down at their desks. Paired with **Berman, Jonides, & Kaplan (2008)** [[ref:berman-2008-nature]], walking outdoors in green/natural space provides \"soft fascination\" that restores depleted *directed attention* and working-memory capacity.",
                "**3. Micro-chunking and mental contrasting convert dread into activation.** Under **Bandura's Self-Efficacy Theory (1997)** [[ref:bandura-1997-self-efficacy]] and **Locke & Latham's Goal-Setting Theory (2002)** [[ref:locke-2002-goal-setting]], vague monumental goals (\"finish Discussion\") crush expectancy, whereas concrete proximal sub-goals build immediate mastery. Pairing a 60-second **completion visualization** with realistic obstacle awareness—**Oettingen's mental contrasting** [[ref:oettingen-2001-frt]]—elevates physiological energization rather than inducing passive daydreaming."
              ]
            },
            {
              heading: "The Four-Part Psychological Focus Toolkit",
              type: "protocol",
              paragraphs: [
                "Use these four zero-cost tools whenever mental static or stuckness hits:"
              ],
              steps: [
                {
                  title: "Run a 5-minute pen-and-paper Brain Dump before starting",
                  detail: "Open a physical notebook and answer three prompts by hand: (1) *What noise/worry is bouncing in my head right now?* (externalize it); (2) *What single problem am I solving in this session?* (frame the puzzle before typing); (3) *Why does finishing this piece matter?* [[ref:frattaroli-2006-disclosure]]."
                },
                {
                  title: "Take a 20–45 minute phoneless walk (Move 1 of Walk. Work. Win.)",
                  detail: "Leave the earbuds out on hard days—just you, outdoor air/trees, and one research question (e.g., *\"What are the three takeaways of Section 4?\"*; bad-day floor: 10 minutes outside). Sit straight down into your Power Block while the Oppezzo carryover boost is still hot [[ref:oppezzo-2014-walking]] [[ref:berman-2008-nature]]."
                },
                {
                  title: "Slice monsters into 25–50 minute chunks + 60-second completion visualization",
                  detail: "Never sit down to \"work on thesis.\" Write down a laughably doable chunk (*\"Draft 3 limitation bullets in 30 minutes\"*). Close your eyes for 60 seconds and vividly picture finishing that exact chunk, plus what you'll do if hesitation hits [[ref:oettingen-2001-frt]]."
                },
                {
                  title: "Defuse stuck states with diagnostic reframing + unoccupied rest",
                  detail: "When imposter static hits (\"I'm a fraud\") [[ref:clance-1978-impostor]], use a dialectical **Both/And** reframe [[ref:linehan-1993-dbt]] (*\"I feel stuck on this proof right now AND I have solved hard technical problems before—I just haven't found what works for this step yet\"*). On breaks, take 5 minutes of **unoccupied rest** (look out a window, stretch) instead of flooding your brain with feeds."
                }
              ]
            },
            {
              heading: "In Practice: Unsticking Three Weeks of Zotero Procrastination",
              type: "example",
              paragraphs: [
                "**Priya (a 4th-year PhD candidate in public health)** stalled for three weeks on her qualitative findings chapter. Every morning she opened her word processor, felt immediate dread about synthesizing 42 interview transcripts, and escaped into \"productive procrastination\"—color-coding PDFs for two hours.",
                "She ran the psychological reset on Tuesday morning: (1) took an 20-minute phoneless walk through a campus park holding one question (*\"What are the three strongest surprises in my interview data?\"*); (2) sat at a café table with a notebook for 5 minutes and wrote out both her fear of sounding simplistic and three concrete sub-claims; (3) set a 30-minute timer to draft **only Sub-Claim #1** without editing. By Friday she had 1,900 words of usable raw text and zero wasted Zotero hours."
              ]
            },
            {
              heading: "Three Psychological Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Keep these failure modes off your desk:"
              ],
              bullets: [
                "**Turning your walk into a podcast lecture:** Listening to 2x-speed audio keeps your brain in consumption mode instead of restorative divergent processing.",
                "**Calling a 4-hour milestone a \"chunk\":** If a task still makes your stomach tighten, you haven't sliced it small enough. Cut it until it fits inside 25–50 minutes.",
                "**Scrolling during breaks:** Checking news or social media for \"5 minutes to relax\" injects fresh emotional noise and attention residue right back into your working memory."
              ]
            }
          ],
          exercise: {
            title: "Run Your Psychological Unsticking Reset",
            prompt: "Pick the research task you have been avoiding most this week and dismantle the static around it.",
            fields: [
              {
                id: "c2m3_stuck",
                label: "The avoided task & the internal static around it (write the exact anxious thought)",
                placeholder: "e.g., Methods revision — 'My statistical justification feels thin and reviewers will tear it apart.'",
                type: "text"
              },
              {
                id: "c2m3_chunks",
                label: "Break it into 3 laughably doable 25–50 minute chunks + 1 walking question",
                placeholder: "Walk question: ...\nChunk 1 (30m): ...\nChunk 2 (30m): ...\nChunk 3 (30m): ...",
                type: "textarea"
              },
              {
                id: "c2m3_reframe",
                label: "Your Both/And reframe for when resistance shows up",
                placeholder: "e.g., I feel unsure about this analysis AND I have survived tough revisions before—next step is 25 minutes on Chunk 1.",
                type: "text"
              }
            ]
          },
          keyTakeaways: [
            "Procrastination is mood repair, not a character defect: lower task aversiveness and clear emotional static before forcing output.",
            "Five minutes of pen-and-paper expressive dumping externalizes worry and frees working memory (Frattaroli, 2006).",
            "A 20–45 minute phoneless walk in nature (10-min bad-day floor) lifts creative ideation by ~60% (Oppezzo & Schwartz, 2014) and restores directed attention (Berman et al., 2008).",
            "Slice scary deliverables into 25–50 minute micro-chunks and pair them with 60-second completion visualization and Both/And reframes."
          ],
          citationIds: [
            "ref:sirois-2013-procrastination",
            "ref:steel-2007-procrastination",
            "ref:pennebaker-1986-disclosure",
            "ref:frattaroli-2006-disclosure",
            "ref:oppezzo-2014-walking",
            "ref:berman-2008-nature",
            "ref:bandura-1997-self-efficacy",
            "ref:locke-2002-goal-setting",
            "ref:oettingen-2001-frt",
            "ref:clance-1978-impostor",
            "ref:linehan-1993-dbt"
          ]
        }
      ]
    },
    {
      id: "c2-m4",
      number: "Module 4",
      title: "Environmental focus",
      summary: "The Coffee Shop Effect, functional soundscapes, lighting, clutter removal, and nature exposure—tuning the room you already work in so focus becomes the default.",
      lessons: [
        {
          id: "c2-m4-l1",
          number: "2.4",
          title: "Design the Room for Deep Work: The Coffee Shop Effect, Sound, Lighting & Nature",
          duration: "10 min",
          hook: "Look around the desk where you tried to write yesterday. Three coffee mugs, a tangle of cables, stacks of printed papers from a side project, harsh fluorescent glare, and an open corridor behind your monitor. You think you're ignoring all of it. You aren't. Your visual cortex and auditory system are quietly burning executive fuel every minute you sit there.",
          sections: [
            {
              heading: "Environment Is Silent Willpower Replacement",
              type: "reality",
              paragraphs: [
                "Academics love pretending they are pure brains in vats—that genius happens anywhere with a laptop. In reality, your environment is costing many researchers two to three hours of deep work every day.",
                "When your physical desk screams \"unfinished admin, random snacks, and corridor chatter,\" your prefrontal cortex has to spend finite inhibitory energy just keeping you anchored to the document [[ref:clear-2018-atomic-habits]]. You don't need an expensive home office makeover. You need intentional sensory defaults in the room you already have."
              ]
            },
            {
              heading: "The Coffee Shop Effect (~70 dB), Soundscapes & Attention Restoration",
              type: "science",
              paragraphs: [
                "**Why cafés beat sterile offices for creative framing.** In a famous series of experiments published in the *Journal of Consumer Research*, **Ravi Mehta, Rui Zhu, and Amar Cheema (2012)** [[ref:mehta-2012-coffee-shop]] discovered an inverted-U relationship between ambient noise and creative cognition. **Moderate ambient noise (~70 decibels—the gentle buzz of a busy coffee shop)** created just enough background friction to nudge your brain into **big-picture, creative thinking**, significantly improving creative performance over both quiet rooms (~50 dB, or decibels) and loud noise (~85 dB).",
                "**Notice the nuance for academic work:** that ~70 dB Coffee Shop Effect helps when you are brainstorming, outlining a paper's argument, or drafting fresh prose. When you shift into hyper-detailed statistical debugging, algebraic proofs, or copy-editing, lower or uniform sound (silence, noise-canceling headphones, or steady brown noise) prevents processing overload.",
                "**Nature views restore executive control.** Returning to **Berman, Jonides, & Kaplan (2008)** [[ref:berman-2008-nature]], even brief visual exposure to natural scenes selectively improved executive attention on the Attention Network Task compared to urban scenes—making a window view of trees or a daily outdoor step a legitimate cognitive performance tool, not a luxury."
              ],
              callout: {
                label: "Match Sound to Task",
                text: "Generative framing & creative drafting → ~70 dB café ambience or gentle lo-fi/brown noise. Precision coding, proofs, & line-editing → quiet or uniform brown noise through noise-canceling headphones."
              }
            },
            {
              heading: "Four Environmental Upgrades You Can Finish in 15 Minutes",
              type: "protocol",
              paragraphs: [
                "Tune your physical workspace across the three Focus Radar Environment dimensions (clutter, ambient setup, and nature access) without buying expensive gadgets:"
              ],
              steps: [
                {
                  title: "Run the 2-minute Clean-Desk & Sightline Reset",
                  detail: "Sweep everything off your active desk zone except your laptop/monitor, physical notebook, pen, and water. Whenever possible, angle your screen to face a blank wall or a long-view/nature window—never a busy doorway or shared lab walkway where peripheral motion triggers involuntary orienting."
                },
                {
                  title: "Engineer intentional sound, lighting, and temperature",
                  detail: "Pick one dedicated functional audio track for Power Blocks (brown noise, ~70 dB café background track, or instrumental lo-fi with zero lyrics) [[ref:mehta-2012-coffee-shop]]. Maximize natural morning light or use a directional warm/neutral desk lamp instead of flickering overheads, and keep the workspace slightly cool rather than drowsy-warm."
                },
                {
                  title: "Build a \"Focus Mode\" spatial cue",
                  detail: "If you work in a shared lab or tiny apartment, create a distinct physical signal for Power Blocks—over-ear headphones on, desk lamp switched on, or moving to a specific library/café table reserved *only* for deep research [[ref:newport-2016-deep-work]] [[ref:clear-2018-atomic-habits]]."
                },
                {
                  title: "Schedule a daily outdoor nature anchor",
                  detail: "Step outside every workday (your morning walk or a 10-minute post-lunch stroll around trees) to restore directed attention [[ref:berman-2008-nature]] and protect evening psychological detachment by keeping work gear off your bed and sofa [[ref:sonnentag-2007-detachment]]."
                }
              ]
            },
            {
              heading: "In Practice: Zero-Dollar Lab Desk Overhaul",
              type: "example",
              paragraphs: [
                "**Lucas (a 1st-year assistant professor in environmental engineering)** shared a high-traffic corridor office where students constantly walked past his open door. His Environment score on Focus Radar sat at **1.9/6**.",
                "Without spending a euro on furniture, he rotated his desk 90 degrees so his back faced the corridor and his sightline opened onto campus pines, cleared four months of graded exams into a single closed drawer, wore over-ear headphones playing 68 dB café/rain audio during his 08:30–10:00 Power Block, and relocated to an actual campus coffee shop every Wednesday morning to outline his flagship grant. Within two weeks his Environment score hit **5.0/6** and he drafted two complete grant aims."
              ]
            },
            {
              heading: "Three Environmental Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Don't let environment optimization turn into another avoidance tactic:"
              ],
              bullets: [
                "**Procrasti-shopping for desk gear:** Reading 14 reviews of ergonomic chairs or mechanical keyboards is Q4 (Not Urgent, Not Important) distraction wearing a productivity disguise.",
                "**Taking delicate quantitative work into an 85 dB espresso-grinder café:** Above ~75–80 dB, Mehta et al. (2012) show noise flips from stimulating to destructive [[ref:mehta-2012-coffee-shop]]. Know when to move or wear noise-canceling headphones.",
                "**Working from bed or your evening couch:** Contaminating rest spaces with unfinished manuscripts destroys both morning focus cues and evening psychological detachment [[ref:sonnentag-2007-detachment]]."
              ]
            }
          ],
          exercise: {
            title: "15-Minute Workspace & Sensory Calibration",
            prompt: "Audit the exact room you are sitting in right now and lock in physical defaults for tomorrow's Power Block.",
            fields: [
              {
                id: "c2m4_checks",
                label: "Immediate Environment Checklist",
                type: "checklist",
                items: [
                  "Desk cleared down to laptop, pen, paper, and water only",
                  "Sightline angled away from corridor/doorway traffic (toward wall or window)",
                  "Lyric-free focus audio (~70 dB café / brown noise / instrumental) queued",
                  "Overhead glare replaced or balanced with natural/desk lighting",
                  "Daily 10–20 min outdoor nature slot placed on calendar"
                ]
              },
              {
                id: "c2m4_sound",
                label: "Your chosen soundscape for (A) Creative drafting vs. (B) Precision analysis/editing",
                placeholder: "e.g., (A) 70 dB coffee shop + rain track; (B) Noise-canceling headphones + brown noise.",
                type: "text"
              },
              {
                id: "c2m4_upgrade",
                label: "One physical change you will make to your workspace before closing today",
                placeholder: "e.g., Rotate desk toward window, pack away 3 paper stacks into shelf folder, place headphones on monitor.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Cluttered desks and open sightlines force your brain to spend finite executive control filtering out visual noise.",
            "Moderate ambient noise (~70 dB, the Coffee Shop Effect) enhances creative, abstract thinking, while quiet or uniform brown noise suits precision analytical work (Mehta et al., 2012).",
            "Daily outdoor nature exposure and green window views actively restore depleted directed attention (Berman et al., 2008).",
            "Distinct physical cues (headphones, lighting, dedicated space) signal deep-work mode automatically and protect evening rest spaces."
          ],
          citationIds: [
            "ref:mehta-2012-coffee-shop",
            "ref:berman-2008-nature",
            "ref:clear-2018-atomic-habits",
            "ref:newport-2016-deep-work",
            "ref:sonnentag-2007-detachment"
          ]
        }
      ]
    },
    {
      id: "c2-m5",
      number: "Module 5",
      title: "Behavioral focus",
      summary: "A one-line formula that explains every focus lapse, a real fix for smartphone brain-drain, self-interruption capture, and triggers that put you into deep work on cue.",
      lessons: [
        {
          id: "c2-m5-l1",
          number: "2.5",
          title: "Behavior Design (B = MAP): Kill Phone Drain, Capture Distractions & Automate Triggers",
          duration: "11 min",
          hook: "Try this uncomfortable truth: put your smartphone face-down on your desk, completely on Do Not Disturb, while you write. Not a single notification fires. You feel disciplined. Yet controlled cognitive testing shows your working memory is measurably worse than if that phone were sitting in another room. You don't have a willpower problem—you have a behavioral design problem.",
          sections: [
            {
              heading: "Why Raw Self-Control Always Loses by 11 AM",
              type: "reality",
              paragraphs: [
                "Every academic tries the same losing strategy at least once: *\"Tomorrow I will simply resist my phone, ignore email, and concentrate harder.\"* That works for about forty minutes—until your manuscript hits a sticky sentence, an urge pops up to check a reference or check if someone replied on Slack, and your hand reaches for the tab before your conscious brain even votes.",
                "Even worse, roughly half of workday interruptions aren't caused by colleagues at all—they are **self-interruptions** triggered by tiny friction spikes inside our own heads. Relying on willpower to fight hundreds of micro-urges a week is exhausting and unnecessary."
              ]
            },
            {
              heading: "B = MAP, Smartphone Brain-Drain & Implementation Intentions",
              type: "science",
              paragraphs: [
                "**Every focus lapse obeys one equation.** Stanford researcher **BJ Fogg** formalized the **Fogg Behavior Model (B = MAP)** [[ref:fogg-2009-fbm]] [[ref:fogg-2019-tiny-habits]]: any behavior (**B**) happens if and only if **Motivation (M)**, **Ability (A)** (simplicity / low friction), and a **Prompt (P)** converge at the exact same moment. When you fail to start deep writing, it's rarely low motivation—the task feels too big (**low Ability**) or you have no clear start cue (**missing Prompt**). Conversely, when you scroll your phone mid-sentence, the phone is inches away (**maximal Ability**) and buzzing or glowing (**constant Prompt**).",
                "**\"Face-down on silent\" still drains your IQ.** In a striking experiment by **Adrian Ward et al. (2017)** [[ref:ward-2017-brain-drain]], participants completed working-memory and fluid-intelligence tests with smartphones placed either **on the desk** (face-down, silent), **in a pocket/bag**, or **in another room**. Those whose phones were **in another room** significantly outperformed both the pocket/bag and desk groups—even when phones were turned completely off! The mere physical presence of your own smartphone forces your brain to expend unconscious attentional inhibition just *not* picking it up.",
                "**Pre-committed If–Then prompts automate protection.** **Gollwitzer & Sheeran's (2006)** meta-analysis across **94 tests** [[ref:gollwitzer-2006-meta]] found a medium-to-large **Cohen's *d* = 0.65** boost to goal attainment from **implementation intentions** (*\"If situation Y occurs, then I will do Z\"*) [[ref:gollwitzer-1999-implementation]]. When you pre-wire a start trigger and an interruption rule, your brain delegates execution to the environment instead of debating with itself."
              ]
            },
            {
              heading: "The Four-Part Behavioral Focus Protocol",
              type: "protocol",
              paragraphs: [
                "Use **B = MAP** in both directions: make deep work ridiculously easy and prompted, and make distraction physically awkward and unprompted."
              ],
              steps: [
                {
                  title: "Exile your smartphone to another room",
                  detail: "During your Power Block, place your phone in a hallway coat pocket, kitchen drawer, or zipped bag across the office [[ref:ward-2017-brain-drain]]. Make checking it require standing up and walking 10 meters—dropping distraction Ability toward zero."
                },
                {
                  title: "Install a reliable Anchor–Prompt start trigger",
                  detail: "Chain your Power Block onto an existing daily habit using Fogg's recipe [[ref:fogg-2019-tiny-habits]] [[ref:clear-2018-atomic-habits]]: \"After I [sit down with my morning water / return from my walk], I will [switch on my desk lamp, start my focus playlist, set a timer, and write 50 words].\" Shrink the opening move until Ability feels effortless."
                },
                {
                  title: "Keep a pen-and-paper Self-Interruption Capture Sheet",
                  detail: "Put one blank sheet of paper beside your keyboard. Every time an unrelated urge appears (\"look up conference deadline,\" \"email admin,\" \"check weather\"), jot three words on paper and return immediately to your paragraph. Offloading breaks the Zeigarnik itch [[ref:zeigarnik-1927-effect]] without opening a browser tab. Handle the scrap list only after the timer chimes."
                },
                {
                  title: "Write one If–Then shield + Ready-to-Resume close",
                  detail: "Pre-decide how to handle your #1 self-interruption [[ref:gollwitzer-2006-meta]]: \"If I feel stuck and reach for email/browser, then I write the urge on my scratch pad and draft two ugly sentences instead.\" End the block with a 60-second Ready-to-Resume note [[ref:leroy-2018-ready-to-resume]]."
                }
              ]
            },
            {
              heading: "In Practice: Cutting Self-Interruptions from 14 to 3 in Five Days",
              type: "example",
              paragraphs: [
                "**Sofia (a 2nd-year PhD candidate in economics)** kept her phone face-down beside her mouse and constantly opened X/Twitter whenever RStudio took 20 seconds to run a regression. Her Behavior score on Focus Radar was **1.7/6**.",
                "She applied **B = MAP** with zero reliance on grit: (1) put her phone inside her kitchen backpack before sitting down at 08:30; (2) put a yellow notepad beside her keyboard as a Self-Interruption Capture Sheet (catching **14 random urges** on Day 1 without opening a single tab, dropping to **3 urges** by Day 5); (3) linked her start prompt to *\"After I set down my mug, I open Section 3 and run a 45-minute block on one table.\"* Within two weeks she completed 5/5 weekday Power Blocks and raised her Behavior score to **5.2/6**."
              ]
            },
            {
              heading: "Three Behavioral Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Watch for these subtle behavioral leaks:"
              ],
              bullets: [
                "**Leaving your phone \"in your pocket on silent\":** Ward et al. (2017) proved pocket proximity still degrades working memory compared to another room [[ref:ward-2017-brain-drain]].",
                "**Trying to suppress urges silently:** Fighting a thought burns willpower; writing it in 3 words on paper lets your brain release it cleanly.",
                "**Sitting down without a micro-deliverable:** \"Work on paper\" has near-zero *Ability*. Name a tiny, specific output (\"draft 150 words of Section 2.1\") before starting the timer."
              ]
            }
          ],
          exercise: {
            title: "Engineer Your B = MAP Focus Stack",
            prompt: "Make starting deep work automatic and make your top distraction inconvenient.",
            fields: [
              {
                id: "c2m5_phone",
                label: "Exact physical location where your phone will live during Power Blocks",
                placeholder: "e.g., Zipped inside my hallway backpack / on the kitchen counter (never on the desk or in pocket).",
                type: "text"
              },
              {
                id: "c2m5_prompt",
                label: "Your Anchor–Prompt trigger formula ('After I [existing action], I will [start cue + tiny first step]')",
                placeholder: "e.g., After I sit down with water after my walk, I will turn on the desk lamp, start brown noise, and write 50 words.",
                type: "textarea"
              },
              {
                id: "c2m5_ifthen",
                label: "Your If–Then implementation intention for your #1 self-interruption",
                placeholder: "e.g., If I feel bored/stuck and want to open Gmail or news, then I write it on my scratch pad and type 2 rough sentences.",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "BJ Fogg's B = MAP (Behavior = Motivation + Ability + Prompt) shows that focus fails when tasks lack an immediate Prompt or have too much starting friction (low Ability).",
            "Ward et al. (2017) proved the mere presence of a silenced smartphone on your desk—or even in your pocket—reduces available cognitive capacity; put it in another room.",
            "A pen-and-paper Self-Interruption Capture Sheet discharges random urges in 3 seconds without triggering browser rabbit holes.",
            "Pre-committed Anchor–Prompts and If–Then rules (a medium-to-large effect, Cohen's d = 0.65) replace fragile morning willpower with automatic cues."
          ],
          citationIds: [
            "ref:fogg-2009-fbm",
            "ref:fogg-2019-tiny-habits",
            "ref:ward-2017-brain-drain",
            "ref:gollwitzer-1999-implementation",
            "ref:gollwitzer-2006-meta",
            "ref:clear-2018-atomic-habits",
            "ref:leroy-2018-ready-to-resume",
            "ref:zeigarnik-1927-effect"
          ]
        }
      ]
    },
    {
      id: "c2-m6",
      number: "Module 6",
      title: "Social focus",
      summary: "Protect your deep-work hours, say no without guilt, counter workplace FoMO (Fear of Missing Out), and get supervisors and lab mates to respect your focused time.",
      lessons: [
        {
          id: "c2-m6-l1",
          number: "2.6",
          title: "Protect Your Hours: Saying No Without Guilt & Managing Upward",
          duration: "12 min",
          hook: "You slept eight hours, walked without your phone, tidied your desk, and parked your iPhone in the kitchen. At 09:14 AM a lab mate taps your shoulder: \"Got two minutes?\" Five minutes later Teams chimes: \"Quick question before the 11 AM meeting?\" You feel a jolt of anxiety about looking unhelpful, drop your manuscript, and kiss the morning goodbye. Welcome to the Social factor.",
          sections: [
            {
              heading: "Constant Availability Is Not Collegiality—It's Career Drift",
              type: "reality",
              paragraphs: [
                "Academic culture runs on an unspoken paradox: tenure committees, grant panels, and PhD examiners judge you almost entirely on **deep outputs** (published papers, funded proposals, finished chapters)—yet day-to-day lab and department culture rewards **instant responsiveness** on Slack, Teams, and email.",
                "So early-career scholars spend their sharpest mornings acting as human helpdesks, terrified that taking 90 minutes offline will make them look lazy or uncooperative. In reality, saying yes to every \"quick question\" trades your career's core engine for someone else's convenience."
              ]
            },
            {
              heading: "Workplace FoMO, Psychological Detachment & Autonomy",
              type: "science",
              paragraphs: [
                "**The hidden driver behind compulsive message checking is Workplace FoMO.** **Budnick, Rogers, and Barber (2020)** [[ref:budnick-2020-workplace-fomo]] empirically defined **workplace fear of missing out**—anxiety that being offline means missing vital information, social standing, or opportunities—and linked it directly to compulsive checking, emotional exhaustion, and impaired recovery.",
                "**Boundary control protects both deep output and evening sanity.** **Sonnentag & Fritz (2007)** [[ref:sonnentag-2007-detachment]] established that **control** over work boundaries and **psychological detachment** after hours are essential recovery buffers against chronic fatigue and burnout. Meanwhile, **Mark et al. (2008)** [[ref:mark-2008-interrupted-work]] proved that social interruptions carry steep stress penalties, and **Ryan & Deci's Self-Determination Theory (2000)** [[ref:ryan-2000-sdt]] shows that reclaiming **autonomy** over when and how you work fuels sustained intrinsic motivation.",
                "Even better, protecting deep work doesn't make you selfish: **Sullivan & Hardy (2020)** [[ref:sullivan-2020-who-not-how]] remind us that high-trust teams thrive when collaborators contribute focused, high-leverage work rather than fragmented half-attention."
              ]
            },
            {
              heading: "The Social Focus Playbook: Four Boundary Protocols",
              type: "protocol",
              paragraphs: [
                "You don't need to pick fights with your supervisor or become the grumpy hermit of Floor 3. Clear, predictable boundaries actually *increase* colleagues' trust:"
              ],
              steps: [
                {
                  title: "Calendar-block your Power Block & log out completely",
                  detail: "Put a recurring 90-minute block on your shared calendar before noon (e.g., \"Deep Research / Drafting — Offline\"). Actually close or sign out of email, Slack, and Teams during that block—leaving them minimized feeds Workplace FoMO (Fear of Missing Out) [[ref:budnick-2020-workplace-fomo]]. Batch communications at two fixed check-ins (e.g., 10:15 and 15:00)."
                },
                {
                  title: "Ask your supervisor for \"permission to disappear\" (Managing Upward)",
                  detail: "Most PIs (Principal Investigators / supervisors) secretly love when students protect time to write papers—they just worry if you vanish unpredictably. Send a 3-sentence alignment note: \"To keep [Manuscript/Chapter] moving steadily toward [Date], I'd like to stay completely offline from 08:30–10:00 on weekdays for deep drafting, and respond to all Slack/email at 10:15 and 15:00. For true lab emergencies, please call or text me. Does that schedule work for you?\""
                },
                {
                  title: "Say \"not right now\" without guilt using warm deferral scripts",
                  detail: "Keep three low-friction lines ready: (1) Desk tap: \"I'm mid-writing block until 10:15—can I swing by your desk right after?\" (2) Random meeting invite: \"Happy to weigh in; could we cover this asynchronously in a 3-bullet doc or in Thursday's sync?\" (3) Extra service request: \"I'd love to help, though my bandwidth is locked on [Paper X] until [Month]—can we revisit then?\""
                },
                {
                  title: "Turn peer energy into mutual Focus Hours",
                  detail: "Propose a daily or 3x/week silent 90-minute writing block with 2–3 lab mates or an accountability pod [[ref:silvia-2018-write-a-lot]]. When the room agrees that 08:30–10:00 is quiet time, social pressure works *for* your focus instead of against it."
                }
              ],
              callout: {
                label: "The Predictability Secret",
                text: "Colleagues don't get frustrated because you reply 90 minutes later. They get frustrated when they don't know *when* you're reachable. Publish your offline window and your reply windows, and the anxiety vanishes on both sides."
              }
            },
            {
              heading: "In Practice: Asking the Supervisor for Permission to Disappear",
              type: "example",
              paragraphs: [
                "**Dr. Amir (a postdoc in cognitive neuroscience)** checked lab Slack 40+ times a day out of fear that his supervisor would assume he wasn't working hard if messages sat unread for an hour. His Social score on Focus Radar was **1.9/6**.",
                "He sent the three-sentence upward-alignment email proposing an offline **08:30–10:30** deep-work block with guaranteed check-ins at 11:00 and 16:00. His supervisor replied within ten minutes: *\"Great idea—honestly I wish the whole lab did that.\"* Within four weeks, Amir's Social score climbed to **4.8/6**, his afternoon guilt disappeared, and his supervisor praised how quickly his Methods and Results drafts were suddenly landing."
              ]
            },
            {
              heading: "Three Social Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Avoid these classic boundary mistakes:"
              ],
              bullets: [
                "**Disappearing silently without setting expectations:** Going dark all morning without telling your lab or supervisor breeds friction. Explicit alignment takes 60 seconds and prevents misunderstanding.",
                "**Half-boundaries (headphones on, Slack badge pulsing):** If notifications still pop up on your corner screen, you didn't protect the block.",
                "**Saying yes out of imposter guilt:** You don't earn your right to exist in academia by being the fastest Slack responder—you earn durable respect by finishing meaningful scholarship."
              ]
            }
          ],
          exercise: {
            title: "Build Your Social Boundary & Managing-Upward Scripts",
            prompt: "Lock in your protected daily offline window and customize the exact words you will send or say this week.",
            fields: [
              {
                id: "c2m6_window",
                label: "Your daily offline Power Block & two fixed communication check-in times",
                placeholder: "e.g., Offline Power Block: 08:30–10:00; Email/Slack check-ins: 10:15 and 15:30.",
                type: "text"
              },
              {
                id: "c2m6_upward",
                label: "Draft your 'Permission to Disappear' message to your supervisor / key collaborators",
                placeholder: "Hi [Name], to hit our [paper/milestone] target by [date], I'm testing a daily offline deep-work block from...",
                type: "textarea"
              },
              {
                id: "c2m6_no",
                label: "Your go-to 'Not Right Now' script for shoulder-taps or non-urgent requests",
                placeholder: "e.g., I'm in a focused writing sprint until 10:15—happy to grab 10 minutes right after!",
                type: "textarea"
              }
            ]
          },
          keyTakeaways: [
            "Workplace FoMO (Fear of Missing Out) drives compulsive message checking and burnout while destroying deep scholarly output (Budnick et al., 2020).",
            "Predictable communication windows (offline Power Block + fixed reply times) protect both focus and collaborator trust.",
            "Asking your supervisor explicitly for permission to go offline for 90 morning minutes reframes boundaries around shared research output.",
            "Mutual silent focus blocks with peers convert social pressure from an interruption source into an accountability engine."
          ],
          citationIds: [
            "ref:budnick-2020-workplace-fomo",
            "ref:sonnentag-2007-detachment",
            "ref:mark-2008-interrupted-work",
            "ref:ryan-2000-sdt",
            "ref:sullivan-2020-who-not-how",
            "ref:silvia-2018-write-a-lot"
          ]
        }
      ]
    },
    {
      id: "c2-m7",
      number: "Module 7",
      title: "Track it and make it stick",
      summary: "Score your focus across the five factors in Focus Radar, run weekly N=1 (single-person) experiments, watch your score climb, and turn focus wins into daily output.",
      lessons: [
        {
          id: "c2-m7-l1",
          number: "2.7",
          title: "Score Your Focus Radar, Run Weekly Self-Experiments & Compound Daily Output",
          duration: "8 min",
          hook: "Listen: watching a focus course feels productive on Sunday afternoon. By Wednesday morning, Reviewer 2 drops a 14-point critique, you sleep five hours, and you're back to firefighting email with your phone beside your trackpad. Information without instrumentation evaporates. Here is the 10-minute weekly loop that turns these five factors into permanent academic output.",
          sections: [
            {
              heading: "Why Intuition Lies About Your Focus Week",
              type: "reality",
              paragraphs: [
                "Human memory is a terrible lab instrument for productivity. Thanks to **negativity bias** [[ref:baumeister-2001-negativity-bias]], one chaotic Wednesday afternoon makes you feel like the entire month was wasted—even if you nailed four morning Power Blocks. Conversely, the **planning fallacy** [[ref:buehler-1994-planning-fallacy]] tricks you into assuming you put in 20 hours of deep work when your real total was 4.5.",
                "If you don't score your infrastructure and track your blocks, you drift straight back into guessing and self-blame."
              ]
            },
            {
              heading: "Feedback Loops, Small Wins & Compounding Identity",
              type: "science",
              paragraphs: [
                "**Goals without feedback stall.** In **Locke & Latham's (2002)** 35-year review of Goal-Setting Theory [[ref:locke-2002-goal-setting]], **feedback** is one of the core moderators determining whether specific goals actually translate into performance: knowing your baseline lets you adjust strategy rather than blindly pushing harder.",
                "**Tracking daily progress powers the Progress Principle.** Analyzing nearly **12,000 daily diary entries** from 238 knowledge workers, **Teresa Amabile and Steven Kramer (2011)** [[ref:amabile-2011-progress-principle]] found that making forward progress in meaningful work—even via small wins—appeared on **76% of participants' best workdays**, outperforming every other motivator. Paired with **Wang et al. (2018)** [[ref:wang-2018-daily-motivators]] and **Seligman et al. (2005)** [[ref:seligman-2005-positive]], logging completed sessions and daily wins satisfies competence needs and builds durable resilience against research setbacks.",
                "**Cumulative wins rewrite self-efficacy and identity.** Under **Bandura's (1977)** mastery-experience mechanism [[ref:bandura-1977-self-efficacy]] and **Evans & McPherson's (2015)** longitudinal identity research [[ref:evans-2015-musical-identity]], measuring backward from where you started—**The Gain rather than The Gap** [[ref:sullivan-2021-gap-gain]]—turns *\"I'm trying to focus\"* into *\"I'm an academic who protects daily Power Blocks.\"* Periodic spaced review of your key principles [[ref:dunlosky-2013-learning]] locks those mental models in under stress."
              ]
            },
            {
              heading: "The Weekly Focus Radar & N=1 Compounding Loop",
              type: "protocol",
              paragraphs: [
                "Run this lightweight feedback engine every week so your focus improves automatically over a 12-week cycle:"
              ],
              steps: [
                {
                  title: "Retake Focus Radar every 7–14 days",
                  detail: "Score all 15 items (1–10) to generate your 5-factor profile (**0.0–6.0** each) and Academic Focus Score (**0–30** / **0–100%**). Read your band (**0–10** Rebuild, **11–18** Gaps, **19–24** Solid, **25–30** Strong) as neutral telemetry—never a moral grade."
                },
                {
                  title: "Design ONE N=1 (single-person) Focus Experiment per week",
                  detail: "Look at your single lowest factor (*Needs attention*, **0.0–2.0** first). Pick one concrete protocol from Modules 2–6 to test for 5 weekdays. Keep everything else steady so you actually learn what moves *your* score."
                },
                {
                  title: "Log daily Walk · Work · Win + a 1–10 session rating",
                  detail: "Use the 7-day **Walk · Work · Win (WWW)** tracker (*Walked? · Power Block done? · 3 wins logged?*) alongside the 5-weekday **Weekly Focus Planner**, and jot a 1–10 focus rating for each weekday Power Block on paper. In the 7-day WWW loop, **5/7 days beats burning out by Wednesday**."
                },
                {
                  title: "Run the 10-minute Friday Review & bridge to The Writing Habit",
                  detail: "Count your completed weekday Power Blocks (**__/5** in the Weekly Focus Planner, aiming for 4–5/5 without guilt), celebrate concrete wins [[ref:sullivan-2021-gap-gain]], record what raised or lowered focus this week, and set next week's North Star + #1 distraction shield. Once your Power Block runs reliably, **The Writing Habit** (the Automation subsystem) automates it with zero willpower."
                }
              ]
            },
            {
              heading: "In Practice: Eight Weeks of Sequential N=1 Focus Experiments",
              type: "example",
              paragraphs: [
                "**Soren (a 2nd-year PhD candidate in mixed-methods human–computer interaction)** started with a Focus Radar baseline of **12/30 (40%)** (*Biology: 2.0*, *Psychology: 2.2*, *Environment: 3.1*, *Behavior: 1.8*, *Social: 2.9*). Instead of burning out on a total life overhaul, he ran four clean 2-week N=1 sprints:",
                "**Weeks 1–2 (Behavior):** Phone locked in hallway bag + Self-Interruption Capture Sheet → Behavior climbed from **1.8 to 4.6**. **Weeks 3–4 (Social):** Sent the upward-alignment email to his supervisor protecting 08:30–10:00 → Social climbed from **2.9 to 4.9**. **Weeks 5–6 (Biology):** 7.5h sleep anchor + 12-min NSDR after lunch → Biology climbed from **2.0 to 4.7**. **Weeks 7–8 (Psychology):** 20-min phoneless walk + 5-min paper dump → Psychology climbed from **2.2 to 4.8**.",
                "At Week 8 his Focus Radar hit **22/30 (73%)**, and he submitted his third dissertation paper two weeks before his department deadline—working 38 hours a week instead of 55."
              ]
            },
            {
              heading: "Three Compounding Pitfalls to Avoid",
              type: "pitfalls",
              paragraphs: [
                "Protect the long-term habit loop from these final traps:"
              ],
              bullets: [
                "**Chasing 7/7 perfection:** Missing a block when a family crisis or travel day hits is normal life. Return on the next morning with the 25-minute tiny floor.",
                "**Changing three variables in one week:** If you overhaul sleep, desk lighting, and Slack boundaries on the same Monday, you won't know which lever actually helped—or which one felt too heavy.",
                "**Measuring the Gap instead of the Gain:** Don't compare your Tuesday to an imaginary ideal scholar who never gets tired. Compare your Week 4 Focus Radar score to your Week 1 baseline [[ref:sullivan-2021-gap-gain]]."
              ]
            }
          ],
          exercise: {
            title: "Launch Your First 7-Day N=1 Focus Experiment",
            prompt: "Turn your Focus Radar baseline into one crisp 7-day experiment and lock in your Friday review slot.",
            fields: [
              {
                id: "c2m7_baseline",
                label: "Current Focus Radar Score & Single Target Factor for Week 1",
                placeholder: "e.g., Total 13/30 (43%) — Targeting Behavior (currently 1.8/6) first.",
                type: "text"
              },
              {
                id: "c2m7_experiment",
                label: "Exact 7-Day N=1 Protocol (1 variable + daily measure + Friday review time)",
                placeholder: "Variable: Phone in kitchen + paper capture sheet during 08:30–10:00 Power Block.\nMeasure: Power Block completion (target 5/5) + 1–10 focus rating.\nFriday Review: 16:00–16:10.",
                type: "textarea"
              },
              {
                id: "c2m7_compounding",
                label: "Weekly Compounding Commitments",
                type: "checklist",
                items: [
                  "Track daily Walk · Work · Win across the 7-day week (aiming for 5/7 days) and schedule 5 weekday focus blocks in the Weekly Focus Planner",
                  "Rate each Power Block 1–10 in one line on paper",
                  "Run 10-minute Friday Review (count ___/5 weekday blocks) and log 3 weekly wins",
                  "Retake Focus Radar in 7–14 days to compare against baseline"
                ]
              }
            ]
          },
          keyTakeaways: [
            "Negativity bias and the planning fallacy distort how well you think you focused; objective weekly scoring keeps your Operating System (OS) honest.",
            "Use Focus Radar every 7–14 days to track all 5 factors (0–30 / 0–100%) and target your single weakest leak with one N=1 (single-person) experiment at a time.",
            "Logging small wins and hitting 4–5/5 weekday Power Blocks (or 5/7 days in Walk · Work · Win) activates the Progress Principle and builds lasting self-efficacy.",
            "Execution (The Focus Reset) + Direction (The 12-Week Paper System) prepare your Academic Operating System for The Writing Habit (Automation): zero-willpower daily consistency."
          ],
          citationIds: [
            "ref:locke-2002-goal-setting",
            "ref:amabile-2011-progress-principle",
            "ref:seligman-2005-positive",
            "ref:wang-2018-daily-motivators",
            "ref:baumeister-2001-negativity-bias",
            "ref:buehler-1994-planning-fallacy",
            "ref:evans-2015-musical-identity",
            "ref:bandura-1977-self-efficacy",
            "ref:dunlosky-2013-learning",
            "ref:sullivan-2021-gap-gain"
          ]
        }
      ]
    }
  ]
});
