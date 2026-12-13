# Contributing / Cómo colaborar

Please open an issue with a minimal synthetic source, translation, expected result and actual output. Spanish and English welcome. Remove any private data. Include your Node version.

Send a focused patch with a regression test. Run node --test and document changes to output or exit codes. For new formats, discuss syntax and false positives first.

## Open design tasks

- Support i18next formatted variables such as {{amount, currency}}. Cover whitespace and formatter changes without breaking simple names.
- Design a rule for language-specific plural suffixes. Show a valid pair across two locales and a genuinely missing category.
- Add a Markdown report for CI. Test pipes, backticks and line breaks in keys and avoid including translated text.

## En español

Para reportar un problema, incluí un ejemplo mínimo con datos ficticios, el resultado esperado y el obtenido. Si proponés código, agregá una prueba que reproduzca el error y ejecutá node --test. Podés escribir en español.
