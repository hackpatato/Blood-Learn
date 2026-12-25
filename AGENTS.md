# Repository Guidelines

## Project Structure

This checkout contains Blood documentation and example programs. Start at
`docs/README.md` for compiler development references or `docs/guide/README.md`
for the offline language guide.

- `docs/guide/` holds Markdown cards, their registry (`topics.tsv`), and executable examples (`examples.blood`).
- `docs/features/ownership-spec.md` explains the rules illustrated by programs in `docs/features/examples/ownership-spec/`.
- `docs/package.blood` defines test batches and excludes examples designed to fail.
- `docs/assets/` stores shared illustrations and screenshots.

## Editing Guide Cards

Edit the Markdown source directly. Keep the tab-separated fields in
`docs/guide/topics.tsv` intact and copy changed summaries into
`docs/guide/README.md`. Compare `wc -c docs/guide/language.md` with the
`language` row’s byte limit. Repeat for each changed card.

Mirror Blood snippets in the matching namespace in `docs/guide/examples.blood`.
UI examples belong in `pkg/ui/app/guide_tests.blood` in the full Blood workspace.

## Development Commands

This checkout lacks the compiler sources and workspace dependencies. Run these
commands from the full Blood workspace with the development tools installed.

- `blood check docs/guide/examples.blood` checks the examples for compilation errors.
- `blood lint docs/guide/examples.blood` reports style issues.
- `blood test -k 'labels fill' docs/guide/examples.blood` runs a focused test.
- `bdev gen-guide --out compiler/drive/guide_data.blood` regenerates embedded cards. Never edit the generated file directly.
- `blood guide language` displays the card embedded in the installed binary. Use a rebuilt binary to review edits.

## Coding Style and Testing

Indent Blood code with four spaces. Use `snake_case` for files, functions,
and fields, and UpperCamelCase for types and variants. Prefer inferred
`let` bindings and omit trailing semicolons.

Use Blood’s built-in `test` blocks with descriptive names and `assert`.
Name standalone test files `*_tests.blood`. When adding an intentionally
rejected ownership example, update the manifest’s `unloaded` list and
document the expected refusal in the specification.

## Commits and Pull Requests

Git history is unavailable in this checkout. Use a short imperative subject
such as `Clarify ownership transfer in the language guide`. In the pull
request, identify affected cards, link relevant issues, and report which
checks ran and which required the full workspace.
