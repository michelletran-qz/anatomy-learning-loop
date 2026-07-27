# Quizlet Assembly Design System

**Assembly** is Quizlet's cross-platform design system (Web, iOS, Android). Quizlet is a consumer learning platform — flashcard sets, Learn, Test, Match, practice tests, study guides and expert solutions — used by students and teachers. This project recreates Assembly's foundations and core UI for design work: real tokens, the Hurme Geometric Sans 2 brand typeface, reusable React components, and an interactive recreation of the web app.

## Brand voice

One personality, dialed per surface across four tonal levers: **formal ↔ casual**, **serious ↔ funny**, **respectful ↔ irreverent**, **matter-of-fact ↔ enthusiastic**. Press copy sits fully formal; social copy sits fully casual. For product UI, use the on-site dial: clear, warm, efficient — speaking **to the learner, not at them**, like a supportive study partner. No forced urgency, no heavy slang.

## Content fundamentals

- **Sentence case everywhere.** Token `textCase: ORIGINAL` — no all-caps headings, no title case. "Terms in this set", not "Terms In This Set".
- **Second person, direct and encouraging.** "You're getting it!", "Find it. Learn it." Quizlet talks like a supportive study partner — warm, plain, never academic or corporate. It speaks **to the learner, not at them**.
- **Short imperative actions.** Buttons are verb-first and concise: "Create flashcards", "Study with Learn", "Try free". No trailing punctuation. **Single-sentence headlines take no ending punctuation** either; multi-sentence headlines do ("It's simple. Get better grades.").
- **Benefit-led upsell.** Plus/upgrade copy states the benefit then the offer: "Unlock Learn with Plus — free 7-day trial." Urgency is implied, never forced. Upgrade UI is always sunset yellow, never red/urgent.
- **Emoji: rare, purposeful.** None in product chrome; an occasional single emoji (✨) may appear in casual student-facing campaign copy. Delight comes from motion (spring easings), confetti and the sound system (`ref-sound`) — not emoji strings.
- **Counts and metadata as pills.** "42 terms", "Teacher", "Verified" — short noun pills, lowercase except proper nouns.

## Components

Load `_ds_bundle.js`, then read components off `window.QuizletAssemblyDesignSystem_9b0bbe`:

- **Buttons** — Button, IconButton, StudyModeButton
- **Display** — Pill, Avatar, BrandIcon, Card, ContentCard, ContentListItem, ActionCard, ProgressCard
- **Feedback** — ProgressBar, Toast, Notice, Spinner, Shimmer
- **Forms** — Input, Checkbox, Radio, Switch
- **Navigation** — Tabs, TopNav, PageIndicator, StudyHeader
