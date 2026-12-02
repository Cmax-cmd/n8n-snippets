// Shared test cases: run with `node test/run.js`, or open test/index.html in a browser.
// Each case: [description, () => actual, expected]
const REF = "2026-09-20";

const CASES = [
  // ---- findInvoiceDate
  ["date: German dotted", () => findInvoiceDate("Rechnungsdatum: 05.09.2026", { refDate: REF }), "2026-09-05"],
  ["date: short year", () => findInvoiceDate("Datum 5.9.26", { refDate: REF }), "2026-09-05"],
  ["date: ISO", () => findInvoiceDate("Issued 2026-09-05", { refDate: REF }), "2026-09-05"],
  ["date: dashed day-first", () => findInvoiceDate("Date 05-09-2026", { refDate: REF }), "2026-09-05"],
  ["date: month name with dashes", () => findInvoiceDate("Invoice date 26-SEP-2026", { refDate: REF }), "2026-09-26"],
  ["date: English long form", () => findInvoiceDate("Invoice date: September 6, 2026", { refDate: REF }), "2026-09-06"],
  ["date: German month name", () => findInvoiceDate("Wien, am 3. September 2026", { refDate: REF }), "2026-09-03"],
  ["date: day/month slashes", () => findInvoiceDate("Invoice Date 30/08/26", { refDate: REF }), "2026-08-30"],
  ["date: US slashes detected", () => findInvoiceDate("Date 08/31/26 due 09/15/26", { refDate: REF }), "2026-08-31"],
  ["date: label beats earlier date", () => findInvoiceDate("Bestellt 01.08.2026 ... Rechnungsdatum: 04.09.2026", { refDate: REF }), "2026-09-04"],
  ["date: old date in small print ignored", () => findInvoiceDate("Gegründet 12.03.2006. Datum 10.09.2026", { refDate: REF }), "2026-09-10"],
  ["date: impossible date skipped", () => findInvoiceDate("31.02.2026 and 01.09.2026", { refDate: REF }), "2026-09-01"],
  ["date: nothing plausible", () => findInvoiceDate("Seit 1998 für Sie da", { refDate: REF }), null],

  // ---- findInvoiceNumber
  ["number: English label", () => findInvoiceNumber("Invoice No. INV-2026-0042 Date"), "INV-2026-0042"],
  ["number: hash label", () => findInvoiceNumber("Invoice #: 51234"), "51234"],
  ["number: German", () => findInvoiceNumber("Rechnungsnummer: RE-2026-029"), "RE-2026-029"],
  ["number: Rechnung Nr. with slash", () => findInvoiceNumber("Rechnung Nr. 2026/118"), "2026/118"],
  ["number: customer number ignored", () => findInvoiceNumber("Kundennummer: 353810 Rechnungsnummer: 2026-77"), "2026-77"],
  ["number: from file name", () => findInvoiceNumber("", "Rechnung_RE-2026-031.pdf"), "RE-2026-031"],
  ["number: date is not a number", () => findInvoiceNumber("Rechnung 05.09.2026"), null],

  // ---- cleanFileName
  ["file: forbidden characters", () => cleanFileName('Rechnung: 05/26? "final".pdf'), "Rechnung_ 05_26_ _final_.pdf"],
  ["file: HTML entities", () => cleanFileName("M&amp;M Gr&#246;&#223;e.pdf"), "M&M Größe.pdf"],
  ["file: trailing dots and spaces", () => cleanFileName("report. . "), "report"],
  ["file: shortened, extension kept", () => cleanFileName("a".repeat(150) + ".pdf", 20), "a".repeat(16) + ".pdf"],
  ["file: empty becomes file", () => cleanFileName("   "), "file"],

  // ---- scoreMatch
  ["score: VAT ID wins", () => scoreMatch("UID ATU 1234 5678", COMPANIES)?.name, "Example GmbH"],
  ["score: sender domain", () => scoreMatch("Thanks for your order", COMPANIES, { sender: "billing@other.at" })?.name, "Other KG"],
  ["score: too weak to decide", () => scoreMatch("an example of other things", COMPANIES), null],
];

var COMPANIES = [
  { name: "Example GmbH", strong: ["ATU12345678", "Example GmbH"], domains: ["example.at"], weak: ["example"] },
  { name: "Other KG", strong: ["ATU87654321", "Other KG"], domains: ["other.at"], weak: ["other"] },
];

if (typeof module !== "undefined") module.exports = { CASES };
