# BloodLearn

BloodLearn is an **unofficial English and Turkish learning resource** for the [Blood programming language](https://github.com/anomalyco/blood). It brings together language guides, compiler notes, and four example projects with their source code.

> **AI disclosure**  
> AI was used to build the site, write introductory material, and adapt technical guides into Turkish. These materials may contain errors or omit details. Check the [upstream Blood documentation](https://github.com/anomalyco/blood/tree/main/docs) and your installed compiler’s `blood guide` output when you need to confirm language behavior.

## Start learning

- [Write your first Blood program](site/index.en.md) or [start in Turkish](site/index.md).
- Learn how [ownership and borrowing](docs/guide/ownership.md) work, then compare [examples the compiler accepts and rejects](docs/features/ownership-spec.md).
- Explore C interoperability by [calling C from Blood](examples/c-library/README.md) or [calling Blood from C](examples/c-host/README.md).
- Study concurrent HTTP requests in [EasyRacer](examples/easyracer/README.md) and streaming responses in the [LLM gateway](examples/llm-gateway/README.md).

On the website, select **EN** or **TR** to switch languages on the same page. The home page remembers your choice. Turkish guides are condensed adaptations of the English material. Both versions share the same example source files.

## Preview the site locally

You’ll need Go 1.22 or later and Node.js 24 or later. The preview command also uses Python 3. You can build the site without installing the Blood compiler.

Run these commands from the repository root.

```sh
go run .
node site/build.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open the [English site](http://127.0.0.1:8000/en/) or the [Turkish home page](http://127.0.0.1:8000/index.html). Press **Ctrl+C** to stop the server.

Go generates the HTML, search indexes, and artwork. Node.js converts the TypeScript files to browser JavaScript. After editing the site, rerun both build commands and refresh the page.

## Run the checks

After building, run the following command in a separate terminal.

```sh
node --test site/check.test.mjs
```

The checks cover local links, matching section anchors, language preferences, and search in both languages. To compile or run a Blood example, follow the instructions in its own README.

## Contribute

Corrections to technical explanations and translations are welcome. When reporting an issue, include the page, language, and relevant compiler version.

- Edit the introductions in `site/index.en.md` and `site/index.md`.
- Keep English content in `docs/` and `examples/`. Mirror each path under `site/tr/` for Turkish.
- Register new pages in `site/navigation.txt` using the format `path icon Turkish title|English title`. Keep second-level heading IDs consistent across languages.
- Rebuild and run the checks before opening a pull request. Include screenshots for visual changes.

## Publish to GitHub Pages

Select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the repository. The [Pages workflow](.github/workflows/pages.yml) builds and tests the site on pushes to `main` and `master`. It publishes `dist/` only from the default branch.

If your default branch has another name, add it to the workflow’s branch list or run **BloodLearn Pages** manually from that branch.
