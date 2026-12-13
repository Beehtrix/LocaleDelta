# Reproducible checks on public translations

Run **node scripts/verify.js** from the project root with internet access. It downloads four JSON files from pinned revisions of two MIT-licensed projects, compares them in memory and prints variable differences. No source files are modified.

| English → Spanish | Mode | All findings | Variable differences |
| --- | --- | ---: | ---: |
| [Excalidraw](https://github.com/excalidraw/excalidraw/tree/a0351b808cc3c41286da8f0f0cc5e746dc7cccca/packages/excalidraw/locales) | double | 30 | 1 |
| [Uptime Kuma](https://github.com/louislam/uptime-kuma/tree/345293f809d2baa6dfb7f9368fa40b4327c69d94/src/lang) | single | 364 | 7 |

For example, /chat/errors/promptTooLong uses {{max}} in English and {{mix}} in Spanish. In Uptime Kuma, /mongodbCommandDescription uses {documentation} and {documentación}.

These are static review candidates. Partial translations, fallback behavior and language-specific keys can be intentional. Check the current revision and each project's translation platform before suggesting a fix. Neither project is claimed as a user or endorser.
