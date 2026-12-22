---
type: State
title: Project State (GRG-SWP)
description: Kurzstatus des Unterrichts-Repos — Fokus, abgeschlossene und offene Lessons.
tags: [grg-swp, unterricht, lessons]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:52:00Z }
status: stable
sources:
  - id: issue-16
    resource: https://github.com/georgernstgraf/GRG-SWP/issues/16
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest + Landing Page
---

# Project State

Current status as of 2026-12-22.

## Current Focus
**#16 closing — Docs-Seitenleisten aus Lesson-Manifest + Landing Page.** Die
Lernplattform hat das GRG-PMM-Muster: Lesson-Manifest `assets/lessons.js`
(einzige Quelle, 3 Gruppen / 5 Lessons), `assets/nav.js` rendert die
Landing-Liste (`#lesson-index`) und die klappbaren Panels (☰ Navigation links,
≡ In-Page-TOC rechts, Standard zu), `assets/loader.js` lädt `lessons.js` vor
`nav.js`, `assets/lesson.css` trägt den Docs-Panels-Block (`.baustein`,
`scrollbar-gutter: stable`, Print-Regel). Verifikation: statisch grün
(Manifest 3/5, `nav.js` bis auf zwei Null-Guards identisch zur Referenz,
Loader je Lesson 1×, `pages.yml` unverändert); Browser-Prüfungen 1–11 unter `/`
und `/GRG-SWP/` per Headless-Chrome grün bis auf die bekannte SA-01-Tabellen-
Überbreite bei 375 px (siehe Hinweise); Live-URL nach Pages-Deploy HTTP 200.
Der Orchestrator schließt das Issue.

## Completed (this cycle)
- [x] #16 closing 2026-12-22 — Landing Page + Docs-Seitenleisten
      (`assets/lessons.js` neu, `assets/nav.js` aus GRG-PMM #65 mit
      Null-Guard für das fehlende TOC-Panel auf der Landing, `assets/loader.js`,
      `assets/lesson.css`, `index.html`; Root-Inline-Probe um den fehlenden
      Aufruf `()` korrigiert; `AGENTS.md`/`CONVENTIONS.md`/`ARCHITECTURE.md`/
      `DECISIONS.md`/`PITFALLS.md` nachgezogen)
- [x] #14 CLOSED 2026-11-10 — Prepared Lesson `unterricht/SA-01-security-awareness/`
      (`lesson.html` + `aufgabe.md`, Beispiel 1–3 je ≥ 2 Teilaufgaben),
      Navigator-Block „Jg III · SA" im Root-`index.html`, 14 Glossar-Begriffe
      (SA-01), `docs/ai/CONVENTIONS.md` auf `aufgabe.md` korrigiert;
      SRI-Beispiel mit real berechnetem Hash (openssl, `hallo.js`, 28 Bytes);
      Quiz-Init per Headless-Chrome gegen `./serve.sh` verifiziert
      (9 Quiz-Blöcke, 22 Überprüfen-Buttons, Infokugeln, Badge)
- [x] #12 CLOSED 2026-10-06 — Prepared Lesson KM6-06 (Schichtentrennung)
- [x] #11 CLOSED 2026-10-05 — `assets/quiz.js` readyState-Guard
- [x] #10 CLOSED 2026-10-05 — Prepared Lessons KM5-01…03
- [x] #9 CLOSED 2026-10-05 — Lernplattform-Infrastruktur

## Pending
- [ ] Prepared Lessons **UE 4+ KM5** (KM5-04 …): Vererbung, Polymorphismus, abstract,
      Collections, Laufzeit, Exceptions, UML
- [ ] Prepared Lessons **KM6-01…05** (UE 1–5): Deno Desktop, Bindings/Events,
      GUI-Elemente, Repository-Pattern; UE 7–8 (parallele Abläufe, Performance) + Verbund
- [ ] Domänen-Rework UE 4–10 in `3ahwii/semesterplan-ws.md` (HÜ-Spalten noch Bruch-basiert)
- [ ] PM-Koordination mit PRE-Kollegen klären (menschlich, vor SS-Start)
- [ ] Deno-Desktop-Versionsstand (≥ 2.9) vor SS-Start verifizieren; Fallback Hono+Vite

## Blockers
- Keine (agentenseitig). PM-Koordination erfordert Kollegengespräch.

## Hinweise
- `3ahwii/2026-09-15_agentic-coding-einstieg/` bewusst belassen (Einheit liegt in
  GRG-INFI; zwei bekannte tote `windows-debloat.md`-Links).
- Agentic Coding in `../GRG-INFI/3ahwii/` (dortige `docs/ai` zuerst lesen).
- Deno liegt auf dieser Maschine unter `~/.deno/bin/deno` (nicht auf `PATH`).
- **SA-01 bei 375 px:** Die fünf breiten Tabellen in
  `unterricht/SA-01-security-awareness/lesson.html` erzeugen horizontalen
  Überlauf (`scrollWidth` 534 vs. 360 px Client-Breite) — schon auf Baseline
  `3f19b2a` identisch (534 vs. 360), kein tables.js im Repo (bleibt so laut
  #16). Außerhalb #16, noch kein eigenes Issue.
- **Quiz-Badge-Schrift:** `assets/lesson.css` nutzt in bestehenden Regeln
  (`quiz-badge`, `details.lehrplan summary`) noch `"DejaVu Sans Mono"`; die
  neuen Docs-Panels-Regeln nutzen die Repo-Mono-Schrift
  `ui-monospace, "Cascadia Code", Consolas, monospace`.
