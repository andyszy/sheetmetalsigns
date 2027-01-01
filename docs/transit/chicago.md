# Chicago CTA rail signs: research and handoff

**Research date:** 1 January 2027  
**Scope:** Chicago CTA rail signage only. This is a source-led handoff for future Sign Maker integration, not a finished transcription or fabrication specification.

## Evidence status

Network access to CTA and Wikimedia Commons pages failed during this research. The CTA and photo details below came from search-index excerpts and returned source metadata, not direct inspection of the pages or images. Treat those details as leads, not verified sign transcriptions. Text marked *candidate* is editable preview copy; it must not be presented as text observed on a local sign.

| Topic | What the available evidence supports | Confidence and outstanding check |
| --- | --- | --- |
| Roosevelt station identity | CTA’s station-page result is titled “Roosevelt (Red, Orange & Green Lines) Station Information”; its excerpt describes the station as “Elevated and Subway” and gives 1167 S. State St. | Medium for CTA’s station description; it distinguishes elevated and subway service, but does not establish how either street entrance is signed. Open the CTA page and inspect each entrance before transcription. |
| Roosevelt entrance wording | A secondary description says a hanging sign includes “Roosevelt” and “Museum Campus,” with a columns logo, red squares and a gray center. | Low: source is The SubwayNut, not CTA, and neither its page nor image was directly inspected. Do not assign this appearance to the street stair or elevated entry without a dated photo of that specific approach. |
| Red Line direction names | A route-listing result uses “Towards Howard” and “Towards 95th/Dan Ryan.” | Low for local sign copy: this is route prose, not a verified platform sign. Keep `Howard` and `95th/Dan Ryan` as candidate destination text only. |
| Transfers and exits | The Roosevelt station title associates Red, Orange and Green service. | Does not establish transfer-arrow wording, free-transfer directions, exit labels, street names, or arrow orientation. These remain unverified. |
| Cermak and Green Line variants | Candidate CTA station labels for verification are `Cermak-Chinatown` (Red) and `Cermak-McCormick Place` (Green). Green Line destination candidates include `Harlem/Lake`, `Cottage Grove` and `Ashland/63rd`. | These are working names to check against the live CTA map, which could not be opened. No local Cermak sign wording or Green Line destination sign was inspected. Do not merge the Cermak station labels or infer a shared entrance. |
| Typeface | No official CTA source confirming the face or weight used on these signs was accessible. | Unknown. The project’s current Chicago transit helper uses a local `Helvetica`, `Helvetica Neue`, Arial, sans-serif stack with weight 700 and distributes no Helvetica files (`src/transit.ts`). That is an implementation fallback, not evidence that CTA signs use those exact fonts or weights. |
| Color, arrows, spacing and dimensions | No sign image was directly inspected and no local sign standard was accessible. | Unknown. Do not treat route-map colors as panel colors, infer arrow conventions, or claim physical dimensions or proportions. Obtain measured references or label any future pixel-derived ratios as estimates. |

## Editable example records

These are content records for the demo coordinator to adapt to the existing platform and station-board examples. They are **not** the repository’s street-sign `Sign` schema and do not define a renderer API. `null` means intentionally unspecified pending sign-photo verification.

```json
[
  {
    "id": "roosevelt-street-stair-entry",
    "location": "Roosevelt",
    "sign_context": "street or stair entrance",
    "text_candidate": "Roosevelt",
    "service_candidates": ["Red"],
    "arrow": null,
    "evidence_note": "Working assignment to the subway/Red Line entrance; CTA page and exact street-stair sign not verified."
  },
  {
    "id": "roosevelt-elevated-entry",
    "location": "Roosevelt",
    "sign_context": "elevated station entry",
    "text_candidate": "Roosevelt",
    "secondary_text_candidate": "Museum Campus",
    "service_candidates": ["Orange", "Green"],
    "arrow": null,
    "evidence_note": "Working assignment to the elevated Orange/Green station. Museum Campus wording and described layout are secondary-source leads only; do not treat as transcribed."
  },
  {
    "id": "roosevelt-red-howard",
    "location": "Roosevelt",
    "sign_context": "Red Line platform direction",
    "destination_candidate": "Howard",
    "direction_prefix_candidate": "Towards",
    "arrow": null,
    "evidence_note": "Route-listing wording, not verified platform-sign copy."
  },
  {
    "id": "roosevelt-red-95th",
    "location": "Roosevelt",
    "sign_context": "Red Line platform direction",
    "destination_candidate": "95th/Dan Ryan",
    "direction_prefix_candidate": "Towards",
    "arrow": null,
    "evidence_note": "Route-listing wording, not verified platform-sign copy."
  },
  {
    "id": "roosevelt-transfer",
    "location": "Roosevelt",
    "sign_context": "line transfer",
    "service_candidates": ["Red", "Orange", "Green"],
    "text_candidate": null,
    "arrow": null,
    "evidence_note": "Station page associates these lines; transfer panel wording and arrows remain unverified."
  },
  {
    "id": "cermak-chinatown",
    "location": "Cermak-Chinatown",
    "sign_context": "station or platform identification",
    "text_candidate": "Cermak-Chinatown",
    "line_candidate": "Red",
    "arrow": null,
    "evidence_note": "Confirm current CTA map spelling and the local sign wording before rendering."
  },
  {
    "id": "cermak-mccormick-place",
    "location": "Cermak area",
    "sign_context": "Green Line station identification",
    "text_candidate": "Cermak-McCormick Place",
    "line_candidate": "Green",
    "arrow": null,
    "evidence_note": "Candidate station name only; verify current CTA map spelling and local sign wording."
  },
  {
    "id": "roosevelt-green-harlem-lake",
    "location": "Roosevelt",
    "sign_context": "Green Line platform direction",
    "destination_candidate": "Harlem/Lake",
    "arrow": null,
    "evidence_note": "Candidate destination name; exact local sign wording and arrow not verified."
  },
  {
    "id": "roosevelt-green-cottage-grove",
    "location": "Roosevelt",
    "sign_context": "Green Line platform direction",
    "destination_candidate": "Cottage Grove",
    "arrow": null,
    "evidence_note": "Candidate destination name; exact local sign wording and arrow not verified."
  },
  {
    "id": "roosevelt-green-ashland-63rd",
    "location": "Roosevelt",
    "sign_context": "Green Line platform direction",
    "destination_candidate": "Ashland/63rd",
    "arrow": null,
    "evidence_note": "Candidate destination name; exact local sign wording and arrow not verified."
  },
  {
    "id": "roosevelt-exit",
    "location": "Roosevelt",
    "sign_context": "exit",
    "text_candidate": null,
    "street_or_destination": null,
    "arrow": null,
    "evidence_note": "No exit panel was directly inspected."
  }
]
```

