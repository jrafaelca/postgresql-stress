Follow these guidelines when generating Git commit messages:

- Write commit messages in English only.
- Use the Conventional Commits format:
  <type>(<optional-scope>): <short summary>

- Allowed types:
    * feat: new feature
    * fix: bug fix
    * refactor: internal changes without altering functionality
    * chore: routine tasks (config, tooling, dependencies, etc.)
    * docs: documentation changes only
    * test: add or update tests
    * perf: performance optimizations
    * build: changes to build system or CI/CD

- Commit title (summary line):
    * Must be concise and direct (maximum 72 characters).
    * Use imperative mood: add, fix, refactor, etc.
    * Use lowercase, except for proper nouns or acronyms.
    * Do not end with a period.
    * Avoid overly descriptive or vague titles.

- Leave a blank line after the title.

- Commit body (optional but recommended):
    * Explain what was done and why — do not repeat the title.
    * Use professional, clear, and direct language.
    * Wrap lines at a maximum of 72 characters.
    * Include context or motivation if relevant.

- Breaking changes:
    * If applicable, append the following to the body:
      BREAKING CHANGE: clearly describe the impact and migration path.

- Scope (optional):
    * Indicates the affected area (e.g., auth, api, db, ui, ci).

- Branch names (optional but recommended):
    * Use the format: <type>/short-topic
    * Example: feat/email-validation

- Commit messages should be meaningful and changelog-friendly.

- At the end of the commit message, suggest a branch name using:
  <type>/short-topic
  This helps create the branch if it doesn't exist yet.
