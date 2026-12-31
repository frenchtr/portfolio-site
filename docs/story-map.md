# Story map for the three role pages

**Created:** December 31, 2026
**Based on:** `portfolio-profile.md`, `fact-sheet.md`, and the approved redesign.

This is the plan for the three role pages. Each page gets three stories. Each story shows a different part of the role. No story is repeated as a "How I work" card.

**Rules for all three pages:**

- Say what the work got, not what the duties were.
- Show the real status of each project.
- Do not send the reader to the home page for depth. Use case pages or the Tools page.
- Keep the three story cards and remove the "How I work" block.

**Page shape (built):**

1. Hero with the pitch, the résumé button first, and the work link second.
2. Proof strip with four numbers.
3. Three story cards.
4. Optional plain "More" line (Production credits, DevEx tools).
5. A quiet "Other roles" list.
6. Footer contact with a role-specific line.

---

## Production

**Reader:** a studio lead who needs one person to own the process for a small team.
**One-line promise:** "I keep teams aligned and shipping."
**Proof strip:** 15 people · every milestone on time · 1,200+ downloads · PSM I.

| # | Story | What it shows | Depth link |
|---|---|---|---|
| 1 | **RAPID DESCENT** — design ran ahead of art. I told the team we were in trouble. Design cut scope, art caught up, and every milestone landed on time. | Raises the hard call early. Protects the deadline. | `work/rapid-descent.html` |
| 2 | **Super Duper Siege** — the team had no release rhythm. I proposed a two-week cadence tied to shared goals, and built the tooling to keep it. The demo shipped and passed 1,200 downloads. | Brings structure. Makes releases consistent. | `work/super-duper-siege.html` |
| 3 | **Running Rampant** — I hired and led 8 people taking over another team's live game. We agreed on one shared goal: tangible experience and jobs. I kept that goal in front of the team every day. We reached a release candidate. Public release is blocked by Google. | Keeps a team aligned on a shared goal. Honest about status. | `work/running-rampant.html` |

**Why these three:** each one is a different producer job. One is spotting trouble. One is building a system. One is leading a fresh team.

**Leave off:** Horse Riding Classic, Gallivant, and the other credits. Keep one plain line: "More production credits: Attrition, Ghost Mortem, and Color Clash." Do not link it.

**"How I work":** removed. The belief cards retold the same three stories.

---

## Technical Design

**Reader:** a studio that needs someone to build gameplay systems and tools in Unity.
**One-line promise:** "I build the systems and tools a game needs."
**Proof strip:** 2,000+ copies · 98% positive · 5 → 1 min item creation · 1,200+ downloads.

| # | Story | What it shows | Depth link |
|---|---|---|---|
| 1 | **Horse Riding Classic** — playtests showed players could not find apples. I built the Horse Sense trail and the pathfinding system. The game shipped with 2,000+ copies and 98% positive reviews. | Builds a gameplay system from what players do. | `work/horse-riding-classic.html` |
| 2 | **Gallivant item tool** — one screen, made for anyone who creates content, with checks that catch mistakes early. Item creation went from 5 minutes to under 1 minute. I also prototyped gameplay and the title screen. | Builds tools and prototypes for the people who use them. Proudest work. | `tools.html#gallivant` |
| 3 | **RAPID DESCENT** — I built the audio tools and implemented the late-game narrative sequences, so story beats became lines, audio cues, and scenes in Unity. | Connects systems to content. Shows architecture thinking. | `work/rapid-descent.html#narrative` |

**Why these three:** one shipped system that players felt, one tool with a measured result, and one systems job behind the scenes. This matches "gameplay systems and tools" and does not reuse the Super Duper Siege story.

**Leave off:** the separate belief cards. "Build for the people who use it" is the Gallivant story. Drop "assumptions into evidence" unless Gallivant prototyping becomes a real fourth card.

**Dropped wording:** "force accelerator", "assumptions into evidence", and "desgined". The hero now says what the work proves.

---

## DevEx

**Reader:** a hiring manager for DevEx, tools, or technical operations work. This page goes out with applications.
**One-line promise:** "I build tools and pipelines that remove friction."
**Wording:** say "I do DevEx work", not the job title "DevEx Engineer".
**Proof strip:** 30 → 5 min build · 5 → 1 min item creation · 3 stages (development, test, and production) · 10+ years in IT.

| # | Story | What it shows | Depth link |
|---|---|---|---|
| 1 | **Super Duper Siege** — I planned the release strategy and built the pipeline for Steam on Windows and Mac, across development, test, and production. I ran every release through it. | Owns release automation end to end. Proudest technical work. | `work/super-duper-siege.html#pipeline` |
| 2 | **RAPID DESCENT weekly build** — a Unity script turned a multi-step manual job into one button. Build time went from about 30 minutes to about 5. It also gathered art, Jira cards, build notes, and dev logs. | Automates repeat work and gives the team time back. | `tools.html#weekly-build` |
| 3 | **GDIT: the Scripting Guy** — I taught myself PowerShell on the job. I built a script with a screen, so Service Desk staff could enter user accounts and the script checked the data against business rules. | Ten years of automation for real users. Fast self-teaching. The differentiator. | `tools.html#gdit` |

**Why these three:** a release pipeline, a build script, and a long IT habit. They show the same skill across 10 years. The first two are recent game work. The third answers "have you done this for real?"

**Leave off:** Gallivant from the main cards. The Technical Design page owns it. Keep it in one quiet line: "More tools: the Gallivant item tool and an always-playable CI build for Attrition."

**"How I work":** removed. Teaching can stay as an interview story.

---

## Shared depth pages

- **Tools page (`tools.html`):** sections `#weekly-build`, `#gallivant`, `#gdit`, and `#attrition`. Each has a result line and links back to the role pages it supports.
- **Case pages:** the "next" links and back links point to the role pages, not `index.html`. Labels say what the reader will find. SuDS has `#pipeline`. RAPID DESCENT has `#narrative`.
- **Testimonials:** left as placeholders until real quotes arrive.

## Not in this pass

- Home page role section: handled in a separate pass.
- Real testimonials: Travis plans interviews.
