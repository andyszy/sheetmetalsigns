# Paris Métro signage research

**Checked:** 2027-01-01. **Scope:** Paris Métro/RATP only. This is a research brief
for future transit-sign coverage, not an official RATP specification or a renderer
change. The current Sign Maker is for street-name signs; the examples below are
editable text inputs for a future transit-sign workflow.

## What the sources establish

| Topic | Evidence | Confidence and limit |
| --- | --- | --- |
| Historic tiled station names | RATP says station names were made from white ceramic letters on a blue field, laid out on the 15 × 15 cm tile grid. The letters were adjusted case by case by the ceramicist; there was no typeface “à proprement parler.” | High for the tiled-name tradition described by RATP. Do not call these signs Parisine or recreate them by typesetting a font. |
| Exit vs. transport plaques | The same RATP account says blue plaques were used for exit indications and white plaques for transport indications. | High for the source’s described convention; not a claim that every current sign or station follows one universal palette. |
| Contemporary wayfinding type | Fonts In Use dates Parisine’s design for RATP to 1996. This is secondary evidence, not an accessible RATP type or signage manual. | Medium. Treat Parisine as a protected/licensed reference, not a redistributable project font. No permission to bundle or trace it was verified. |
| Entrance generations | The Commons categories below contain photographs grouped as Paris Métro entrance signs and Louvre–Rivoli signs, including distinct entrance and station-sign examples. | Useful for locating variants, but category membership alone does not establish a standard, date, photo licence, or measured geometry. |
| Arrows, line badges, transfers, destinations and numbered exits | No accessible technical standard with verified dimensions, spacing, arrow rules, line-color values, or contrast ratios was confirmed in this research pass. | Unresolved. Record these only from individually reviewed, properly attributed photographs or an accessible operator/regional standard. Do not infer a single layout from one station. |

### Contemporary and historic entrance signs

Treat street-level access markers as a family with station- and period-specific
variants, not as the same object as a platform nameplate. Historic Guimard entrances
are a separate heritage form; the entrance category is a discovery source, not
evidence that every Paris Métro entrance is Guimard-designed. Current `Accès` signs
also need to be recorded from individual station photographs before specifying their
lettering, colors, or proportions.

### Typography and safe substitutes

The RATP source explicitly distinguishes custom ceramic station-name lettering from
a font. Parisine is a separate RATP identity typeface, not evidence that every
station-name tile used Parisine. This repository already uses Barlow Condensed for
the generic `metro` transit-font fallback in place of Parisine
([README](../../README.md#transit-lettering)); it is an approximation, not an
official match. `fonts/barlow-condensed-OFL.txt` records the bundled font licence.
Keep that distinction visible in any future preview and do not distribute the
Parisine files, RATP logos, or traced proprietary artwork.

## Editing examples for a future transit maker

These are real station names and route labels suitable as test strings, not claims
that every field appears together on one physical sign. The photographed
Louvre–Rivoli station-sign category is specifically labeled Line 1. Check operator
route information and an individually licensed photograph before presenting any
destination, transfer, exit number, or arrow as a transcription of a real panel.

| Sign role | Example input | Notes |
| --- | --- | --- |
| Platform/station name | `Louvre-Rivoli` | Preserve the station’s French spelling; compare the exact photographed tile treatment before choosing a hyphen or spacing. |
| Line identifier | `1` | Use as a separate field so a line badge can be rendered independently of the station name. |
| Direction/destination | `La Défense` / `Château de Vincennes` | Line 1 direction-label examples; confirm exact current sign wording and arrow direction against an operator source before treating as a literal sign transcription. |
| Transfer station | `Châtelet` | A useful long-accented station-name input. Add individual connecting line labels only after checking an operator source. |
| Street-level access | `Mairie d'Aubervilliers` | Contemporary station-name input; the entrance-photo category is a candidate reference, not a verified sign standard. |
| Exit panel | `Sortie 1` | French text and an exit-number test case only. The number/destination is not verified for a particular photographed station. |

## Photo references and reuse status

No photograph is embedded or copied in this document. The Commons pages are
discovery links only: direct access to per-file metadata was unavailable during
this pass, so the photographer and exact licence for each image have **not** been
verified. Do not reuse a photo from these categories until its individual File page
has been checked and the author, licence/version, and any attribution requirements
have been recorded.

| Reference | What it may help inspect | Status on 2027-01-01 |
| --- | --- | --- |
| [Entrance signs in the Paris Métro](https://commons.wikimedia.org/wiki/Category:Entrance_signs_in_the_Paris_Metro) | Street-level entrances and access-marker variants | Category inspected through search result; individual author/licence not verified. |
| [Belleville access-panel photo](https://commons.wikimedia.org/wiki/File:Panneau_Acc%C3%A8s_Station_M%C3%A9tro_Belleville_Boulevard_Belleville_-_Paris_XX_(FR75)_-_2022-01-07_-_1.jpg) | Contemporary entrance/access example; filename dates the photograph 2022-01-07 | File surfaced in the entrance category; author and exact licence not verified. |
| [Signs in Louvre–Rivoli station](https://commons.wikimedia.org/wiki/Category:Signs_in_Louvre_-_Rivoli_metro_station) | Station/Line 1 nameplate and other station signs | Category inspected through search result; individual author/licence not verified. |
| [Louvre–Rivoli Line 1 station-sign photo](https://commons.wikimedia.org/wiki/File:Panneau_Station_Louvre_Rivoli_M%C3%A9tro_Paris_Ligne_1_-_Paris_I_(FR75)_-_2022-06-29_-_1.jpg) | Platform/station nameplate candidate; filename dates the photograph 2022-06-29 | File surfaced in the station-sign category; author and exact licence not verified. |
| [Paris Métro line signs by RATP](https://commons.wikimedia.org/wiki/Category:Signs_of_Paris_M%C3%A9tro_lines_by_RATP) | Line-sign and route-information examples | Category inspected through search result; individual author/licence not verified. |

## Sources and limitations

Sources were checked on **2027-01-01**. Search previews were available, but direct
fetches of RATP, Typofonderie, and Wikimedia Commons pages failed in this
environment. Where a claim relies on a search preview rather than a directly opened
source, that limitation is stated above; no unavailable standard or photo metadata
has been guessed.

- RATP, [« Connaissez-vous… la typographie du métro ? »](https://www.ratp.fr/decouvrir/patrimoine/la-typographie-du-metro) — operator account of tiled station lettering and plaque conventions; French source. Direct page fetch blocked; summary checked from search preview.
- Fonts In Use, [Parisine in use](https://fontsinuse.com/typefaces/5641/parisine) — secondary reference for Parisine’s RATP commission and 1996 date. Direct page fetch blocked; summary checked from search preview.
- Wikimedia Commons categories listed above — photo discovery only; individual media pages and licences remain to be checked.

### Open research before drawing a sign

- Find an accessible RATP or Île-de-France Mobilités wayfinding standard that gives
  contemporary access, platform, destination, transfer, and `Sortie` panel rules.
- Inspect individually licensed photographs from more than one station and period;
  record each exact File URL, photographer, licence/version, and date checked.
- Verify line colors, arrow orientation, typography/weight, line-badge treatment,
  panel proportions, and spacing from those sources. Label any measured or drawn
  values as estimates unless an official specification supports them.
- Keep historic entrance ironwork, ceramic station names, and contemporary
  wayfinding as separate visual variants. Do not use closed maps or copy protected
  fonts, logos, or artwork.
