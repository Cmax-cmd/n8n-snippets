# n8n snippets

Small, tested helpers for **n8n Code nodes**, from building an invoice-sorting workflow without AI. Copy a function into a Code node and call it. No packages, no external services.

| Snippet | What it does |
|---|---|
| [`find-invoice-date.js`](snippets/find-invoice-date.js) | Finds the invoice date in PDF or OCR text: `05.09.2026`, `2026-09-05`, `26-SEP-2026`, `September 6, 2026`, `3. September 2026`, day-first and US slash dates. Prefers dates next to a label and throws out dates far from when the mail arrived. |
| [`find-invoice-number.js`](snippets/find-invoice-number.js) | Finds the invoice number next to its label in English or German, ignores customer and order numbers, falls back to the file name. |
| [`clean-file-name.js`](snippets/clean-file-name.js) | Makes attachment names safe for Windows, Nextcloud and WebDAV: decodes `&amp;`, normalises Unicode, replaces forbidden characters, keeps the extension when shortening. |
| [`score-match.js`](snippets/score-match.js) | Decides which company, client or project a document belongs to by adding up clues (VAT ID, legal name, sender domain, weaker hints), and returns nothing when it isn't sure. |

## Using one in n8n

1. Add a **Code** node, mode **Run Once for Each Item**.
2. Paste the function from the snippet file.
3. Call it at the bottom; each file ends with an example, e.g.

```js
const date = findInvoiceDate($json.text, { refDate: $json.mailDate });
return { json: { ...$json, invoiceDate: date } };
```

## Avoiding duplicates

Not a snippet, but worth copying: give every file a fingerprint with the **Crypto** node (Hash, SHA256, on the binary property) and skip any file whose hash you've already stored in a Data Table. The same invoice arriving in three different mails then gets filed once.

## Tests

```
node test/run.js
```

or open `test/index.html` in a browser. 28 cases cover every date format above, label priority, impossible dates, and the false matches that come up in real invoices.

## License

MIT. Made by [Cmax](https://cmax-cmd.github.io), who wrote up the [workflow these came from](https://cmax-cmd.github.io/project-invoices.html).
