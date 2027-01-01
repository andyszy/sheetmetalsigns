# Hong Kong MTR signage research

**Scope:** current Hong Kong Mass Transit Railway (MTR) station and wayfinding
signage. This is a visual research note, not an MTR specification or fabrication
standard. It covers the sign families relevant to [SheetMetalSigns](../../README.md)
and the Sign Maker.

**Checked:** 1 January 2027.  
**Evidence boundary:** Hong Kong evidence only. No mainland Chinese, Macau,
airport, bus or tram systems are used as a proxy. No official logo, line mark,
station artwork or protected font is reproduced. The documented demonstrations
are independently drawn approximations.

## Summary

The MTR system is bilingual, predominantly Traditional Chinese and English.
Traditional Chinese is the local script; English is the roman companion.
Across modern stations, large station-name and direction panels commonly use
bold, clean grotesque/sans lettering, dark information on light ground or
white information on saturated line/brand fields. Hierarchy and spacing vary
by sign generation and station refurbishment.

Operator signage documentation was not accessible from this environment on the
check date: DNS resolution failed for the MTR domain, and direct HTTP access
failed. The operator URLs below are therefore candidates for follow-up, not
verified publications. No public operator typeface, exact colour table,
spacing grid or protected logo was established.

Photograph evidence is sufficient to identify recurring families, but not to
infer a complete or current network-wide standard. Exact dimensions and letter
proportions are estimates. See [Gaps](#gaps).

## Sign families

| Family | Observed or proposed treatment | Editable inputs | Confidence |
|---|---|---|---|
| Street entrance / exit | A fixed entrance identifier (for example **A**, **B2**, **E**) on a distinct exit panel beside MTR/line wayfinding; Traditional Chinese and English station/destination text may appear on adjacent or larger panels. | `stationEn`, `stationZh`, `exit`, `destinationEn`, `destinationZh`, `variant` | Medium for field layout; low for exact dimensions |
| Platform station name | Prominent station name at platform level, generally Traditional Chinese first or top, English companion line, with line identity supplied by the station context rather than copied from a mark. | `stationEn`, `stationZh`, `lineKey`, `platform`, `variant` | Medium |
| Directional panel | Rectangular, horizontal panel; white or dark legend; one or more destinations, arrows, and interchange qualification. Modern examples use bold compact sans text and clear arrow/legend separation. | `destinations[]`, `zh[]`, `arrows[]`, `lineKey`, `interchange` | Medium |
| Destination / interchange | Destination name and route context separated from the arrow field. Interchange information may be shown as a separate zone rather than a single undifferentiated text line. | `destinations[]`, `interchange[]`, `direction`, `variant` | Low to medium |
| Lettered exit | A single prominent letter, usually followed by a short destination/feature line and/or directional arrow. The panel label is larger than the supplementary text. | `exit`, `destinations[]`, `direction`, `variant` | Medium |

## Bilingual hierarchy

Use the following as an implementation convention, not an MTR publication:

1. Traditional Chinese is the primary local-name layer.
2. English is the roman companion, normally smaller on wayfinding panels.
3. Lettered exit codes are prominent, isolated identifiers.
4. Arrowheads align with and precede or follow the destination zone according
   to reading direction; the arrow is never joined to the text as a glyph.
5. Preserve spaces and punctuation in input strings. Do not silently translate
   or transliterate supplied station names.
6. For editable examples, accept both `stationZh` and `stationEn`; omit an
   absent line rather than substituting a guessed translation.

Platform-name examples should use station/line context only from the named
real station. If a real example is not licensed or not independently visible,
leave that field blank rather than inventing it.

## Type and weights

No protected MTR family could be verified. In this repository:

- The existing open-licensed **MetroSong TC 600** face is available at
  [`fonts/MetroSongTC-Medium.woff2`](../../fonts/MetroSongTC-Medium.woff2),
  with the OFL notice in
  [`fonts/MetroSong-OFL.txt`](../../fonts/MetroSong-OFL.txt).
- MetroSong is a redistributable fallback, but it is **not** established here
  as MTR's current or official station typeface.
- Use Source Sans 3 or an open sans fallback for Latin wayfinding when no
  local proof is available. The current `mtr` renderer stack in
  [`src/transit.ts`](../../src/transit.ts) uses MetroSong TC for Han text and
  Source Sans 3 for Latin text.
- Weight: 600–700 equivalent is a rendering estimate for station and exit
  headings. 400–600 equivalent may be used for secondary destinations.

Do not bundle or request a commercial/proprietary MTR face. If an installed
device font is used for Traditional Chinese, label it as a device fallback.

## Colour and geometry estimates

These values are qualitative interpretation only:

- Main direction and name panels: white/light neutral face with dark text,
  or white text on a saturated field.
- Line context: use line-colour context only where a real station photograph
  establishes it. Do not assume all stations share a network-wide line
  panel colour.
- Entrance/exit panels: retain high contrast and add a dedicated letter block;
  no official background value is claimed.
- Outdoor and indoor materials: do not infer substrate, reflectivity,
  extrusion depth or fabrication tolerances from a photograph.

Provisional layout ratios for a Sign Maker preview:

| Variant | Estimated proportion | Type/spacing convention |
|---|---:|---|
| Entrance / exit | 1.8–2.6 wide | Letter 35–45% of panel height; 8–12% inset |
| Platform name | 2.5–4.5 wide | Chinese and English on separate lines; 1.1–1.35× Chinese-to-English size ratio |
| Direction | 3.0–6.0 wide | 10–15% arrow zone; 6–10% text inset; generous destination row separation |
| Exit letter | 1.2–2.2 wide | Single oversized letter; secondary destinations at 35–55% of letter size |

These are deliberately broad estimates. They must not be presented as MTR
dimensions. Real station variants may differ.

## Real-station photograph evidence

The following Commons file pages were identified as openly licensed candidates.
The environment could not load Commons directly on 1 January 2027, so the
authors, licences and dates below are **indexed-metadata findings**, not
revalidated against the page HTML. Follow the exact file page and confirm the
current license before reuse or adaptation.

| Station / subject | Exact Commons URL | Author | Photograph date | Indexed licence |
|---|---|---|---|---|
| Ho Man Tin — entrance and exit B2 | [Entrance and exit B2 of Ho Man Tin Station](https://commons.wikimedia.org/wiki/File:Entrance_and_exit_B2_of_Ho_Man_Tin_Station.jpg) | Exploringlife / Prosperity Horizons | 23 June 2016 | CC BY-SA 4.0 |
| Admiralty — exit E | [MTR ADM Exit E New](https://commons.wikimedia.org/wiki/File:MTR_ADM_Exit_E_New.JPG) | Thomsonlee | 28 December 2016 | CC BY-SA 2.0 |
| Central — exit guide | [MTR CEN (16)](https://commons.wikimedia.org/wiki/File:MTR_CEN_(16).JPG) | Hokachung | 1 May 2009 | CC BY 3.0 |
| Central — Island/Tsuen Wan directional signs and service context | [MTR Central Station signs ISL, TWL, customer service](https://commons.wikimedia.org/wiki/File:MTR_Central_Station_signs_ISL,_TWL,_customer_service.jpg) | Ytx21cn | 16 December 2018 | CC BY-SA 4.0 |
| To Kwa Wan — platform 1 | [Platform 1, To Kwa Wan Station, MTR 20210612](https://commons.wikimedia.org/wiki/File:Platform_1,_To_Kwa_Wan_Station,_MTR_20210612.jpg) | Tim Wu | 12 June 2021 | CC BY-SA 4.0 |

Usage notes:

- Attribution is required for these photographs. CC BY-SA adaptations also
  require share-alike treatment for the adaptation as a whole.
- Photographs establish visual context only. They are not copied into the
  renderer and are not permission to reproduce a sign, logo or font.
- File-page metadata can change. Re-check date, author and licence at download
  time.
- One candidate, **Po Lam platform name sign**, was found only as an indexed
  filename. It is not listed here as verified evidence because author and
  licence could not be confirmed.

## Operator sources and follow-up

The following candidate URLs could not be resolved or verified:

- [MTR calligraphy / corporate publications](https://www.mtr.com.hk/en/corporate/publications/mtr-calligraphy.html)
- [MTR system map](https://www.mtr.com.hk/en/customer/services/system_map.html)
- [MTR station layout](https://www.mtr.com.hk/en/customer/services/station_layout.html)

They are not evidence that a standard exists or that the pages contain signage
guidelines. Follow-up should seek:

1. A first-party corporate identity or wayfinding manual.
2. PDF/vector sign drawings with line, panel and grid dimensions.
3. Current station layout pages for Central, Admiralty, Ho Man Tin and
   To Kwa Wan.
4. Lettered-exit and interchange sign examples from at least three stations.
5. Official guidance on station name capitalization and Traditional Chinese
   / English spacing.

## Sign Maker integration contract

The Sign Maker should expose the following optional fields for Hong Kong:

```text
stationEn
stationZh
exit
platform
destinationEn[]
destinationZh[]
interchange[]
direction
lineKey
variant: entrance | platform | direction | interchange | exit
```

Required behavior:

- Render `stationZh` and `stationEn` as separate editable inputs.
- Do not invent `stationZh` from an English name.
- Render exit letters as an isolated identifier, not as ordinary text.
- Render arrows from an explicit `direction` field, not as a text character.
- Keep destinations as separate items so that row order remains editable.
- Label every station example by its real station and evidence status.
- Use open fallbacks only: MetroSong TC 600 for Traditional Chinese and
  redistributable sans faces for Latin text.
- Keep dimensions and colors explicitly marked as estimates in UI text.

This document is the integration specification. No shared, demo or public
catalog files are changed by this research-only deliverable.

## Gaps and confidence

- **Accessible operator documentation:** none verified.
- **Exact official typeface:** inaccessible; no proprietary identification is made.
- **Exact official colours:** inaccessible; no fabrication values are supplied.
- **Exact dimensions/clearances:** inaccessible; only broad proportional estimates.
- **Platform station-name treatment:** moderate confidence from candidate
  platform photography, but no verified station-wide standard.
- **Street entrance treatment:** moderate confidence from exit photographs;
  variant and placement are station-specific.
- **Destination/interchange panels:** low to medium confidence; a dedicated
  licensed photograph and operator diagram are still needed.
- **Lettered exits:** moderate confidence from Admiralty and Central candidates.
- **Currentness:** photograph dates range from 2009 to 2021; later refurbs may
  differ. No source is assumed to represent the 2027 network-wide standard.

## Branch and revision

- Branch: `copilot/research-hong-kong-mtr-signs`
- Repository revision checked: `28b52d0`
- Research commit: `9de66837f892`
