---
type: Conventions
title: Conventions (GRG-SWP)
description: Verbindliche Konventionen des Unterrichts-Repos (Ablage, Lessons, Code, Lehrplan).
tags: [grg-swp, conventions]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:52:00Z }
status: stable
sources:
  - id: issue-14
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/14
    title: 3AHWII: Prepared Lesson SA-01 — Security Awareness (Video-Fallstudien)
  - id: issue-16
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/16
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest + Landing Page
---

# Conventions

Coding patterns, naming rules, and style agreements for this project.
Follow these without question. Do not deviate unless explicitly told.

## Naming
- Klassen-Extrakte groß: `lehrplan/swp-hwii/3HWII/` (Parallelklassen 3a/3b möglich), Inhalte: `README.md` + Klassenextrakt `3HWII.lehrplan.md`.
- KM-Steckbriefe: `lehrplan/swp-hwii/kompetenzmodule/kmN.md` (N = Kompetenzmodul-Nummer; KM9 ein File für Sem. 9+10).
- Unterrichts-Archiv: `ARCHIV/YYYY-YY-<klasse>kleingeschrieben/YYYY-MM-DD_thema/`.

## File Layout
- Lehrplan nach Skill-Standard im Root-Ordner `lehrplan/`: Quelle `LEHRPLAN.md` (dreischichtig ① RIS ② Schuladaption ③ Didaktik), `RIS.md` = Rechtsstand, `METADATA.md` = Stundentafel/Stack/Konventionen.
- Umsetzungs-Pläne: `lehrplan/swp-hwii/kompetenzmodule/`, `lehrplan/swp-hwii/3HWII/` (seit 2026-09-07 unter `lehrplan/`); Einheiten + Semesterpläne seit 2026-09-10 unter `unterricht/HWII-SWP/`.
- Wissen für Agenten: `docs/ai/` (HANDOFF/STATE/DECISIONS/ARCHITECTURE/CONVENTIONS/PITFALLS/DOMAIN/HISTORY).

## Lernplattform (GitHub Pages)
- GitHub Pages ist die **Lernplattform**: veröffentlicht wird **nur `unterricht/`** (+ zentrales `assets/` + Landing Page `index.html`) über `.github/workflows/pages.yml` (rsync). Klassenordner (`3ahwii/`), `ARCHIV/`, `Sample_Projects/`, `Unterlagen/` usw. werden **nicht** deployt.
- Das Lesson-Manifest **`assets/lessons.js`** (`window.SITE.lessonGroups` + `window.SITE.lessons`) ist die **einzige Quelle** der Lektionsliste; verlinkt werden ausschließlich `unterricht/<lesson>/lesson.html`-Ziele. Neue Lessons werden im selben Commit **im Manifest** eingetragen (nicht mehr in `index.html`).
- Der Root-`index.html` ist die **Landing Page**; die Liste in `#lesson-index` und die linke Navigations-Leiste rendert `assets/nav.js` aus dem Manifest. Auf Lesson-Seiten zeigt `assets/nav.js` rechts das In-Page-TOC (aus `h2`/`h3`); beide Panels sind klappbare `<dialog>`-Overlays (Standard zu, Toggles ☰/≡), die Lesson-Spalte bleibt unverändert.
- Zentrale, repo-weite **`assets/`** (`loader.js` mit generischem Inline-Bootstrap und Injektion von `lessons.js` + `nav.js`, `site.js`, `github-pages-link.js`, `theme.js` mit `localStorage`-Key `swp-theme`, `quiz.js`, `lesson.css`); Nutzung über `./serve.sh`, nie `file://`.
- Der Klassenordner `3ahwii/` (Datums-UE-Ordner) ist **nicht** Teil der Lernplattform; die Prepared Lessons unter `unterricht/<PREFIX>-<NN>-<slug>/` sind es.

