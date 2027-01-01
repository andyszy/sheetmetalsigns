# New York City Subway signage

Research for a future, editable Sign Maker treatment. This is NYC-specific evidence,
not a claim that every station has one uniform sign family. The 1970 NYCTA manual is
a valuable design standard, but current installations mix its system with later
replacements, station-specific architecture, and older signs. No MTA-wide current
construction manual was located in this research.

**Research date:** 2027-01-01. The manual and operator material below are cited for
their documented claims. Photo descriptions are installation-specific, not proof of
a network-wide rule; the images themselves could not be visually reviewed here.

## Evidence and design findings

### Typography and reproduction

The 1970 NYCTA *Graphic Standards Manual*, credited to Unimark International, names
**Standard Medium** in its sign-type specifications and lays out consistent type
sizes, spacing, and leading. Later MTA material credits Unimark's 1970s system and
says it is still in use, but this does not establish that every contemporary sign
uses the same production face or weight. The MTA material found here does not publish
a current redistributable font file or a complete contemporary font specification.
[1][2]

As secondary context, the New York Transit Museum's Helvetica publication describes
contemporary station names, directions, and instructions as white-on-black Helvetica.
That is useful identification of the familiar current look, not an MTA font license
or a system-wide technical spec. [11]

In this repository, `src/transit.ts` currently selects the system-font stack
`Helvetica, "Helvetica Neue", Arial, sans-serif` at weight 700 for `nyc`. If a
redistributable deterministic face is needed later, **Arimo 700** is already
bundled under OFL 1.1 (`FONTS.md`); it is an approximation, not an MTA-approved
typeface or a claim of exact letterform matching. Do not copy or bundle a proprietary
MTA/NYCTA font. [3]

### Route identifiers, color, and contrast

The NYCTA manual specifies service identifiers as white letters or numbers on
colored discs, arranged alphabetically for letters and then numerically for numbers.
The current map groups routes by shared trunk/service family (for example, 1/2/3,
4/5/6, A/C/E, and N/Q/R/W); the complete service and colors can change, and shuttles
are exceptions. Use the current MTA map as the source for route membership rather
than treating a route's color as an immutable line identity. The MTA rider guide
likewise says color denotes a Manhattan trunk line, not an identical service; it
describes Uptown as generally northbound and Downtown as generally southbound in
Manhattan. Keep the route letter/number and direction as explicit data, not inferred
from color alone. [4][9]

The manual's high-contrast black/white sign fields and colored service identifiers
are stronger evidence than any precise screen color. The scanned swatches and
photographs are not calibrated color references: do not infer official RGB/HEX
values from them. The 1970 manual also calls for reversed white-on-gray type on
side-railing signs and a black panel above exit steps. It gives letters and numerals
two spacing units on each side in the relevant sign layouts. These are documented
specifications from that manual, not a promise that current replacement signs match.
No measured luminance, reflectance, or WCAG contrast values are available here;
photographic exposure, glare, and sign lighting prevent reliable measurements. The
MTA's Subway, SIR & ADA color sheet cautions against white knockout type on yellow.
Its indexed excerpt did not reliably map all listed digital values to routes, so
verify the full sheet before using its colors; in particular, don't apply the
manual's historical white-on-color rule mechanically to yellow. [1][10]

### Sign family, hierarchy, and layout

The manual treats entrance/railing, station-identification, train-direction,
transfer, and exit information as parts of one coordinated system. Railing signs
include the station name and service discs; where an entrance serves trains in only
one direction, the sign may also state that direction. Directional signs use
destination copy and arrows; transfer and exit signs should remain distinct tasks,
not be collapsed into a station-name panel. The manual's modular panel widths are
1, 2, 4, or 8 feet by 1 foot high, with spacing and leading rules specified
separately. These are historical design dimensions, not measured dimensions for
every present-day sign. [1]

The MTA's current public description of the system points back to the Unimark
standards, while a 2025 Commons photograph describes the 51st Street entrance as
an Art Deco entrance with signage updated to newer, simplified standards. This is
a useful example of the distinction: modern wayfinding can be installed within a
historic station envelope, without making the architectural entrance itself a
template for every station. [2][5]

Station-name mosaics and tile lettering belong to a different layer from replaceable
wayfinding panels and route identifiers. The Library of Congress documents a
Bleecker Street faience name tablet and separately summarizes the history of NYC
subway station mosaics. For maker data, treat each as site-specific context; don't
convert mosaic artwork or distinctive lettering into a reusable font or draw it as
generic NYC signage. The MTA's manual and current page support the system-design
lineage, but this research did not find an open, current MTA catalog that inventories
each surviving mosaic or dates its replacement. Commons descriptions of platform
photographs are only location-level context; the images were not directly inspectable
during this research. [1][2][6][7][12]