For each record, the next verification pass should attach a source URL to the specific wording and note whether it is read from the sign, a CTA station/map page, or a secondary description. Keep the two Roosevelt entry contexts separate. Do not draw the columns logo, route symbols, or map artwork from these leads.

## Sources and rights notes

All sources were searched or looked up on **1 January 2027**. The access date does not mean the underlying web page or image was successfully opened.

| Source | URL | Use and limitation |
| --- | --- | --- |
| CTA Roosevelt station information | <https://lapi.transitchicago.com/station/roos/> | Search-result title/description supplied the station name, line association, “Elevated and Subway,” and address. Direct page access failed; not evidence of sign-face wording. |
| CTA maps | <https://www.transitchicago.com/maps/> | Primary source to verify current station spellings, routes and transfers. Page could not be opened during this pass. Use the map for nomenclature only; do not copy its artwork. |
| CTA branding and trademarks | <https://lapi.transitchicago.com/developers/branding/> | Search-index excerpt reports Red Line `#c60c30` and says some icons may appear black on light colors, white on dark colors, or in official route colors. Excerpt only; not a station-sign color specification. Check the full permission terms before use. |
| The SubwayNut, “Roosevelt - CTA Red Line” | <https://subwaynut.com/chicago/red_line/roosevelt/> | Secondary description of “Roosevelt” / “Museum Campus” hanging sign. Page and photo could not be inspected; wording and layout remain unverified. |
| MetroFare, “Roosevelt Metro Station” | <https://www.metrofares.com/en/united-states/chicago-metro/roosevelt-station/> | Search-result wording “Towards Howard” and “Towards 95th/Dan Ryan.” Route description, not verified local sign text. |
| Commons, “Red Line platform at Roosevelt (51246040149).jpg” | <https://commons.wikimedia.org/wiki/File:Red_Line_platform_at_Roosevelt_(51246040149).jpg> | Commons metadata returned author **jvvg** and **CC BY-SA 2.0**; original: <https://flickr.com/photos/143650038@N02/51246040149>. Image and license page could not be opened. Confirm attribution/license and inspect the actual image before relying on its contents or reusing it. |
| Commons, “Roosevelt CTA Red Line Entrance.jpg” | <https://commons.wikimedia.org/wiki/File:Roosevelt_CTA_Red_Line_Entrance.jpg> | Commons metadata returned author **blperk** (“photos by blperk”) and **CC BY-SA 2.0**; original: <https://www.flickr.com/photos/15312732@N05/7312044782>. Image and license page could not be opened. Confirm attribution/license and that the photographed entrance matches the intended variant before use. |

No photo, font, map, logo, or CTA artwork is included in this document. The project’s Helvetica stack is a system-font fallback; no Helvetica font file is bundled or proposed for distribution.

## Blocked claims / next evidence needed

- Inspect the two Commons photographs and record a true transcription, viewpoint, station level, visible arrows, route-marker colors, relative layout and image date. Verify each file’s live author/license metadata before any image reuse.
- Obtain clear, openly licensed photographs of Roosevelt street stairs **and** the elevated entry; the available Roosevelt photo leads do not prove which entry they show.
- Inspect local Red Line platform boards for their exact Howard and 95th/Dan Ryan text, capitalization, line markers and arrows.
- Photograph or locate reliable sign evidence for transfer panels and exit names at Roosevelt.
- Confirm Cermak-Chinatown and the relevant Green Line station’s current official names on CTA sources, then compare their on-site entry/platform sign variants. No Cermak sign wording was verified in this pass.
- Find an official sign standard or additional measured photographs before claiming an official typeface, font weight, spacing, dimensions, proportions, arrow geometry, or sign-panel color. Until then use an openly licensed generic sans-serif fallback and clearly label visual estimates.
