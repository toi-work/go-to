# go-to

Your go-to for thoughtful UI design.

**go-to** is a Codex skill for choosing UI components, reviewing existing interfaces, and deciding whether a control is needed at all. It considers user goals, interaction costs, and accessibility, then explains the trade-offs and points to relevant sources.

## Ask Codex

Open this repository in Codex and try a question like this one.

> $go-to Shoppers must choose one of three delivery options on mobile. Each has a different price and arrival date. Should we use radio buttons or a select menu?

Include the user's goal, device, and any constraints that could change the recommendation. The repository exposes the [skill](skill/SKILL.md) through a symlink at `.agents/skills/go-to`. You can use the skill without running the playground.

## Run the playground

The [playground](playground/README.md) is a local Vue 3 and Vite 8 app for trying prompts against the skill in this checkout. Its interface and responses are in Japanese.

Install pnpm 11.25 and sign in to the Codex CLI. Both commands must be available on your PATH. pnpm manages Node.js 24 for this project.

From the repository root, run

```sh
cd playground
codex login status
pnpm install --frozen-lockfile
pnpm dev
```

Open [the playground](http://127.0.0.1:3000/), choose an example or enter a question, and select **相談する**. Each question starts a separate read-only Codex session.

**Privacy and usage** — The server runs locally. Codex sends your prompt and relevant context to OpenAI and uses your Codex allowance. Keep sensitive information out of prompts.

To test a production build, stop the dev server and run `pnpm build` followed by `pnpm preview` from the playground directory. The review endpoint runs in Vite middleware, so serving the static build alone will leave the form without a backend.

## Explore the skill

- Browse [component guidance](skill/references/components/index.md), [UX principles](skill/references/ux/index.md), and [accessibility guidance](skill/references/a11y/index.md).
- Use the [evaluation cases](skill/tests/cases.md) to compare recommendations after editing the skill.
- Read the [maintenance guide](skill/MAINTENANCE.md) and [skill changelog](skill/CHANGELOG.md).

## Sources and licensing

Some guidance adapts material from the [Digital Agency Design System](https://design.digital.go.jp/dads/). The adaptations reflect go-to's editorial decisions and do not represent official guidance from the Digital Agency. See the [third-party notices](skill/THIRD_PARTY_NOTICES.md) for attribution and terms.

A license for the project's original work has not yet been selected.
