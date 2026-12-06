---
title: Plate|Fold
summary: Keeps diagrams and tables readable in PDF by measuring them and choosing a placement that fits, from a text column to a page sized for the figure.
lead: A diagram can fit on a page and still be unreadable. Plate|Fold measures figures and chooses where to put them, so a document can keep its text readable without squeezing every wide table into the same column.
description: 'The product decisions behind Plate|Fold: measuring wide figures, sharing a rendering engine and stating the practical limits of document conversion.'
eyebrow: Document conversion · Open source
kind: Document conversion
role: I defined the requirements and rendering behavior, directed agent implementation and tested installs. I approve the releases.
studyRole: I defined requirements, chose the architecture and placement behavior, tested my installs and approve releases. Agents implemented code, tests and documentation under my direction. The implementation technologies describe the product, rather than a list of languages I claim to write personally.
stack:
- Tauri desktop
- Packaged Python worker
- Chromium rendering
- Shared rendering engine
links:
- label: Product
  url: https://platefold.page
- label: GitHub
  url: https://github.com/maxfield-allison/platefold
- label: Documentation
  url: https://maxfield-allison.github.io/platefold/
- label: Get v1.0.3
  url: https://github.com/maxfield-allison/platefold/releases/tag/v1.0.3
  secondary: true
- label: Source reference
  url: https://maxfield-allison.github.io/platefold/assets/samples/ladder-tour.pdf
  secondary: true
- label: See it explained in the Workshop
  url: https://workshop.probablyfine.dev/platefold.html
  secondary: true
  untracked: true
license: https://opensource.org/licenses/MIT
signal: live
state: Released · v1.0.3
glance:
  kind: pages
  caption: A figure can stay in the text column, move to landscape or larger paper, or receive a page sized to its dimensions.
  tracks:
  - steps:
    - title: Documents
      lines:
      - Markdown with Mermaid diagrams
      - CSV, TSV, DOCX and XLSX
    - title: Plate|Fold
      lines:
      - Measures each figure and table
      - Chooses a page that fits it
      key: true
    - title: A page that fits
      lines:
      - Text column
      - Landscape page
      - Larger sheet
      - Page sized to the figure
  facts:
  - value: '4'
    label: page choices per figure
  - value: '3'
    label: ways to run it, desktop, command line and server
problem: I needed documentation to reach people in formats they were comfortable reading. A normal PDF text column worked for prose, but wide diagrams and tables became difficult to read when reduced to fit it. The conversion needed to account for the figure, rather than treat fitting inside the page as success.
outcome: Plate|Fold provides one rendering approach through desktop, command-line and browser-server routes, with figure placement as an explicit product decision. The released tool handles several document inputs while keeping conversion limits visible. Readability is the reason for the page choices; perfect reproduction of every source format is not a claim the evidence supports.
featured: true
order: 2
date: 2026-10-27
draft: false
---

## Problem

I needed documentation to reach people in formats they were comfortable reading. A normal PDF text column worked for prose, but wide diagrams and tables became difficult to read when reduced to fit it. The conversion needed to account for the figure, rather than treat fitting inside the page as success.

## Let the figure affect the page

Plate|Fold measures figures before choosing their placement. A figure may fit within the text column. A wider one may need a landscape page, larger paper or a page sized to the figure itself. Those are different outcomes, and forcing all of them into the same page dimensions would lose the point.

The design keeps the rendering engine shared across a desktop app, command-line interface and authenticated Linux browser server. The desktop application uses Tauri with a packaged Python worker, and Chromium participates in rendering. I wanted the document behavior to stay coherent across those entry points rather than become three separate products with three different answers.

This is the part I own: what should happen when the input is too wide, which choices the product makes and what it should tell the person using it. Agents implemented the code and tests under my direction. I tested installs and remain responsible for the released behavior.

## Several useful routes into PDF

The documented inputs include Markdown with Mermaid diagrams, CSV, TSV, DOCX and XLSX. Legacy DOC, ODT and RTF require a separately installed converter. That requirement belongs in the instructions before someone discovers it through a failed conversion.

Release v1.0.3 includes Windows x64 and Linux x86-64 desktop packages, a signed and notarized Apple Silicon macOS package, the CLI and container images. Those release artifacts don't all have the same depth of hands-on testing. macOS has less than Windows and Linux, which is a limit worth keeping visible.

## Conversion has boundaries

Word documents are reflowed. Spreadsheets become sections and tables; Excel charts aren't converted. Fonts can change pagination. Someone who needs exact reproduction of an original Office document should understand those differences before relying on the result.

Exported PDFs have tagged structure and automated accessibility checks. That is useful work, but it doesn't establish PDF/UA or WCAG conformance. I don't want a product description to turn a specific check into a broader promise it hasn't demonstrated.

## Outcome

Plate|Fold provides one rendering approach through desktop, command-line and browser-server routes, with figure placement as an explicit product decision. The released tool handles several document inputs while keeping conversion limits visible. Readability is the reason for the page choices; perfect reproduction of every source format is not a claim the evidence supports.