## Planungs-Format
- 1 UE = 1 Doppelstunde (2 h). Semesterplan = **13 echte UE + 2 PLF-DS** (+ optionale Bonus-UE).
- UE-Tabellen: `| UE | Thema | KM-Bezug (Schuladaption ②) | Inhalt / HÜ |`, gruppiert in Blöcken mit `## UE a–b: Titel`.
- Reservierte DS als eigene Tabelle (`R1 = PLF 1`, `R2 = PLF 2`); PRE des Kollegen nur als „PRE-Parallelnotiz (Soll)", niemals als UE ausarbeiten.
- KM-Steckbrief-Struktur (voll): Worum geht es? / Wofür in der Praxis? / Inhalte (Wissen-Verstehen-Können) / PRE-Soll (Kollege) / Ressourcen & Stack / Vorwissen-Mitnahme.

## Lehrplan-Regeln
- Verbindlich ist ① (RIS-Extrakt); Abdeckungstabellen beziehen sich auf ② (Schuladaption) mit Rückverweis auf ①.
- RIS-Rechtsstand jährlich (Sommerferien) gegen die konsolidierte Fassung prüfen (Links in `lehrplan/swp-hwii/RIS.md`).
- Rechtsgrundlage korrekt zitieren: „BGBl. II Nr. 262/2015 idF BGBl. II Nr. 235/2019, Anlage 1.24".

## Code (Unterrichtsbeispiele)
- Deno + TypeScript; deutsche Kommentare; `deno fmt` (2 Spaces, doppelte Anführungszeichen); Tests mit `Deno.test` + `jsr:@std/assert`; Benchmarks mit `Deno.bench`.
- HÜ-Starter in UE-Ordnern sind **absichtlich rot** (rot→grün-Format à la beginners-typescript-tutorial); `deno test` muss als Startzustand fehlschlagen dürfen.

## Prepared Lessons & Kohorten-Übernahme
- **Prepared Lesson** = kohortenagnostisch, themen-/KM-gebunden, flach in
  `unterricht/<PREFIX>-<NN>-<slug>/` (`PREFIX` = `KM<#>`|`SA`).
  Inhalt: `lesson.html` + `aufgabe.md` (drei abzugebende Beispiele).
  Eine Tages-README-Vorlage entsteht nicht — die Lehrperson pflegt das
  Kohorten-README selbst.
- **Nummer `<NN>` = UE-Nummer** innerhalb des KM (Beispiel: `KM6-06` ↔ UE 6 des
  Semesterplans, nicht die sechste gebaute Lesson). Lücken sind erlaubt — Lessons
  entstehen in der Reihenfolge, in der sie gebraucht werden. `SA`-Lessons laufen
  fortlaufend.
- **Lektion = Präsentation:** eine einzige (beamer-taugliche) HTML, kein separater Foliensatz.
- **Lernquiz Format 2.1** (`assets/quiz.js`): Checkboxen, Lösungsmenge per `data-richtig`
  an der Option (0–4 richtig), Begründung je Option per `data-grund`, „Überprüfen" je Frage,
  Infokugeln; der Radio-Altmodus (`data-loesung`) bleibt für Lessons vor Format 2.0.
- **Kein lauffähiger Projektcode** unter `unterricht/` — Beispielprojekte liegen in `Sample_Projects/`.
- **Übernahme nur per Hand:** Kopie nach `3ahwii/YYYY-MM-DD__thema/` (Datum präfix, **doppelter**
  Unterstrich), Tages-README aus der Vorlage; die UE-Nummer steht nur dort.
- **Zähl-Achse:** `KM5-0x` = Prepared Lesson · `YYYY-MM-DD__thema` = Kohorten-Übernahme.
- Ein UE-Ordner trennt nach Möglichkeit Live-Code (`unterricht/`, Domäne `Konto`) und
  HÜ-Starter (`hue/`, rot→grün).
- Nach jeder gehaltenen UE: Vorwissen/Fehlbilder als Learning-Record festhalten.
