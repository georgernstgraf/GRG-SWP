---
type: Pitfalls
title: Pitfalls (GRG-SWP)
description: Repo-weite Fallstricke — was nicht funktioniert, subtile Bugs, nicht-offensichtliche Zwänge.
tags: [grg-swp, pitfalls]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:52:00Z }
verified: { by: opencode/knowledge-persistence, at: 2026-12-22T14:52:00Z }
status: stable
sources:
  - id: issue-16
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/16
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest + Landing Page
---

# Pitfalls

Things that do not work, subtle bugs, and non-obvious constraints.
Read this file carefully before making changes in affected areas.

- RIS: Die konsolidierte Gesamt-Rechtsvorschrift (Gesetzesnummer 20009288) ist > 5 MB — nie ganz fetchen. Stattdessen das Einzel-Dokument `NOR40217058` (Anlage 1.24) holen; ELI-URLs ohne NOR (z. B. `/eli/bgbl/ii/2015/262/ANL1_24`) liefern 404.
- RIS-Dump ist plattes HTML ohne Struktur: „I. Jahrgang" wird zu „I", „II. Jahrgang" wird zum Trenner „II" — beim Parsen immer auch den Folgetext prüfen (Jahrgang vs. römische Zahl des nächsten Abschnitts).
- Stundentafel-Serialisierung im RIS („4.Softwareentwicklung und Projektmanagement42(2)2(2)…18I"): die führende 4 nach dem Fachnamen ist die **Fußnotenmarke 4** (EDV-Übungen), nicht eine Stundenzahl. Wirklich: 2(2)/2(2)/4(4)/4(4)/6(6) = 18.
- `lehrplan/swp-hwii/HWII_SWP.pdf` ist das schulinterne Kuratieren (Schicht ②), **nicht** der offizielle Lehrplan — beim Zitieren immer kennzeichnen, aus welcher Schicht ein Lehrstoffpunkt stammt.
- PDFs in diesem Repo nicht mit dem Read-Tool lesen (kein PDF-Support): `pdftotext -layout <file> -` verwenden.
- Relative Links: innerhalb `lehrplan/swp-hwii/` reicht ein `../` (Komponenten und Klassenordner sind Geschwister unter `swp-hwii/`); Dateien in `unterricht/HWII-SWP/` referenzieren Lehrplan-Ziele repo-root-relativ (`lehrplan/swp-hwii/…` bzw. `../../lehrplan/…` als Link). Nach Verschieben/Löschen von Dateien Link-Check laufen lassen (siehe Verifikation in STATE.md).
- Links mit Umlauten/Klammern (`Testdata_(Generators)/`, `...%20übung...`) schlagen naive Link-Checker fehl — Fehlalarme, Ziele existieren.
- Lernplattform-Assets werden vom zentralen `assets/loader.js` **dynamisch/async** injiziert (`quiz.js`, `theme.js`, `github-pages-link.js`) — `DOMContentLoaded` ist beim Ausführen oft schon gefeuert. Init-Code muss deshalb bei `document.readyState !== "loading"` sofort starten (Muster in allen drei Skripten); sonst bleiben Quiz/Toggle/Badge auf GitHub Pages ohne Funktion (#11).
- Hono `c.json(body, status)`: `status` muss den Typ `ContentfulStatusCode` haben — ein gewöhnliches `number` aus einer Map wird abgelehnt (TS2769). Die Status-Map mit Literal-Typ annotieren, z. B. `const STATUS: Record<FehlerArt, 400 | 404 | 409> = { … }`.
- **Drucken mit offenem Panel schneidet nach Seite 1 ab (2026-12-22, #16; Muster GRG-PMM #65).** Der Scroll-Lock der Docs-Sidebars setzt `overflow: hidden` am `<html>` — beim Drucken bricht das Paging nach der ersten Seite ab. `assets/lesson.css` setzt im `@media print` den Lock zurück (`html.site-locked { overflow: visible }`) und versteckt `.site-chrome`/`dialog.site-panel`. Zweitfall: Lock **ohne** `scrollbar-gutter: stable` lässt die Spalte um die Scrollbreite springen und der Inhalt verschiebt sich.
- **Headless-Chrome-Screenshot malt fixe Elemente über den Modal-Top-Layer (2026-12-22, #16; Muster GRG-PMM #65).** In `--headless=new --screenshot`-Captures standen die `.site-chrome`-Toggles scheinbar **über** dem offenen `<dialog>` (inkl. Backdrop). Das ist ein Capture-Artifact: `dialog.matches(":modal")` war `true`, der Fokus saß im Panel (`document.activeElement`). Top-Layer-Behauptungen per `:modal`/DOM-Check mit `--virtual-time-budget` verifizieren, nicht per Screenshot.
- **Landing-☰ wirft TypeError, wenn `assets/nav.js` ungegated aus GRG-PMM übernommen wird (2026-12-22, #16).** Auf der Landing Page gibt es kein TOC-Panel (`tocDialog` ist `null`), `panelVerdrahten(navDialog, navToggle, { dialog: tocDialog })` reicht aber ein Objekt weiter. Die Referenz prüft `anderes && anderes.dialog.open` — das wirft `Cannot read properties of null (reading 'open')` und das Menü öffnet nie. Guard: `anderes && anderes.dialog && anderes.dialog.open` in `lockPruefen` und im Toggle-Handler; beim Re-Sync aus GRG-PMM erhalten.
- **Inline-Loader-Probe im Root-`index.html` muss die innere Funktion aufrufen (2026-12-22, #16).** Die Probe endet korrekt auf `...appendChild(e)})()})();`; im GRG-SWP-Root stand fehlerhaft `})})();` (die innere Funktion `t` wurde deklariert, aber nie aufgerufen) — die Seite lud still gar keine Assets (kein Fehler in der Konsole, nur 404-freier Leerlauf). Die Lesson-Seiten trugen die korrekte Form. Beim Anfassen der Inline-Probe das `()` nach dem inneren IIFE prüfen; `--dump-dom` zeigt injizierte Scripts sofort.

- In-Memory-Transaktion (Rollback): Ein `Map`-Snapshot sichert nur die Referenzen. Werden Domänenobjekte in-place mutiert (`konto.abheben(...)`), rollt der bloße Map-Snapshot **nicht** zurück — die Sicherung muss tiefe Kopien halten (`konto.kopie()`), sonst wandert der halbe Zustand durch.

