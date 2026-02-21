# SkillForge Integrations

Extensions and bots for learning in the flow of work.

## VS Code Extension

**Location:** `vscode-extension/`

- **Explain this code** — Select code, get AI explanation
- **What does this API do?** — Hover over symbols for contextual help
- **Quick quiz** — "Quiz me on React" from command palette

**Status:** Scaffold. Run `npm run package` in `vscode-extension/` to build.

---

## Slack Bot

**Location:** `slack-bot/`

- Daily nudges: "What's next?"
- Quick quizzes in DMs
- Progress updates: "You completed 3 lessons this week!"

**Status:** Scaffold. Requires `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET`.

---

## Chrome Extension

**Location:** `chrome-extension/`

- Contextual tips on docs (MDN, Stack Overflow)
- "Add to SkillForge" — bookmark lessons from web
- Pomodoro timer integration

**Status:** Scaffold. Load unpacked in `chrome://extensions`.