### Arrows, spacing, and editable copy

Keep a destination, its direction, and its route set together in the editable data;
use an arrow only when the sign's intended physical direction is known. The manual
describes historical directional signs as arrow(s), direction text, then service
discs; its transfer examples use an arrow, “TRANSFER,” then service discs. This is
useful content hierarchy for an editable composition, not verified current MTA
copy/order. The manual provides spacing/leading rules, but this research did not
establish a single measurable arrow shape or spacing ratio for current installations.
Do not imitate a particular sign's exact arrow drawing or fabricate measurements
from an uncalibrated photograph. [1]

The following are useful **editable content examples**, not verbatim transcriptions
of particular installed signs. Station and normal route endpoints are real; wording,
line breaks, and arrows are proposed for a future composition. Check current MTA
service notices before treating any route as live service.

| Station / routes | Directional content example | Use |
| --- | --- | --- |
| `86 ST` / `1` | `Uptown` → `Van Cortlandt Park–242 St`; `Downtown` → `South Ferry` | Separate platform/direction records; don't join both destinations into one platform sign. |
| `TIMES SQ–42 ST` / `7` | `Queens-bound` → `Flushing–Main St`; `Manhattan-bound` → `34 St–Hudson Yards` | Shows why the destination should remain editable independently from the route marker. |
| `14 ST–UNION SQ` / `L N Q R W 4 5 6` | `TRANSFER` plus a selectable route list; add a passage arrow only for a verified corridor | A station-complex transfer example; keep individual routes and platform directions distinct. The list follows the manual's letters-before-numbers ordering. |

Use the text of service identifiers as editable data, not a pasted MTA map or logo.
Before implementation, validate route lists, termini, and service labels against
the current MTA map and service status. The station examples are not endorsements,
official sign copy, or a claim that the MTA uses these exact labels at these places.

## Photo references

These are linked as research evidence, not bundled or embedded. Author and license
are reported in Commons file-page metadata surfaced in indexed results; access date
is 2027-01-01. The Commons pages/images could not be retrieved directly here, so
their visual contents have not been independently inspected. Treat these as
photo candidates pending direct visual review before relying on them for any
particular sign detail.
The license on a photograph does not grant rights to separately reproduce an MTA
logo, map, font, or other protected work visible in it.

