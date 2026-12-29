# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Non-Negotiable Rules

1. **Commit after every logical change** — even small ones.
2. **Never push commits.**

## Documentation & Terminology

- The site is bilingual: **English is the primary language** (`en`, default) and **Traditional Chinese (Hong Kong) is the translation** (`zh`). Write content in English first, then add the Chinese translation.
- Content files follow the Fumadocs dot i18n convention: English uses the default file name (e.g. `index.mdx`, `meta.json`), and Chinese uses the `.zh` suffix (e.g. `index.zh.mdx`, `meta.zh.json`).
- **Never translate technical terminology into Chinese**. Keep the original English term as-is (e.g. `AuthSvr`, `DoobicServer`, `ATTACHMENTS.txt`, `nReason`, `chCharName`).
- Never use `埠`; write `port` instead (e.g. `通訊 port`, `監聽 port`).
- For Korean terminology, keep the Korean term and append the translation in parentheses after it: `용어 (translation)`.
- Use `火線特戰隊` for the game's Chinese name. `火線任務` is a China-only term and must not be used.
- The game's English name is `HEAT Project`. Never use `HEAT` or `Fire Team` on their own.
- There are two major versions of the game:
  - `1.6`: 2004 China build with a leaked server side; versions `1.6.6` and `1.6.7`.
  - `1.9`: newer build and the most widely played version; variants include HK, TW, and `c4online` (a private-server build made from leaked latest source code).

# Git Commit Guidelines

All commit messages MUST strictly follow the **Conventional Commits** specification (`v1.0.0`).

## Format

```text
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

## Allowed Types

- `feat`: A new feature (correlates with `MINOR` in Semantic Versioning)
- `fix`: A bug fix (correlates with `PATCH` in Semantic Versioning)
- `chore`: Routine tasks, maintenance, or dependency updates that do not modify `src` or `test` files
- `docs`: Documentation-only changes
- `style`: Formatting, missing semicolons, whitespace, or lint fixes (no code logic change)
- `refactor`: Code changes that neither fix a bug nor add a feature
- `perf`: Code changes that improve performance
- `test`: Adding missing tests or correcting existing tests
- `ci`: Changes to CI configuration files and scripts
- `build`: Changes that affect the build system or external dependencies
- `revert`: Reverts a previous commit

## Rules for AI Agents

1. **Subject Line**:
   - Use the imperative, present tense (e.g., `add`, `fix`, `update` — NOT `added`, `fixes`, `updated`).
   - Keep the subject line concise, ideally **50 characters or fewer** (hard limit: 72 characters).
   - Do NOT capitalize the first letter of `<description>` unless it is a proper noun.
   - Do NOT end the subject line with a period (`.`).
2. **Scope**:
   - Include a short, lowercase noun in parentheses when the change is isolated to a specific module, package, or component (e.g., `feat(auth): add token refresh`).
   - Omit the scope if the change spans across multiple modules or is global.
3. **Breaking Changes**:
   - Append `!` right before the colon (e.g., `feat(api)!: change response payload`) AND include a `BREAKING CHANGE: <explanation>` footer when introducing backward-incompatible changes.
4. **Body (When Needed)**:
   - Separate the subject from the body with one blank line.
   - Explain **what** changed and **why**, rather than **how** (the diff already shows how).
   - Wrap body lines at 72 characters.
5. **Atomic Commits**:
   - Never bundle unrelated changes (e.g., a `feat` and an unrelated `fix` or `refactor`) into a single commit. Split them into separate logical commits.
6. **Before Committing**:
   - Always inspect staged changes (`git diff --cached`) before generating the commit message to ensure the `<type>` and `<scope>` accurately reflect all staged files.
