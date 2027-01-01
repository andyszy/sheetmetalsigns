# London Underground transit signage research

Research date: 2027-01-01. Scope: documented evidence for a future
SheetMetalSigns and Sign Maker transit expansion. This is a renderer
research note, not an official TfL specification or fabrication guide.

## Summary

The primary London Underground directional system uses a restricted
New Johnston / Johnston 100-family face in mixed case, dark blue lettering
on Underground white panels, and yellow lettering on a black patch for
“Way out” signs. A 2.5 m standard panel is described in the TfL signage
manual. The roundel is the key station-entrance and platform identifier,
but it is registered TfL/IP and is not safe to redraw or redistribute as
branding. The open-source renderer should use generic bold/gothic forms,
separate brand marks, and a data model—not the Johnston files or a copy of
the Tube map.

## Primary TfL sources

| Evidence | Source | Checked |
| --- | --- | --- |
| London Underground signs manual: New Johnston Medium, mixed-case direction lettering, standard type sizes, panel and symbol rules | [LU Signs Manual (FOI copy)](https://foi.tfl.gov.uk/FOI-0092-2526/lu-signs-manual.pdf) and the historical [TfL-hosted PDF](http://content.tfl.gov.uk/lu-signs-manual.pdf) | 2027-01-01 |
| Line Diagram Standard: Johnston 100 Medium and route/diagram construction units | [TfL Line Diagram Standard, issue 4](https://content.tfl.gov.uk/tfl-line-diagram-standard.pdf) | 2027-01-01 |
| Official standards catalogue | [TfL Design Standards](https://tfl.gov.uk/info-for/suppliers-and-contractors/design-standards) | 2027-01-01 |
| Corporate typeface, weights, headings/body copy and basic elements | [TfL Basic Elements Standard, issue 08](https://tfl.gov.uk/cdn/static/cms/documents/tfl-basic-elements-standards-issue-08.pdf) | 2027-01-01 |
| Typeface/licensing application | [TfL font requests](https://tfl.gov.uk/info-for/business-and-advertisers/font-requests) and [Johnston 100 licence request](https://tfl.gov.uk/forms/12405.aspx) | 2027-01-01 |
| Corporate, line and route colours | [TfL Colour Standard](https://content.tfl.gov.uk/tfl-colour-standard.pdf) | 2027-01-01 |
| Interchange, platform confirmation, exit and lift wayfinding principles | [TfL Interchange Signs Standard](https://tfl.gov.uk/cdn/static/cms/documents/tfl-interchange-signs-standard.pdf) | 2027-01-01 |
| Brand-IP licence and use restrictions | [Using TfL brand IP](https://tfl.gov.uk/info-for/suppliers-and-contractors/using-tfl-brand-ip), [third-party brand-IP guidance](https://tfl.gov.uk/cdn/static/cms/documents/tfl-ip-guidance.pdf), and [2026 guidance document](https://tfl.gov.uk/cdn/static/cms/documents/tfl-ip-guidance-doc.pdf) | 2027-01-01 |
| TfL text legibility, mixed case and contrast | [TfL Text Legibility Standard, issue 03](https://content.tfl.gov.uk/tfl-text-legibility-standard-issue03.pdf) | 2027-01-01 |

The signs manual is the strongest primary evidence for wayfinding geometry.
The interchange document is a wayfinding principles standard, not a complete
station-by-station sign schedule. It distinguishes suspended platform
confirmation signs, platform-number signs, line diagrams, exit guides and
separate-station/network indicators.

## Typeface and text rules

- Primary sign face: New Johnston Medium for directional signage. The
  corporate modern face is Johnston 100; TfL states it is exclusive and
  requires third-party application/licensing.
- Directional lettering is mixed upper and lower case, for example
  “Way out” rather than “WAY OUT”. It is dark blue on a white panel.
- The Basic Elements Standard states Johnston 100 Medium for headings.
  Johnston 100 Light is specified for 12 pt and below; Johnston 100 Regular
  for copy above 12 pt.
- The Text Legibility Standard requires mixed case rather than all caps,
  ragged-right rather than justified or right-ranged text, and a contrast
  ratio of 4.5:1 for normal text and 3:1 for large text (AA).
- The signs manual defines eight standard directional type sizes
  (A+ through G). Measured values shown below are the manual’s cap height,
  x-height and margin columns; proportions are displayed in millimetres.

| Size | Cap height | X-height | Margin |
| ---: | ---: | ---: | ---: |
| A+ | 206 mm | 150 mm | 450 mm |
| A | 166 mm | 120 mm | 300 mm |
| B | 110 mm | 80 mm | 200 mm |
| C | 83 mm | 60 mm | 150 mm |
| D | 55 mm | 40 mm | 100 mm |
| E | 41 mm | 30 mm | 75 mm |
| F | 28 mm | 20 mm | 50 mm |
| G | 21 mm | 15 mm | 38 mm |

These are fabrication/drawing values, not a rule that every digital sign
must use the exact height. They are useful for preserving relative spacing.
Some table labels in the source are OCR-sensitive; verify the source PDF
before use as a dimensioned design file.

## Open substitutions and weight choices

Do not redistribute Johnston 100 or New Johnston. Use only installed
redistributable alternatives already present in this repository or a similar
open substitute:

| Intended use | Existing repository option | Licence status | Restriction |
| --- | --- | --- | --- |
| General bold sans station/direction text | Arimo Bold | OFL | Approximation only; not Johnston |
| Condensed direction text in a preview | Archivo Narrow 700 or Barlow Condensed 600 | OFL | Approximation only; derive layout, do not claim official type |
| Compact display text | DINish 600 or Oswald 600/700 | OFL | Approximation only |
| Geometric bold transit-style text | Overpass 600 or Daikonic Transit Sans | OFL | Daikonic is separately attributed; neither is Johnston |
| Johnston-like geometric fallback | [Cabin](https://github.com/google/fonts/tree/main/ofl/cabin) or [Jost](https://github.com/google/fonts/tree/main/ofl/jost) | SIL OFL 1.1 | External redistributable alternatives; verify the exact upstream files and licences before bundling |
| Display-style approximation | [Hammersmith One](https://github.com/google/fonts/tree/main/ofl/hammersmithone) | SIL OFL 1.1 | Display-oriented approximation, not TfL-approved |
| Johnston-derived research source | [Railway font OFL text](https://github.com/laird/traintracker/blob/c0a875571a1d8a818938eb6e5c32d8e0723e9a/fonts/OFL-railway.txt) | SIL OFL 1.1 | Record as a non-approved approximation only; verify the exact upstream provenance |

The existing `FONTS.md` is the inventory of provenance and exact license
files. Future renderer integration should declare “TfL-inspired” or
“unofficial” and never imply licensed brand use.

## Sign classes and layout

### Street entrance / station identification

- The roundel is the characteristic entrance and platform station marker.
- A station name should sit beside or below the mode/device roundel on a
  separately defined panel; there is no evidence in this note for copying a
  fixed universal entrance plate.
- The roundel is not to be represented by a circle/bar path reconstructed
  from the brand. For an open-source demo, use an optional neutral
  “roundel placeholder” and require a licensed asset or text-only fallback.
- TfL Basic Elements: minimum mark width is 32 mm. This value is for the
  mark itself and may not establish the dimensions of an entrance sign.

### Platform station name

- New Johnston Medium mixed-case station names are the conventional
  directional/wayfinding presentation.
- A platform sign may contain the station name, an adjacent roundel, a
  line/branch name or a route/destination.
- Preserve station name spelling and official casing. “St. John's Wood”,
  “King’s Cross St. Pancras” and “Earl’s Court” are examples of real names,
  not casing rules.
- Do not infer one fixed width or height from a photograph. The signs
  manual’s type-size sequence is better evidence for relative hierarchy.

### Direction to line or destination

- Underground dark blue text on an Underground white panel.
- Mixed case, e.g. `Northbound`, `Southbound`, `via ...`, or a destination
  name. The exact sign copy must be checked for the real station and travel
  direction.
- Arrows belong in the sign data, not inside a protected typeface. Where
  there is a pictogram, it should be opposite the arrow.
- The signs manual gives these pictogram proportions: 0.75 × x-height
  between symbol and text; symbol height 1.25 × cap height, centred on the
  cap height; symbol length no longer than 2.5 × x-height.
- Standard panel runs of 2.5 m are established, with special infill panels
  at the ends. This is a layout relationship, not a requirement for the
  renderer to hard-code 2.5 m.

### “Way out” / exit

- “Way out” text is a mixed-case phrase, in Underground yellow on an
  Underground black patch. The surrounding exit panel may remain white and
  dark blue.
- A template illustration in the signs manual has an approximately 980:240
  (4.083:1) width-to-height proportion. This is a manual template proportion,
  not a claim that every station panel uses the same physical dimensions.
- The manual uses a 5:4 construction box for cardinal arrows and a separate
  square construction for diagonal arrows. Arrow artwork must be
  independently drawn and not copied from the manual.
- A running-man/exit pictogram is separately protected and/or standardised;
  use an original simple direction glyph in a demo rather than tracing or
  bundling TfL artwork.
- Exact arrows and destination/exit names vary by decision point.

### Line diagrams and diagrams on signs

The TfL Line Diagram Standard specifies Johnston 100 Medium and uses
station-name x-height (`x`) as the construction unit. It defines route
thickness as `1x`, station ticks as `0.66x` square, parallel strokes as
`0.33x`, 45°/90° turns, `3x` inner radius, open-centre black interchange
circles, flags beneath circles, and arrowheads where lines leave the
diagram. This standard applies to diagrams, not automatically to all
physical station signs.

### Interchange

- The interchange standard calls for a destination at the relevant decision
  point, with platform confirmation close to the entry point, a platform
  number or direction for constrained space, and a nearby line diagram.
- Interchange signs should show the next mode/line and onward destination
  clearly. Separate stations may use a station name and network symbol.
- Exit guides need an exit name or number and an orientation-consistent map.
  TfL notes north-up maps for enclosed station areas and heads-up maps outside.
- Do not use TfL’s Tube map or a closed derivative. Implement an editable
  textual interchange list or a separately licensed/local schematic.

## Colours

Use TfL official values only when an integration has a licence/approved use.
The following are common sRGB approximations for the traditional mode
identities and are not substitutes for the current Colour Standard’s Pantone,
CMYK, RGB and NCS references:

| Identity | Approximate RGB |
| --- | --- |
| Underground dark blue / corporate blue | `#0019A8` |
| Underground white | `#FFFFFF` |
| Black / Northern line | `#000000` |
| Way-out yellow | `#FFD300` |
| Bakerloo | `#B36305` |
| Central | `#E32017` |
| Circle | `#FFD300` |
| District | `#00782A` |
| Hammersmith & City | `#F3A9BB` |
| Jubilee | `#A0A5A9` |
| Metropolitan | `#9B0056` |
| Piccadilly | `#003688` |
| Victoria | `#0098D4` |
| Waterloo & City | `#95CDBA` |

The line colours do not by themselves grant brand permission. In particular,
new names for Overground lines and other modes may use different, explicit
corporate identities from the latest Colour Standard. Verify values and
permission for the exact date and medium; the 2025/2026 standards remain
controlled source documents.

## Openly licensed photographic evidence

These are evidence references only. Do not copy the photographs into the
renderer, trace branding, or use them as a stand-in for the official signs.
Always preserve the attribution and share-alike obligations where applicable.

| Station/sign | Exact URL | Photographer/author | Licence | Evidence |
| --- | --- | --- | --- | --- |
| Wembley Park, roundel | [Wikimedia Commons: Wembley Park stn roundel.JPG](https://commons.wikimedia.org/wiki/File:Wembley_Park_stn_roundel.JPG) | Sunil060902 | CC BY-SA 3.0; the file page also records GFDL 1.2 or later | Entrance/platform roundel context |
| Queensway, roundel | [Wikimedia Commons: Queensway station roundel.JPG](https://commons.wikimedia.org/wiki/File:Queensway_station_roundel.JPG) | Sunil060902 | CC BY-SA 3.0 Unported | Roundel/station-name context |
| Piccadilly Circus, Way Out | [Wikimedia Commons: Piccadilly Circus Tube; Way Out sign.jpg](https://commons.wikimedia.org/wiki/File:Piccadilly_Circus_Tube;_Way_Out_sign.jpg) | Juntung Wu | GFDL 1.2; the Commons migration category may record CC BY-SA 3.0-migrated | Black/yellow “Way Out” context |
| Brixton entrance | [Wikimedia Commons: Brixton tube station entrance.JPG](https://commons.wikimedia.org/wiki/File:Brixton_tube_station_entrance.JPG) | Sunil060902 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Photograph dated 2008-08-21; entrance context |
| Stratford signage collage | [Wikimedia Commons: Stratford station signage.jpg](https://commons.wikimedia.org/wiki/File:Stratford_station_signage.jpg) | Sunil060902 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Photograph/creation dated 2008-08-11; platform/interchange context |
| London Bridge Underground entrance | [Wikimedia Commons: London Bridge station concourse - London Underground entrance.jpg](https://commons.wikimedia.org/wiki/File:London_Bridge_station_concourse_-_London_Underground_entrance.jpg) | Rexogamer | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Photograph dated 2023-02-02; entrance/concourse context |
| Piccadilly Circus entrance | [Wikimedia Commons: Eingang zur London Underground am Piccadilly Circus.jpg](https://commons.wikimedia.org/wiki/File:Eingang_zur_London_Underground_am_Piccadilly_Circus.jpg) | Martin Dunst | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Entrance context; photo date unresolved |
| Liverpool Street empty platform | [Wikimedia Commons: Empty-Platform-LivStStn-P1650756 (50730252013).jpg](https://commons.wikimedia.org/wiki/File:Empty-Platform-LivStStn-P1650756_%2850730252013%29.jpg) | citytransportinfo | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Platform context; photo date unresolved |
| 2009 Stock at platform | [Wikimedia Commons: London Underground 2009 Stock front.jpg](https://commons.wikimedia.org/wiki/File:London_Underground_2009_Stock_front.jpg) | Tom Page | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | Platform/train context; photo date unresolved |
| London Underground signs category | [Wikimedia Commons category](https://commons.wikimedia.org/wiki/Category:London_Underground_signs) | Multiple authors; individual attribution required | Mixed; per-file licences | Discovery index only |
| Way Out signs category | [Wikimedia Commons category](https://commons.wikimedia.org/wiki/Category:Way_Out_signs_on_the_London_Underground) | Multiple authors; individual attribution required | Mixed; per-file licences | Discovery index only |

The author/licence fields above are corroborated by Commons file/category
metadata visible in the research pass. Before reuse, open the exact file page
and verify both current upload history and license. Do not rely on category
membership alone.

## Editable example inputs

These examples are text/layout hypotheses for an open-source renderer. They
are not official station sign schedules.

```json
{
  "kind": "platform_name",
  "station": "Queensway",
  "panel": "independent-white",
  "text": "Queensway",
  "typeface": "Arimo Bold",
  "case": "mixed",
  "mark": "licensed-mark-required",
  "restrictions": ["no protected Johnston font", "no copied roundel"]
}
```

```json
{
  "kind": "platform_destination",
  "station": "Piccadilly Circus",
  "line": "Piccadilly",
  "direction": "Northbound",
  "destinations": ["Cockfosters"],
  "panel": "white",
  "textColour": "#0019A8",
  "lineColour": "#003688",
  "arrow": "right",
  "restrictions": ["destination and direction require station verification"]
}
```

```json
{
  "kind": "way_out",
  "station": "Piccadilly Circus",
  "text": "Way out",
  "panelColour": "#000000",
  "textColour": "#FFD300",
  "arrow": "left",
  "pictogram": "independent-direction-glyph",
  "restrictions": ["do not copy TfL running-man artwork"]
}
```

```json
{
  "kind": "interchange",
  "station": "Wembley Park",
  "entries": [
    {"line": "Metropolitan", "direction": "Northbound", "destinations": ["Amersham", "Uxbridge"]},
    {"line": "Jubilee", "direction": "Southbound", "destinations": ["Stratford"]}
  ],
  "panel": "white",
  "textColour": "#0019A8",
  "map": "closed-map-prohibited",
  "restrictions": ["verify destinations and travel direction at the real decision point"]
}
```

```json
{
  "kind": "street_entrance",
  "station": "Wembley Park",
  "text": "Station",
  "mark": "licensed-roundel-required",
  "fallback": "text-only",
  "restrictions": ["no unlicensed roundel", "no closed Tube map", "no official branding"]
}
```

## Licensing and open-renderer restrictions

1. **Johnston/New Johnston**: controlled TfL typeface IP. Do not bundle,
   subset, trace or substitute a commercial copy under an unofficial name.
2. **Roundel and logotypes**: registered trade marks and TfL brand IP.
   Third-party commercial/promotion use requires a licence; the guidance
   states that many uses are fixed-fee. An open renderer should omit marks
   unless separately licensed.
3. **Tube map**: use no closed map or derived route map. Build only original
   textual interchange data or obtain a separately cleared schematic.
4. **Sign artwork and running-man symbols**: independently drawn generic
   arrows/pictograms only; do not trace, reconstruct or redistribute standard
   protected artwork.
5. **Vintage posters/printed photography**: not evidence for free reuse.
   Verify each image’s separate rights.
6. **Colour names**: familiar line/brand colours do not create a licence.
   Controlled standards remain required for official reproductions.
7. **Open photographs**: attribution and share-alike terms apply to the
   photograph/derivatives. TfL IP may continue to apply to the depicted brand
   elements even when the photograph is licensed.

## Evidence gaps and unresolved items

- The LU signs manual has been recovered from an FOI copy and may contain
  OCR/scan errors. It should be checked against the latest current TfL
  maintained version before dimensioned implementation.
- Exact street-entrance dimensions, ring proportions and station-name panel
  sizes are not established in the sources available to this note.
- Real platform confirmations vary by station, era and accessibility
  alterations. The example destination lists are illustrative and were not
  verified by a current station page.
- The 2025/2026 mode/route brand palette, including new Overground names,
  should be copied only from the current primary PDF.
- The public listings checked do not state publication dates for the Signs
  Manual or Line Diagram Standard. The TfL Colour Standard issue 11 is dated
  August 2026; its issue/history metadata should be checked directly before
  values are frozen.
- No confidently sourced modern Commons photograph dedicated specifically
  to a TfL “Way out” or directional sign was established in the follow-up
  evidence pass. Use the primary signs manual for that geometry.
- Wikimedia search categories are discovery sources, not proof of individual
  reuse rights. Each exact file page must be verified.
- “New Johnston Medium” and “Johnston 100” are related but not established
  here as identical files or naming aliases.
- This note does not provide exact manufactured panel sizes for every sign
  class, minimum viewing distances, reflective material specifications or
  accessibility tactile provisions.

## Integration recommendation

Add an unofficial `london-underground` renderer style only after a separate
implementation stage that supplies generic OFL typefaces, editable text,
optional licensed mark slots, and original arrows. Do not put photos,
protected branding or maps into the shared library. The first demo inputs
should be text-only station names and wayfinding phrases with a clear
“approximation / unofficial” label.

## Repository status

- Branch: `copilot/research-london-underground-signs`
- Branch revision before this documentation update: `1ffa0d0`