| What it documents | Photo / page | Author | License |
| --- | --- | --- | --- |
| 51st Street IRT entrance; Commons describes the entrance as Art Deco and the signage as updated to newer, simplified standards (2025). | [File:51entrance.jpg](https://commons.wikimedia.org/wiki/File:51entrance.jpg) | TFSyndicate | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Candidate station-sign reference based on the file title only; visible sign content still needs checking. | [File:42nd Street GCT Sign; IRT Tunnels.JPG](https://commons.wikimedia.org/wiki/File:42nd_Street_GCT_Sign;_IRT_Tunnels.JPG) | DanTD | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Candidate northbound exit/underpass reference; indexed description does not establish its usefulness for sign detail. | [File:IND Dyckman Street Northbound Exit.jpg](https://commons.wikimedia.org/wiki/File:IND_Dyckman_Street_Northbound_Exit.jpg) | GeneralPunger | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Southbound platform at Liberty Avenue on the IND Fulton Street Line; a platform/finish reference, not a current MTA standard (2021). | [File:IND Fulton Liberty Avenue Southbound Platform.jpg](https://commons.wikimedia.org/wiki/File:IND_Fulton_Liberty_Avenue_Southbound_Platform.jpg) | GeneralPunger | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Flushing line platform at Grand Central–42 St; older platform context (photographed 2005, so not evidence of present-day sign condition). | [File:NYCSub 7 Grand Central.jpg](https://commons.wikimedia.org/wiki/File:NYCSub_7_Grand_Central.jpg) | Daniel Schwen | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

## Sources and limits

1. New York City Transit Authority, *Graphic Standards Manual*, Unimark International,
   1970. Primary manual scan/OCR hosted by Internet Archive (not an MTA-hosted
   download): [item page](https://archive.org/details/nycta-gs-manual) ·
   [manual OCR](https://archive.org/download/nycta-gs-manual/NYCTA%20GS%20Manual_djvu.txt).
   Accessed 2027-01-01. Consult the manual for the type specification, service-disc
   ordering, modular panels, station/railing signs, and black/white/gray treatments.
   The scan is evidence, not a license to reproduce its illustrations.
2. MTA Arts & Design, [“The Subway: Design for a Modern Icon”](https://www.mta.info/agency/arts-design/collection/subway-design-for-modern-icon).
   Accessed 2027-01-01. Official operator account of the Unimark system and its
   continuing use; not a current construction specification.
3. Repository references: [`src/transit.ts`](../../src/transit.ts) and
   [`FONTS.md`](../../FONTS.md), accessed 2027-01-01. The project files document its
   existing NYC font stack and the bundled, licensed typefaces.
4. MTA, [Maps](https://www.mta.info/maps) and [Subway line text maps](https://www.mta.info/maps/subway-line-maps).
   Accessed 2027-01-01. Use the current MTA map/service information for route
   groupings, stops, and transfers; no map artwork is reproduced here.
5. TFSyndicate, [File:51entrance.jpg](https://commons.wikimedia.org/wiki/File:51entrance.jpg),
   Wikimedia Commons, CC BY-SA 4.0. Accessed 2027-01-01. Image-specific observation;
   not a survey of other entrances.
6. DanTD, [File:42nd Street GCT Sign; IRT Tunnels.JPG](https://commons.wikimedia.org/wiki/File:42nd_Street_GCT_Sign;_IRT_Tunnels.JPG),
   Wikimedia Commons, CC BY-SA 3.0. Accessed 2027-01-01. Candidate sign reference;
   verify visible content before using as evidence.
7. GeneralPunger, [File:IND Fulton Liberty Avenue Southbound Platform.jpg](https://commons.wikimedia.org/wiki/File:IND_Fulton_Liberty_Avenue_Southbound_Platform.jpg),
   Wikimedia Commons, CC BY-SA 4.0. Accessed 2027-01-01. Platform and finish
   context at one Brooklyn station.
8. Daniel Schwen, [File:NYCSub 7 Grand Central.jpg](https://commons.wikimedia.org/wiki/File:NYCSub_7_Grand_Central.jpg),
   Wikimedia Commons, CC BY-SA 3.0. Photograph dated 2005; accessed 2027-01-01.
   Historical platform context only.
9. MTA, [Riding the Subway](https://staging.mta.info/guides/riding-the-subway).
   Accessed 2027-01-01 through an indexed excerpt. It distinguishes Manhattan trunk
   color from individual service and explains Uptown/Downtown orientation; verify
   the live rider guide before relying on current wording.
10. MTA, [Subway, SIR & ADA color sheet](https://www.mta.info/document/168976).
    Accessed 2027-01-01 through an indexed excerpt. The sheet warns against white
    knockout type on yellow; its full route-to-color mapping was not verified here.
11. New York Transit Museum, [Helvetica](https://shop.nytransitmuseum.org/products/book-helvetica).
    Accessed 2027-01-01 through an indexed excerpt. Secondary context for the
    familiar current white-on-black Helvetica appearance; not an MTA license/spec.
12. Library of Congress, [Bleecker Street faience name tablet](https://www.loc.gov/resource/hhh.ny0387.photos/?sp=44)
    and [history of NYC elevated rail and subway lines](https://blogs.loc.gov/maps/2022/05/what-goes-up-must-come-down-a-brief-history-of-new-york-citys-elevated-rail-and-subway-lines/).
    Accessed 2027-01-01 through indexed results. Historic station-specific mosaic
    context, not a system-wide sign standard.
13. GeneralPunger, [File:IND Dyckman Street Northbound Exit.jpg](https://commons.wikimedia.org/wiki/File:IND_Dyckman_Street_Northbound_Exit.jpg),
    Wikimedia Commons, CC BY-SA 4.0 according to an indexed excerpt; accessed
    2027-01-01. Verify the live file metadata and image before reuse.

**Gaps:** no accessible, current, system-wide MTA sign-construction manual or
complete public inventory of installed sign variants was found. The 1970 manual is
historical, and surviving stations include layered installations. Current service
patterns and route groupings change. Photo colors and apparent type weights are
observations only; no colorimetric or physical-spacing measurements were made.
The MTA and Commons pages were available through indexed search results, but direct
page retrieval was blocked in this research environment. Photo candidates therefore
need a visual suitability check before downstream use. The document deliberately
excludes MTA marks, route-bullet artwork, closed maps, font files, mosaic art, and
non-open photographs.
