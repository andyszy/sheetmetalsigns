# sheetmetalsigns: street name sign generator

An open-source TypeScript library for drawing street signs on maps, in city
scenes and in the browser. Render inline SVG, Canvas or `OffscreenCanvas` in
a worker without runtime dependencies. Dimensions are visual estimates, not
fabrication specifications.

[Render a street sign](#render-a-street-sign) · [City and style catalog (JSON)](https://tactile.earth/signs/catalog.json) · [Agent guide](llms.txt)

[![Street signs from London, Tokyo, Oakland, Stanford, Paris and New York](maker/public/street-signs.png)](https://tactile.earth/signs/)

[Try Sign Maker](https://tactile.earth/signs/) to preview your street on
174 designs with 387 examples and download a transparent PNG. Local examples appear by default;
type a name to compare it across cities, or clear it to restore the examples.
These are city-inspired illustrations, not exact reproductions of municipal standards.
For example, Athens uses drawn capitals based on the [Ermou plaque](https://commons.wikimedia.org/wiki/File:Place_name_sign,_Odos_Ermou_(cropped).jpg).
Cinzel approximates carved Roman lettering, Stardos Stencil suggests Venice’s
[painted nizioleti](https://www.anordestdiche.com/cosa-sono-i-nizioleti-sui-muri-di-venezia-indicano-i-nomi-delle-calli/),
and Roboto Slab stands in for Vienna’s [Lapidar](https://www.derstandard.at/story/2000146385707/grafikdesigner-erwin-k-bauerdie-schrift-des-strassenschilds-wirkt-irgendwie-gemuetlich).

Choose a city and neighbourhood explicitly (e.g. `toronto-koreatown` or
`london-banglatown`). Chinatown variants cover San Francisco, New York,
Los Angeles, Honolulu, Vancouver and London. Only street-name plates are
included, not standalone neighbourhood markers.

The [Saugus](https://tactile.earth/signs/#massachusetts-red) and
[Reading](https://tactile.earth/signs/#massachusetts-maroon) examples retain their
original style IDs. Use `Reading, MA` in `styleFor` to distinguish it from other
towns named Reading.

Link directly to a style with `https://tactile.earth/signs/#warsaw`.
`letteringFor(style, sign)` lists the renderer's font stacks and drawn lettering.
The maker notes real-world typefaces separately where known.

Search for a city or use **Local example** on a national design.
[South Korea](https://tactile.earth/signs/#korea) groups Gimpo, [Busan](https://tactile.earth/signs/#busan),
Incheon, Daegu, Daejeon, Gwangju and Seoul under the [national road-name standard](https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1024555011&chrClsCd=010202).
[Japan](https://tactile.earth/signs/#japan) shows Yokohama, [Osaka](https://tactile.earth/signs/#osaka),
Nagoya, Sapporo and Fukuoka on the [119-B crossing-street plate](https://www.mlit.go.jp/road/sign/sign/douro/ichiran.pdf).
These examples illustrate a shared format, not a claim that every street has that plate.
Existing Japanese city IDs still render `japan`; the library's `seoul` ID
still prefers Seoul Namsan when installed. The maker uses `korea` for Seoul.

## San Francisco Bay Area street signs

These are interpretations of photographed installations, not citywide specifications.
The links in the right column show the reference photos.

| Sign Maker | What to look for |
| --- | --- |
| [Stanford University](https://tactile.earth/signs/#stanford) | [Museum Way and Lomita Drive](https://commons.wikimedia.org/wiki/File:Lomita_Drive_%26_Museum_Way_street_signs,_Stanford.JPG): warm white capitals on black, with the suffix above a block number and arrow. |
| [Oakland](https://tactile.earth/signs/#oakland) | [Broadway](https://commons.wikimedia.org/wiki/File:Oakland_Chinatown_streetsign_(6426).JPG) and [Wayne](https://commons.wikimedia.org/wiki/File:Oakland,_CA_02_-_panoramio.jpg): green lower blade with a stylized oak. The separate Chinatown panel is not included. |
| [Berkeley](https://tactile.earth/signs/#berkeley) | [Telegraph at Durant](https://commons.wikimedia.org/wiki/File:IMAG4103-berkeley-telegraph-and-durant.jpg): blue blade, block above the suffix. |
| [Mountain View](https://tactile.earth/signs/#mountain-view) | [Castro at Villa](https://commons.wikimedia.org/wiki/File:Corner_of_Castro_and_Villa_in_Mountain_View.jpg): condensed capitals and an arrow before the block. |
| [Redwood City](https://tactile.earth/signs/#redwood-city) | [Alameda de las Pulgas at Jefferson](https://commons.wikimedia.org/wiki/File:Alameda_de_las_Pulgas_road_sign.jpg): narrow mixed-case lettering on unframed green. |
| [Palo Alto](https://tactile.earth/signs/#palo-alto) | Corner blades at University and Emerson: black condensed capitals on white, no suffix, and a smaller block number at right. Based on a contributed photograph. |
| [San José](https://tactile.earth/signs/#san-jose) and [Palo Alto overhead](https://tactile.earth/signs/#palo-alto-overhead) | [Tenth](https://commons.wikimedia.org/wiki/File:Alternating_overhead_street_name_signs_in_San_Jose,_California.jpg) and [Homer](https://commons.wikimedia.org/wiki/File:Homer_Street_-_Palo_Alto,_California_(1).JPG) share a green overhead format with spaced lettering and no street suffix. |

## City coverage and plate references

Selected cities are listed below by world rank, using the 2025 population column in
[UN DESA, World Urbanization Prospects 2025, Cities, F21](https://population.un.org/wup/downloads?tab=Cities).
It uses mid-2025 DEGURBA urban centres, not municipal populations or 2026 projections.
Counting aliases and examples such as Seoul, Osaka and Nagoya, all of the first
52 and 63 of the first 76 have an example. The next gap is Surat (53). Hajipur is the UN label
for an urban centre in Bihar, not a claim about the population of the town.

Use the fragment after `#` as the library ID. Photographed examples represent
individual installations, not citywide standards. Colours, proportions, lettering
and transliterations are illustrative unless specifically documented. No official
logos, coats of arms or photographs are reproduced.

| Rank | Sign Maker | Basis and limits |
| ---: | --- | --- |
| 20 | [Ho Chi Minh City](https://tactile.earth/signs/#ho-chi-minh-city) | [Vietnamese street-name format](https://luattoanquoc.com/kich-thuoc-bien-ten-duong-pho-duoc-quy-dinh-nhu-the-nao/): small `name2` above the name, inset white border. [Nguyễn Huệ junction](https://commons.wikimedia.org/wiki/Category:Street_signs_in_Vietnam). |
| 23, 43, 45, 46, 47, 51 | [Shenzhen](https://tactile.earth/signs/#shenzhen), [Suzhou](https://tactile.earth/signs/#suzhou), [Hangzhou](https://tactile.earth/signs/#hangzhou), [Wuhan](https://tactile.earth/signs/#wuhan), [Tianjin](https://tactile.earth/signs/#tianjin), [Chongqing](https://tactile.earth/signs/#chongqing) | Share Beijing's layout. [GB 17733-2008](https://www.lzxq.gov.cn/doc/003/021/791/00302179132_fab7181e.pdf) puts Han above Pinyin; blue east–west, green north–south. Compass ends are illustrative, not verified installation bearings. |
| 26 | [Lagos](https://tactile.earth/signs/#lagos) | [Broad Street](https://commons.wikimedia.org/wiki/File:Sign-Post_of_Broad_Street,_Lagos,_Nigeria.jpg): yellow capitals and edge bands, with the photographed `STR` abbreviation. |
| 30 | [Kinshasa](https://tactile.earth/signs/#kinshasa) | Plain example only. The [avenue marker programme](https://digitalcongo.org/detail2992-kinshasa-ngobila-lance-l-operation-d-immatriculation-des-parcelles-et-avenues) does not establish a layout for this street. |
| 28 | [Luanda](https://tactile.earth/signs/#luanda) | [Rua de Cassange in Cazenga](https://luanda.gov.ao/web/noticias/ruas-do-tala-hady-no-munic%C3%ADpio-do-cazenga-ganham-nomes-oficiais-em-dia-de-visita-do-governador-provincial-de-luanda). Brass on stone is one [permitted material combination](https://lex.ao/docs/presidente-da-republica/2019/decreto-presidencial-n-o-162-19-de-20-de-maio/), not a verified installation. |
| 31 | [Bogotá](https://tactile.earth/signs/#bogota) | [Vial, not house-number plates](https://bogota.gov.co/mi-ciudad/hacienda/nomenclatura-vial-y-domiciliaria-en-bogota-que-es-y-mas-informacion). `name2` gives the [common name on this stretch of Calle 13](https://www.canalcapital.gov.co/general/los-verdaderos-nombres-de-algunas-avenidas-de-bogota/). |
| 32 | [Lima](https://tactile.earth/signs/#lima) | Historic [yellow name-only plaque](https://andina.pe/agencia/noticia-aniversario-lima-un-recorrido-sus-cuadras-y-jirones-antano-781754.aspx), not modern signage. Espaderos is a former block name on Jirón de la Unión. |
| 34 | [Hajipur](https://tactile.earth/signs/#hajipur) | [Cinema Road](http://hajipur.wikimapia.org/streets/) on Ahmedabad's blue bilingual layout, with Hindi instead of Gujarati. [Indian street blades](https://barabatiss.in/street-name-signs-faq/) are a reference, not a verified Bihar standard. |
| 38 | [Tehran](https://tactile.earth/signs/#tehran) | [Newer white-on-blue Persian and Latin plates](https://wiki.openstreetmap.org/wiki/Iran/Tagging_rules), not the earlier wall plaques. |
| 40 | [Bandung](https://tactile.earth/signs/#bandung) | [Latin over Sundanese](https://bandungbergerak.id/article/detail/1546038703/aksara-sunda-di-papan-nama-jalan-antara-simbol-dan-salah-tulis), using the [abbreviated Braga inscription](https://id.wikipedia.org/wiki/Jalan_Braga). |
| 41 | [Kuala Lumpur](https://tactile.earth/signs/#kuala-lumpur) | [Jalan Tuanku Abdul Rahman](https://commons.wikimedia.org/wiki/File:Batu_Road_street_sign_(new_%26_old),_central_Kuala_Lumpur.jpg): clear `name2` to remove the smaller white former-name plate. “Jalan Batu Road” retains the photographed redundancy. |
| 42 | [Dar es Salaam](https://tactile.earth/signs/#dar-es-salaam) | [Mt. Mahenge](https://commons.wikimedia.org/wiki/File:Street_name,_Tanzania.jpg): dark lettering and an inset rule on yellow. |
| 48 | [Alexandria](https://tactile.earth/signs/#alexandria) | [Arabic–French blue enamel](https://bdd.cealex.org/rues_alexandrie/rues_alexandrie_EN/), [Rue Adib Bey Isaac](https://commons.wikimedia.org/wiki/Category:Street_signs_in_Alexandria). Other periods and languages coexist. |
| 50 | [Johannesburg](https://tactile.earth/signs/#johannesburg) | [JRA street-name drawing](https://jra.org.za/wp-content/uploads/2023/08/GL-1.1-SAMPLE.pdf) allows variants. Vilakazi Street in Soweto uses the existing Cape Town light blade here, not a new municipal design. |
| 52 | [Riyadh](https://tactile.earth/signs/#riyadh) | [Saudi street naming rules](https://momah.gov.sa/sites/default/files/2025-01/Bureau%20of%20Experts%20at%20the%20C.pdf): prominent Arabic with optional English below. The green background is an interpretation. |
| 54 | [Surabaya](https://tactile.earth/signs/#surabaya) | Jl. Veteran with optional former name (`name2`). [Mengsky’s photograph](https://commons.wikimedia.org/wiki/File:Pojok_jalan_Veteran_Surabaya.jpg) ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)) is a reference only. Independently drawn, simplified border, no crest; not a citywide standard. |
| 55 | [Pune](https://tactile.earth/signs/#pune) | [Shivaji Maharaj Road](https://commons.wikimedia.org/wiki/File:Marathi_sign_board_of_Chhatrapati_Shivaji_Maharaj_Road_in_Pune.jpg): Marathi municipal heading, violet pointed ends and optional second line. Emblems omitted. |
| 56 | [Khartoum](https://tactile.earth/signs/#khartoum) | [Al-Mak Nimir Street](https://commons.wikimedia.org/wiki/File:Al-Mak_Nimir_Street_(Khartoum)_001.jpg): Arabic above Latin, retaining the photographed capitalization. |
| 57, 67 | [Nanjing](https://tactile.earth/signs/#nanjing), [Shenyang](https://tactile.earth/signs/#shenyang) | [Nanjing guidelines](https://news.ifeng.com/c/7fa4r7Ifn8y) and [Zhuangyuanjing](https://commons.wikimedia.org/wiki/File:Sign_of_Zhuangyuanjing_Lane.jpg): dot at left and arrow at right, without dividers. [Shenyang](https://news.sohu.com/20110308/n279703461.shtml) retains the shared China layout. |
| 59 | [Addis Ababa](https://tactile.earth/signs/#addis-ababa) | [Tewodros Street](https://commons.wikimedia.org/wiki/File:Men_by_Sign_for_Tewodros_Street_-_Addis_Ababa_-_Ethiopia_(8744257688).jpg): dark Ethiopic above blue Latin on white. |
| 60 | [Abidjan](https://tactile.earth/signs/#abidjan) | [Cocody](https://commons.wikimedia.org/wiki/File:Signal%C3%A9tique_de_rue_-_Cocody_-_Abidjan.jpg): blue Rue L9 and Rue L8A plates without the crest, not the full [road-class system](https://www.aip.ci/cote-divoire-aip-le-mclu-presente-la-typologie-des-plaques-de-signalisation-dadressage/). |
| 62 | [Amman](https://tactile.earth/signs/#amman) | [Al-Attar Street](https://commons.wikimedia.org/wiki/File:Official_street_sign_of_Yaser_Abdullah_Al-Attar_Street_in_Amman.jpg): Arabic over English. The left panel takes `district`, `name3` (neighbourhood) and `arrow` (left or right). |
| 64 | [Chengdu](https://tactile.earth/signs/#chengdu) | [Baisi Jie](https://commons.wikimedia.org/wiki/File:Street_sign_of_Baisi_%28white_silk%29_Street_in_Chengdu.jpg): blue with one optional `suffixDirection` after the Pinyin, independent of colour. |
| 65 | [Nairobi](https://tactile.earth/signs/#nairobi) | [Gigiri Drive and United Nations Crescent](https://commons.wikimedia.org/wiki/File:Gigiri-drive-united-nations-crescent-gigiri-2025.jpg): narrow dark capitals on a light blade. |
| 70 | [Yangon](https://tactile.earth/signs/#yangon) | [U Wisara Road](https://commons.wikimedia.org/wiki/File:Zawgyi_Street.jpg): [Burmese spelling](https://www.moi.gov.mm/iprd/news/24960) above English on blue. |
| 71 | [Accra](https://tactile.earth/signs/#accra) | [Ghana operational guide, pp. 18–20](https://luspa.gov.gh/wp-content/uploads/2024/02/STREET-NAMING-AND-PROPERTY-NUMBERING-OPERATIONAL-GUIDE.pdf#page=34): Kwame Nkrumah Ave on the 1 m × 250 mm blank. Black on white is one permitted option, not a claim about the installed colour. |

For the China card, `suffixDirection` is the right-hand compass end (`N` by
default, or `E`, `S`, `W`). `#beijing`, `#ahmedabad` and `#cape-town` still
open the original examples. `styleFor` returns the city ID even when the
renderer is shared; the plain examples do not introduce a country-wide fallback.

### Other local references

[Bologna](https://tactile.earth/signs/#bologna) follows the photographed
[Piazza Sergio Vieira de Mello](https://commons.wikimedia.org/wiki/File:Bologna_-_piazza_Sergio_Vieira_de_Mello_-_segnale_di_nome-strada.jpg)
and [Via A. Cavalieri Ducati](https://commons.wikimedia.org/wiki/File:Via_A._Cavalieri_Ducati.JPG)
plates: a blue inset border on white, black street type at the upper right and a
larger mixed-case name below. The [municipal regulation](https://www.comune.bologna.it/myportal/C_A944/api/content/download?id=68188c7b2f8c79009ab87273)
documents the colours, not whether the 2011 Piazza lettering is current.
[Cabin Bold and DINish Condensed](FONTS.md) approximate the hand lettering;
the geometry is independently drawn and the dedication is omitted.

[Fukuoka · Tenjin 2006](https://tactile.earth/signs/#fukuoka-tenjin) is a separate
historical design. Its gray face and green marker strip are based on
[GK Graphics’ photographs](https://www.gk-graphics.jp/archives/works/works-145)
of a [temporary pedestrian wayfinding trial](https://tenjin.keizai.biz/headline/801/),
not a citywide standard. Set `block` to a marker such as `#0` or leave it blank.

The regional examples include [Brisbane's CBD blade](https://docs.brisbane.qld.gov.au/standard-drawings/v23-City-Plan/3000-series-Traffic-management/BSD-3102-C-Street-name-plate-setout-sign-code-G5-2.pdf),
[Auckland's](https://rtl.co.nz/product/cs143-206/street-name-blades-auckland-council-acc) and [Wellington's](https://rtl.co.nz/product/cs23-200/street-name-blades-wellington-city-council-wcc) street-name blades
and [Edmonton's quadrant signs](https://www.edmonton.ca/public-files/assets/document?path=PDF/Guidelines_for_Street_Identification_Signs.pdf).
Other examples, including Hyderabad, Ahmedabad, Karachi and Lahore, are
interpretations rather than verified city standards.

`dubai` uses black on white. `dubai-zaabeel` depicts the red horse plate from Zaa'beel 1, not a citywide
colour. [Dubai uses five colours across its areas](https://www.wam.ae/en/article/c2mg2z8-urban-planning-committee-rta-and-dubai).

Sydney follows [City of Sydney drawing 6.2.1](https://www.cityofsydney.nsw.gov.au/-/media/corporate/files/publications/design-codes-technical-specifications/sydney-streets-technical-specifications-2025/standard-drawings/c6-road-signage-and-pavement-markings.pdf#page=2)
and the [George Street blade](https://commons.wikimedia.org/wiki/File:George_Street,_Sydney_sign.jpg).
Use `block` for the optional address range. Gill Sans Regular is used when
installed; bundled Cabin Regular provides the fallback and layout metrics.

[Melbourne](https://tactile.earth/signs/#melbourne) uses Barlow Condensed for the
unnumbered Rush Place style. [Older blades](https://tactile.earth/signs/#melbourne-old)
use Arimo Bold and an optional lower-right `block` or `range`. Both fonts are
approximations based on [@def_not_bird’s photos](https://x.com/def_not_bird/status/2138484199443300614).
The [Greater Melbourne council map](https://x.com/def_not_bird/status/2138484492398653551)
by @gertiegoogoo shows Flinders Street and Norman Road.
[Maroondah](https://tactile.earth/signs/#maroondah) follows the below-80 km/h layout in
[MCC-701](https://www.maroondah.vic.gov.au/files/assets/public/v/1/documents/development/building/maroondah-standard-drawing/engineering-standard-drawings/mcc-701-01.pdf),
with a black council heading and green lettering. Council logos are omitted.

Warsaw follows [the city's MSI drawings](https://zdm.waw.pl/wp-content/uploads/2020/10/2_Dokumentacja-techniczna-468.pdf#page=13),
which name Humanist 777 Roman Condensed, and a [photo of the blades](https://commons.wikimedia.org/wiki/File:Tablica_MSI_Aleje_Jerozolimskie_r%C3%B3g_Marsza%C5%82kowskiej.JPG).
That face is commercial, so it is used only when installed, on blades without
Polish letters, which older cuts lack. Bundled Encode Sans Condensed provides
the rest and the layout metrics.

Readers' photographs and corrections, December 2026:

| Sign Maker | Basis and limits |
| --- | --- |
| [Istanbul](https://tactile.earth/signs/#istanbul) | [District colours](https://en.wikipedia.org/wiki/Street_signs_of_Istanbul) approximate the Pantone inks. `name2` is the neighbourhood; `district` and `block` (TN) share the bottom strip. The [house numbers and arrow](https://pbs.twimg.com/media/HayF-cgWoAE8xdp.png) sit beside the road type. A leading [Şehit](https://pbs.twimg.com/media/Haya-KxXUAAzf3A.png) gets its own smaller line. |
| [Ankara](https://tactile.earth/signs/#ankara), [İzmir](https://tactile.earth/signs/#izmir) | On the blue İzmir plate `name2` is the neighbourhood between the [fixed street identifier](https://www.izmir.bel.tr/tr/Projeler/meydanlar-caddeler-sokaklar-numaralandirildi-levhalandi/1357/4) (`block`, TN) and arrow. Municipal emblems and transit pictograms are left out. |
| [Kielce](https://tactile.earth/signs/#kielce) | [Reader's photograph](https://pbs.twimg.com/media/HayNEDiWoAAnl2g.jpg). Mixed case, abbreviated `ul.` and an inset black line, without the municipal shield. |
| [Philadelphia](https://tactile.earth/signs/#philadelphia), [Chinatown](https://tactile.earth/signs/#philadelphia-chinatown) | [The six-sided blade](https://hiddencityphila.org/2013/06/signs-of-change/). A numeric `block` supplies both ends, `suffixDirection` the yellow compass letter. Names of up to six letters get the bell, as on a photographed Palmer St blade. 第十街 is a translation, not a transcribed sign. |
| [Montréal](https://tactile.earth/signs/#montreal) | One reader's photograph of Rue Saint-André. The city's rosette is its official mark, so it is left out. |
| [Helsinki](https://tactile.earth/signs/#helsinki), [old enamel](https://tactile.earth/signs/#helsinki-old) | [Street signs in Helsinki](https://commons.wikimedia.org/wiki/Category:Street_name_signs_in_Helsinki). The city calls the historic face [Koru or Katukoru](https://www.kirjastot.fi/kysy/mika-on-helsingin-keskustan-vanhempien). Helsinki Enamel is an independent alphabet drawn from photographs, not the city font. |
| [Madrid](https://tactile.earth/signs/#madrid), [historic centre tiles](https://tactile.earth/signs/#madrid-tiles) | [The city's description of its plates](https://diario.madrid.es/blog/notas-de-prensa/madrid-fabrica-una-media-de-370-placas-nuevas-al-ano-para-sus-vias-y-sustituye-612/): the 2013 model is 250 mm high and 450 to 1,200 mm wide in 50 mm steps, white on dark blue with the arms in white. The layout follows [a 2019 plate](https://commons.wikimedia.org/wiki/File:Calle_de_la_Maestra_Justa_Freire_(12_de_mayo_de_2019,_Madrid)_03.jpg); earlier plates add the word “madrid” under the arms. Madrid Enamel is an independent alphabet drawn from photographs, not Gill Sans MT Condensed. The arms are a simplified drawing. The tile follows the proportions of [Calle de la Alameda](https://pedroreina.net/pm/alameda) and others in Pedro Reina’s photographs: nine white tiles, a scene and brushed serif capitals with a long S, the article smaller than the street type. Real plaques illustrate their own street, as [his collection](https://pedroreina.net/pm/listado.php) shows. Ours picks one of four invented scenes from the name: a tree, an avenue, a square with a fountain or a street of balconies. Its lettering, Madrid Tile, is also our own drawing. |
| [Prague](https://tactile.earth/signs/#prague) | Use `district` for the complete second line, e.g. `Staré Město - Praha 1` on Karlova. [Prague’s sign guide](https://praha.eu/ulicni-tabule-soucasnost) specifies the quarter and numbered city district. |
| [Kuala Lumpur](https://tactile.earth/signs/#kuala-lumpur) | `block` is the postcode on the orange line. |
| [Buenos Aires](https://tactile.earth/signs/#buenos-aires) | Black Casa Estudio plate, also available under the original `buenos-aires-casa` ID. Thanks to [manucorsu](https://github.com/manucorsu) for the original contribution and [installation photos](https://x.com/manu_corsu/status/2138463388120531085). `district` optionally adds the Comuna. The [Venezuela sign](https://commons.wikimedia.org/wiki/File:Calle_Venezuela_-_Buenos_Aires.jpg) shows a right-pointing arrow on the left. |
| [Buenos Aires · Casa Estudio](https://tactile.earth/signs/#buenos-aires-casa), [blue proposal](https://tactile.earth/signs/#buenos-aires-blue) | [Marcela Romero and Pablo Cosgaya](https://www.casaestudio.com.ar/trabajos/?categoria=consultoria#senalizacion-urbana) were on the team led by [Diana Cabeza](https://estudiocabeza.com/proyectos-total/urbano/mobiliario-urbano). [Casa Estudio’s original proposal was blue; the installed signs were black](https://x.com/CasaEstudioBa/status/2138317666695672077). [Casa Estudio confirmed that the original design used Univers](https://x.com/CasaEstudioBa/status/2138591738210013305). Both previews use Roboto ExtraBold as an open approximation. |
| [Santiago · Ñuñoa](https://tactile.earth/signs/#santiago) | [Blades in Ñuñoa](https://commons.wikimedia.org/wiki/File:R%C3%B3tulos_de_calles_en_la_comuna_de_%C3%91u%C3%B1oa,_Santiago_de_Chile.jpg). Other communes differ. |
| [Santiago Centro](https://tactile.earth/signs/#santiago-centro) | [Red lettering on stainless steel](https://media.biobiochile.cl/wp-content/uploads/2023/08/polemica-cambio-calles-santiago.jpg). `range` keeps the photographed order. |
| [Las Condes · El Golf](https://tactile.earth/signs/#las-condes-el-golf) | [Isidora Goyenechea](https://www.alamy.com/santiago-chile-october-16-2018-outdoor-view-of-informative-sign-of-isidora-goyenechea-located-in-financial-center-buildings-oof-santiago-de-chile-n-las-condes-image230751594.html). Arched green panel with `block` below the street name. |
| [Talca](https://tactile.earth/signs/#talca) | [Calle 9 Norte](https://www.atentos.cl/wp-content/uploads/2018/06/IMG_4968_Fotor.jpg), with the arrow in a pale disc. |
| [Temuco](https://tactile.earth/signs/#temuco) | The [city's wood signs](https://www.temuco.cl/temuco-acerca-su-historia-con-la-de-personajes-historicos-de-chile-gracias-a-la-ia-en-las-senaleticas-de-la-ciudad/) link to local history videos. The illustration omits the QR codes. |
| [Kraków](https://tactile.earth/signs/#krakow) | [The city's wayfinding design](https://krakow.pl/zalacznik/295049) and a photograph of the cream blades. |
| [Poznań](https://tactile.earth/signs/#poznan) | [City manual](https://www.poznan.pl/mim/public/main/attachments.att?co=show&instance=1017&parent=83657&lang=pl&id=244766) and photographs of the graphite blades. |
| [Gdańsk](https://tactile.earth/signs/#gdansk) | The city information system's example sheet and [lettering standard, p. 4](https://bip.nieruchomoscigda.pl/file/nz/38671#page=4). Both lines prefer locally installed Arial Narrow CE or Arial Narrow, falling back to bundled Archivo Narrow Regular. Districts outside the five examples use brown. |
| [Warsaw Old Town](https://tactile.earth/signs/#warsaw-old-town) | A photographed Nowy Świat plate. |
| [Bengaluru](https://tactile.earth/signs/#bengaluru) | A photographed Mahayogi Vemana Road board, without its emblem and legs. |

Parks and historic districts, checked December 30, 2026. Dimensions and exact
colours are estimates from the photographs.

| Sign Maker | Basis and limits |
| --- | --- |
| [The Presidio](https://tactile.earth/signs/#presidio) | [Presidio Trust sign standards, May 2026](https://wp.presidio.gov/wp-content/uploads/2026/08/Presidio-Sign-Standards-and-Guidelines-Accessible-Ver-2.pdf#page=28), sign ST01: black on white. The Trust uses brown for directional and parking signs, and is phasing out the Main Post's black street signs. |
| [Seattle's Olmsted boulevards](https://tactile.earth/signs/#seattle-olmsted) | [Brown blades, SDOT 2009](https://sdotblog.seattle.gov/2009/11/02/a-new-color-for-olmsted-boulevard-signs/). Cross streets stay green. |
| [New York historic districts](https://tactile.earth/signs/#new-york-historic) | [Brown blades](https://forgotten-ny.com/2014/04/the-perversity-of-street-sign-replacement/). `name2` is the district on the black strip; leave it out for a blade without one. |
| [Lower Manhattan](https://tactile.earth/signs/#new-york-downtown) | [Wall Street](https://commons.wikimedia.org/wiki/File:Wall_Street_Sign_(1-9).jpg) and the [Downtown Alliance's streetscape](https://downtownny.com/news/adny-30-streetscape/). Use `range`, or `block`, for the address numbers. The landmark photographs on the real signs are left out. |
| [Portland historic districts](https://tactile.earth/signs/#portland-historic) | Photographs on [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=Portland+Oregon+historic+district+street+sign). `name2` picks the topper: Alphabet District, East Portland, Irvington, Mississippi, Multnomah Village, Sullivan's Gulch, Skidmore-Old Town or Yamhill. Any other name gets a plain black one. The ornaments are simplified. The Skidmore photograph is toned, so its black is a guess from Yamhill's. |
| [Portland Chinatown](https://tactile.earth/signs/#portland-chinatown) | The photographed NW Fourth Avenue sign. |

## Render a street sign

Clone this repository and run `npm ci` and `npm run build`. From the repository
root, use the built ES module. The [catalog](https://tactile.earth/signs/catalog.json)
provides `styles[].id` and ready-to-render `examples[].sign` objects. Use
the provided maker URLs for links; some city examples share one renderer.

```js
import { draw, loadFonts, measure, toSVG } from './dist/index.js'

const style = 'london'
const sign = { name: 'Oxford Street', district: 'W1' }
const { width, height } = measure(style, sign)
const canvas = document.querySelector('canvas')
canvas.width = 640
canvas.height = Math.round(640 * height / width)
await loadFonts(style, sign, { base: '/fonts/' })
draw(canvas.getContext('2d'), style, sign, canvas)
const svg = toSVG(style, sign)
```

Serve `fonts/` at `base` and **await `loadFonts` before drawing**. It loads
only the files returned by `fontsFor(style, sign)` (`family`, `weight`, `file`),
once per font set, including concurrent calls. It defaults to `document.fonts`
or the worker's `self.fonts`; pass `fontSet` to target another realm. Use an
absolute base URL in a blob worker. `draw` throws if a required face isn't
loaded. Insert the SVG **inline** in the same document: the string references
font families, not embedded binaries. An isolated SVG viewer needs those
faces registered separately.

## Transit lettering

```js
import { loadTransitFonts } from 'sheetmetalsigns'

const text = 'Baker Street'
const { family, weight } = await loadTransitFonts('tube', text, { base: '/fonts/' })
ctx.font = `${weight} 36px ${family}`
ctx.fillText(text, 16, 48)
```

`transitFont(system, text)` returns `{ family, weight, fonts }` without loading.
`loadTransitFonts` returns the same descriptor after loading the required files.
Measure after loading; fit long labels by reducing the font size or widening the
panel, not by passing a maximum width to `fillText`. These are visual choices,
not agency endorsements or exact reproductions.

| System IDs | Type choice |
| --- | --- |
| `nyc`, `bart`, `chicago`, `vienna` | Local Helvetica first, then Helvetica Neue, Arial and sans-serif. See [Paul Shaw on the New York subway](https://mitpress.mit.edu/9780262015486/helvetica-and-the-new-york-city-subway-system/). |
| `berlin` | Yorckstraße: local Comic Sans MS Bold if installed, otherwise DINish. Parchimer Allee: Encode Sans Condensed. Other names: DINish. These and Vienna's Helvetica stack are substitutes, not identifications of the original lettering. |
| `caltrain` | Local Helvetica Neue 65 Medium (CSS 500), then Helvetica, Arial and sans-serif. [SD-3300, note 6](https://www.caltrain.com/media/36344/download?inline#page=19) specifies mixed case; [§10 14 55, 2.04](https://www.caltrain.com/media/36351/download?inline#page=139) specifies normal spacing. |
| `sao-paulo` | [Frutiger for signage](https://www.metro.sp.gov.br/wp-content/uploads/2026/08/web_Guia-Rapido_REV-2.pdf), then the Helvetica stack. |
| `washington` | Local [Helvetica Now Medium](https://www.wmata.com/initiatives/plans-and-projects/wayfinding/wayfinding-faq.html), then the Helvetica stack. |
| `tube` | Local Johnston100 or New Johnston, then Daikonic Transit Sans 600. London street plates retain Archivo Narrow. |
| `metro`, `mrt` | Local [Parisine](https://www.ratp.fr/decouvrir/patrimoine/la-typographie-du-metro) for Paris, [Stroudley](https://jooferj.github.io/resources/tsm/LTA%20Transit%20Signage%20Manual%20Volume%201.pdf) for Singapore, then Barlow Condensed 600. Singapore adds device Chinese and Tamil. |
| `muni`, `vta`, `skyline`, `mexico-city`, `bangkok` | [Barlow](https://github.com/jpt/barlow) 600, including Hawaiian ʻokina and kahakō. Muni and VTA first try the regional guide's [FF Transit](https://mtc.ca.gov/sites/default/files/documents/2026-02/RegionalNetworkIdentityDesignGuide260217.pdf), not necessarily the face in older installations. Thai uses device fonts. |
| `mtr` | Local Helvetica, Helvetica Neue or Source Sans 3; MetroSong TC for Han text only (4 MB), then device Chinese. This is an open alternative, **not** the [MTR-owned Song-style face](https://www.mtr.com.hk/en/corporate/publications/mtr-typeface-design.html). |
| `tokyo-metro`, `toei`, `jr-east` | Device Japanese Gothic faces including Hiragino Sans and Noto Sans JP; the Helvetica stack for separate Latin runs. |
| `seoul` | Local [Seoul Namsan](https://english.seoul.go.kr/seoul-views/seoul-symbols/5-fonts/), then the Gothic A1 700 Hangul subset and device Korean. The Helvetica stack for separate Latin runs. |
| `stockholm`, `prague`, `warsaw` | Overpass 600. Stockholm and Prague first try local [SL Gothic](https://www.red-dot.org/project/sl-stockholm-public-transport-25816/) and [Metron](https://luc.devroye.org/fonts-48695.html) respectively. |
| `la-metro` | Local Scala Sans for station identification ([secondary account of the 2012 guidelines](https://brand-genome.github.io/brands/la-metro/)), then DINish 600. The latter is a substitute, not an identification of the photographed face. |

Local family names are CSS preferences, not downloadable assets or a grant
of rights to those fonts. Only the open files in [FONTS.md](FONTS.md) ship;
keep their licenses and notices with them. An installed font must cover
unbundled scripts and uncommon Hangul syllables.

### Station nameboards

Open [the Canvas gallery](demo/stations.html) at `/demo/stations.html` with
`npm run demo` to compare the station layouts, including both Caltrain sizes
and the New York express symbols.

```js
import { drawStationBoard, stationBoardFonts, stationBoardRatio } from 'sheetmetalsigns'

const system = 'mtr'
const sign = { name: '九龍塘', name2: 'Kowloon Tong' }
const height = 128
const width = height * stationBoardRatio(system)
const files = stationBoardFonts(system, sign)
drawStationBoard(ctx, system, sign, width, height)
```

`drawStationBoard(ctx, system, sign, width, height)` paints a horizontal
platform name at the current origin, in pixels. It needs no DOM or network
request. It measures with **currently available** faces, so it can draw
immediately. For consistent lettering register the `{ family, weight, file }`
entries in `files` with the drawing context's font set, then repaint. For
example, `await loadTransitFonts('mtr', '九龍塘 Kowloon Tong', { base: '/fonts/' })`
loads the example's one asset. An empty list means device lettering only.
Use `stationBoardFonts` for exact subsets across display case, rows and
scripts. The suggested ratios are width divided by height. Long names fit
by reducing type size, not by condensing the glyphs or adding abbreviations.

`StationBoard` requires `name`. Optional `name2`, `name3`, `code` and
`lineColor` are strings; `lines` is a readonly string array. Supply actual
display text, including punctuation, translations and leading zeroes. Pick
the operator and platform explicitly: **do not combine transfers**. Omit
unknown fields. No station lookup, romanization or translation is performed.

- `nyc`: supply `lines: ['N', 'Q', 'R', 'W']` for ordered route circles.
  `6X`, `7X` and `FX` request [diamond variants](https://commons.wikimedia.org/wiki/Category:New_York_City_Subway_bullets):
  `['7', '7X']` shows a circled 7 and a diamond 7, not the letter X.
  Both shapes use the [MTA HEX column](https://www.mta.info/document/168976)
  (dark letters on yellow); unrecognized labels are neutral. `lineColor`
  overrides all supplied markers, or marks the right edge if no labels are given.
- `mtr`: Chinese `name`, English `name2`. For a particular platform, optional
  `lineColor` marks the left edge and `lines` adds literal short labels on the
  right. These and the NYC route markers are optional illustration overlays,
  not claims that each photographed nameboard carries service information.
  Without either field both systems draw plain names. Repeated labels appear once.
- `tokyo-metro`, `toei`, `jr-east`: Japanese `name`, Latin `name2`, kana
  `name3`; optional `code` such as `G04`, `A06` or `JY01`. `seoul`: Hangul,
  English, then optional Chinese, with a public `code` such as `213`.
  [Seoul OA-121](https://datafile.seoul.go.kr/bigfile/iot/sheet/csv/download.do?srvType=S&infId=OA-121&serviceKind=1)
  identifies Line 2 external codes 201–243, 211-1–211-4 and 234-1–234-4.
  Only those default to green (estimated `#00a84d`); other codes are neutral.
- `mrt`: English, Chinese, Tamil. `bangkok`: Thai, English. Both take an
  optional `code`. `skyline`: Hawaiian name above the English location.
  `warsaw` is **Metro only**, not PKP. `chicago` uses `lines` as described below.
- `berlin`: one white U-Bahn strip, uppercase with `ß` rendered as `ẞ`.
  `vienna`: one mixed-case U-Bahn name on the platform's `lineColor`
  (e.g. `{ name: 'Kagran', lineColor: '#c8102e' }` for U1). Choose a
  dark enough field for white letters; without a color the field is gray.
  Neither draws other rows, codes or route labels.
- `lineColor` must be `#RRGGBB` where used. It colors supplied Japanese,
  Korean and Singapore codes, the Toei/JR East/Seoul bands, London,
  Stockholm and Warsaw stripes, Prague square or Mexico City field. Missing
  colors leave accents off or neutral unless noted above. Unused fields are
  ignored. `nyc`, `tube`, `prague`, `caltrain` and `chicago` have a single name row.

#### Layout references

These are original [MIT](LICENSE) illustrations, not installation drawings.
Unless noted, proportions, tracking, weights and shades are visual estimates
for **one** variant. Photos are linked for comparison, not traced or shipped.
No agency logos, station pictograms, murals, maps, exits, next stops or
direction arrows are included. Photo credits below refer to the linked files.

For Berlin and Vienna, [Transit Design Kit's signage presets](https://github.com/seventhmoon/transit-design-kit/tree/main/skills/rail-signage)
did not cover these boards. Both use the existing Canvas renderer. Library
redistribution adds no assets; retain the DINish and Encode Sans Condensed licenses
when shipping those fonts. Scenes, exports and merchandise gain no rights to reference photos,
agency marks or local fonts; check the installed font's terms before embedding.

| System | Reference and choice |
| --- | --- |
| `nyc` | [Times Sq-42 St](https://commons.wikimedia.org/wiki/File:42nd_Street_Times_Square_Station_Sign_001.jpg) (Kidfly182, CC BY-SA 4.0): left-aligned white mixed case below the fine rule on black. |
| `mtr` | [Kowloon Tong](https://commons.wikimedia.org/wiki/File:MTR_ERL_Kowloon_Tong_Station_Name_Sign.jpg) (LN5806, CC BY-SA 3.0): dark overhead name field, larger Chinese over English. Not the station-specific tiled wall or calligraphy. |
| `tube` | [London Underground Signs Manual](https://foi.tfl.gov.uk/FOI-0092-2526/lu-signs-manual.pdf): uppercase frieze, not a roundel. Standard 2,500 × 250 mm panel, 50 mm line strip and 90 mm lettering. |
| `metro` | [Edgar Quinet](https://commons.wikimedia.org/wiki/File:Panneau_Station_Edgar_Quinet_M%C3%A9tro_Paris_Ligne_6_-_Paris_XIV_%28FR75%29_-_2022-07-04_-_1.jpg) (Chabe01, CC BY-SA 4.0): mixed case, white on deep blue. |
| `berlin` | [BVG U7](https://www.bvg.de/de/verbindungen/linienuebersicht/u7), as documented in the 2023 archive of @UbahnBLN photos: [Parchimer Allee](https://github.com/aletrento/ubahn/blob/de11054424c56e5a68af7f3e9ee277c13ec0c906/img/Parchimer_Allee.jpeg) (roughly 10:1, capitals about three quarters of the strip height) and [Yorckstraße](https://github.com/aletrento/ubahn/blob/de11054424c56e5a68af7f3e9ee277c13ec0c906/img/Yorckstrasse.jpeg) (continuous band). Name area only, not the surrounding tilework or a system-wide BVG standard. |
| `vienna` | [Wiener Linien U1 stops](https://www.wienerlinien.at/bf/lines/metro/U1__2.html). [Alamy photo captions 2XAJE7T and 2XAJE7P](https://www.alamy.com/stock-photo/u-bahn-station-sign-vienna-austria.html) describe red fields at Alte Donau and Schwedenplatz on 17 August 2022. [White lettering on line colors](https://madegooddesigns.com/vienna-u-bahn-font/); omit the separate [exit information](https://homepage.univie.ac.at/horst.prillinger/ubahn/english/stations.html). Centering, ratio and U1 red are illustrative, not measurements from the photos. |
| `tokyo-metro`, `toei` | [Aoyama-itchome](https://commons.wikimedia.org/wiki/File:TokyoMetro-G04-Aoyama-itchome-station-sign-20240606-053812.jpg) and [Takanawadai](https://commons.wikimedia.org/wiki/File:Toei-subway-A06-Takanawadai-station-sign-20220306-153039.jpg) (LERK, CC BY-SA 4.0): code ring, large Japanese beside kana over Latin. Toei has a thinner ring and top stripe. See [Tokyo Metro’s sign revision](https://www.tokyometro.jp/corporate/newsletter/2015/153341.html). |
| `jr-east` | [Tokyo](https://commons.wikimedia.org/wiki/File:Tokyo_Station_name_sign_JY01_20250829_104600.jpg) (Taufik, CC0): square code, kana below the main name, Latin below the band. |
| `seoul` | [Gangnam](https://commons.wikimedia.org/wiki/File:Seoul-metro-222-Gangnam-station-sign-20181121-142734.jpg) (LERK, CC BY-SA 4.0): the identification portion only, with a numbered disc beside spaced Hangul. |
| `mrt` | [Fort Canning](https://commons.wikimedia.org/wiki/File:Fort_Canning_Station_platform_05-12-2024.jpg) (LN9267, CC BY-SA 4.0): simplified dark screen-door strip, English and code between smaller scripts. |
| `bangkok` | [Bang O](https://commons.wikimedia.org/wiki/File:MRT_Bang_O_-_Traditional_station_sign.jpg) (Rachasak Ragkamnerd, CC BY-SA 4.0): Blue Line variant only, white Thai over gold English, code at right. |
| `washington` | [Fort Totten](https://commons.wikimedia.org/wiki/File:Fort_Totten_station_name_sign.jpg) (Ben Schumin, CC BY-SA 3.0): centered white name on a long brown rail. |
| `bart` | [16th St Mission](https://commons.wikimedia.org/wiki/File:BART_16th_Street_Mission_platform_January_2026_2.jpg) (4300streetcar, CC BY 4.0): black on the white hanging panel, not the dark wall strip. |
| `muni` | [Castro](https://commons.wikimedia.org/wiki/File:Old_and_new_signs_at_Castro_station,_October_2019.JPG) (Pi.1415926535, CC BY-SA 3.0): newer light-on-dark mixed case rather than the orange original. |
| `vta` | [Whisman](https://commons.wikimedia.org/wiki/File:Whisman_VTA_station_sign_1071.JPG) (Pedro Xing, CC0): uppercase identifier adapted from a station pylon, not a verified horizontal platform standard. |
| `caltrain` | [SD-3310, detail 1](https://www.caltrain.com/media/36344/download?inline#page=21) (fifth edition, January 2026): ID-1 light-pole identifier, black on white aluminum, 36 × 10 inches (3.6:1), 1½-inch corners, two ⅝-inch mounting holes. See below for the two type sizes. |
| `la-metro` | [Historic Broadway](https://commons.wikimedia.org/wiki/File:Historic_Broadway_Station_Platform.jpg) (DJTechYT, CC BY-SA 4.0): white-on-black platform fascia. |
| `skyline` | [HART station names and locations](https://honolulutransit.org/about/stations/) and [Kahauiki](https://commons.wikimedia.org/wiki/File:Skyline_Kahauiki_Station_platform_2025-11-24.jpg) (Musashi1600, CC BY 4.0): estimated two-level treatment using the dark blue sign palette. |
| `stockholm` | [T-Centralen](https://commons.wikimedia.org/wiki/File:Stationskylt_f%C3%B6r_gr%C3%B6na_linjen,_s%C3%B6derg%C3%A5ende_t%C3%A5g,_T-Centralen,_20230226.jpg) (AleWi, CC BY-SA 4.0): mixed case below a line strip, destination row omitted. |
| `prague` | [Jiřího z Poděbrad](https://commons.wikimedia.org/wiki/File:Ji%C5%99%C3%ADho_z_Pod%C4%9Bbrad,_n%C3%A1zev_stanice.jpg) (Bilykralik16, CC BY-SA 4.0): spaced capitals on this station’s blue field. |
| `warsaw` | [Rondo ONZ](https://commons.wikimedia.org/wiki/File:C10_Rondo_ONZ_-_peron,_Dzie%C5%84_Otwarty_Metra,_2014-11-09.jpg) (Muri, CC BY-SA 4.0): small M2 identification strip, not the large Fangor artwork. |
| `sao-paulo` | [Armênia](https://commons.wikimedia.org/wiki/File:Arm%C3%AAnia_%E2%80%A2_Metr%C3%B4_Linha_1_de_S%C3%A3o_Paulo_%E2%80%A2_Placa_com_nome.jpg) (Geogast, CC BY 4.0): dark mixed case on white. |
| `mexico-city` | [Eugenia](https://commons.wikimedia.org/wiki/File:Estaci%C3%B3n_Metro_Eugenia_L%C3%ADnea_3_06.jpg) (ProtoplasmaKid, CC BY-SA 4.0): tracked capitals on a line-colored field, with ink adjusted for contrast. |

**Caltrain.** Use `name: 'San Carlos'`, not all caps. It takes Type 1.
The same blank uses smaller Type 2 lettering for Mountain View, California
Ave, Redwood City, Hayward Park, S. San Francisco and San Francisco. The
illustration estimates the inset, hole positions and ink heights (43% and
32% of the panel) from the two examples. It does not model distance-based
enlargement. The [design criteria, chapter 3, p. 3-30](https://www.caltrain.com/media/36353/download?inline)
separate station identifiers on light poles from shelter logos and directional
signs. The [2007 red San Carlos board](https://commons.wikimedia.org/wiki/File:San_Carlos_Caltrain_station_sign.jpg)
(Hydrogen Iodide, GFDL) is a different installation. The
[2025 platform photo](https://commons.wikimedia.org/wiki/File:Two_trains_at_San_Carlos_station,_August_2025.jpg)
(Pi.1415926535, CC BY-SA 4.0) doesn't establish which plates are installed
today. This face represents the published standard, not a site survey.

### Chicago rail signs

```js
import { drawChicagoPlatform, drawChicagoSign, chicagoSignRatios } from 'sheetmetalsigns'

drawChicagoPlatform(ctx, 'Morgan', ['Green', 'Pink'], 768, 96)
```

`drawChicagoPlatform` draws a horizontal platform nameplate, not an entrance sign or the
`chicago` street blade. Pass the display name and the lines **serving that
platform**, top to bottom, not connecting lines. Use Red, Blue, Brown, Green,
Orange, Purple, Pink or Yellow (case-insensitive). Repeated lines appear once;
`[]` leaves the ends gray. Unknown colors throw. Long names shrink without
stretching or abbreviating. The local Chicago transit font stack needs no download.

The solid and divided end tabs follow the installations at
[43rd](https://commons.wikimedia.org/wiki/File:43rd_Street_CTA_Station.jpg)
(Zol87, CC BY-SA 2.0) and
[Morgan](https://commons.wikimedia.org/wiki/File:Morgan_station_platform_-_Chicago,_IL_-_April_2023.jpg)
(AlphaBeta135, CC BY 4.0). The route colors and Sign Grey use the screen hex
column of [CTA's branding guide](https://www.transitchicago.com/developers/branding/#branding).
An 8:1 face (about 2.4 × 0.30 m in a scene), tab widths and type size are
visual estimates, not installation specifications. This simplified illustration
omits grid coordinates, wayfinding panels and logos. No photographs are included.

Sign Maker's **Station signs** tab includes two editable examples each for
[Berlin U7](https://tactile.earth/signs/#berlin-yorckstrasse) and
[Vienna U1](https://tactile.earth/signs/#vienna-kagran), plus four for Chicago. After
`npm run maker`, serve `maker/dist/` and open `#chicago-roosevelt` or
`#chicago-cermak-chinatown` for platforms, `#chicago-entrance` for the stair
header or `#chicago-overhead` for the two-sided boarding guide. Changing
the line changes the color and line caption, not the station or destinations.

```js
const entrance = { role: 'entrance', name: 'Roosevelt', line: 'Red' }
const guide = { role: 'overhead', line: 'Red', left: '95th/Dan Ryan', right: 'Howard' }
drawChicagoSign(ctx, entrance, chicagoSignRatios.entrance * 100, 100)
drawChicagoSign(front, guide, 700, 100)
drawChicagoSign(back, { ...guide, reverse: true }, 700, 100)
```

`drawChicagoSign` also accepts `{ role: 'platform', name, lines }`, the same
face as `drawStationBoard(ctx, 'chicago', { name, lines }, width, height)`.
`chicagoLines` lists the available colors. The stair and guide each take
**one** line. The [Red Line](https://www.transitchicago.com/redline/)
serves [Cermak-Chinatown](https://www.transitchicago.com/station/chna/) and
the subway at [Roosevelt](https://www.transitchicago.com/station/roos/).
The elevated Green and Orange lines are transfers, not services on that stair.

The [Roosevelt stair header](https://commons.wikimedia.org/wiki/File:Roosevelt_CTA_Red_Line_Entrance.jpg)
(Brad Perkins, 2012, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/))
suggests a 3.7:1 panel with a white lower strip. The rail pictogram is an
original drawing and the line caption is plain type, not a logo. The
[overhead guide](https://commons.wikimedia.org/wiki/File:Red_Line_platform_at_Roosevelt_(51246040149).jpg)
(Jacob G., 2021, CC BY-SA 2.0) suggests a 7:1 panel split roughly 40/20/40.
The photographed face points left to 95th/Dan Ryan and right to Howard.
`reverse` swaps only the destinations; the outward arrows and upright
two-line “Board here” stay in place. Other lines use the same estimated
layout, not separately verified installations. Neither photo is shipped.

## Inputs and geometry

`styleFor({ city, country, lat, lon })` returns a style ID or `undefined`.
See the [full list of style IDs and examples](demo/signs.js). Most styles
require a city name. City boxes and the polygons for New York, the French
Quarter and Waikīkī are approximate. Honolulu defaults to `honolulu`;
coordinates inside Waikīkī or the neighbourhood name select `waikiki`.
Los Angeles defaults to `los-angeles`; choose `los-angeles-historic` for
the [mid-century shotgun sign](https://militantangeleno.blogspot.com/2011/03/signs-of-times.html).
Supply coordinates for New Orleans or explicitly name the French Quarter.
Country codes are case-insensitive
(two-letter codes such as `US`, `GB`, `FR`, `DE`, `JP`, `HK`, `KR`). A conflicting country rules out
a match. `KR` alone selects Korea.

Choose `generic` yourself for a plain slate sign with the name as written, an optional smaller `name2` and `green: true` for a green plate. `styleFor` never picks it.

`Sign` requires `name`. Other fields are optional:

- `name2`: a second line, such as a romanisation, local script or short
  biography in Rio. `name3` adds a third line in Jerusalem, Urdu in Hyderabad
  or the Marathi district in Mumbai. [New Delhi](https://www.newindianexpress.com/cities/delhi/2024/Dec/20/delhi-diversity-signages-to-have-info-in-four-languages)
  takes Hindi, English, Punjabi and Urdu in `name` through `name4`. Guangzhou
  uses `name3` and `name4` for the left and right cross streets. No automatic
  translation is performed. In the French Quarter `name2`
  overrides the [sourced French names](src/names.ts). The list includes
  historical names; individual modern plates may differ.
- `block`: string or number; `arrow`: `'left'` or `'right'`, and `'both'` in
  Istanbul, İzmir, Ñuñoa, Talca, Temuco, El Golf and both Buenos Aires designs
  (which also take `'pedestrian'`); `suffixDirection`:
  e.g. `'W'` for a Los Angeles block.
- `outer`: the end away from the pole, `'left'` or `'right'`. Switch it for
  the back face of a Los Angeles, Korean, Tokyo or Hong Kong sign. It moves
  the slant, point or chevron without reversing the lettering or Korean range
  arrow. If omitted, the shape follows `arrow`, then defaults to `'left'`.
  In Buenos Aires `outer` selects the text side (default `'right'`); the
  arrow panel sits opposite, independently of traffic direction.
- `district`: postcode, district, neighbourhood or directional quadrant.
  `range: { from, to }` supplies addresses in Korea, Shanghai, Warsaw, Szczecin,
  Istanbul, Ankara, Santiago Centro, Temuco, Buenos Aires, Brisbane, `melbourne-old`, Rio and [São Paulo](https://www.cetsp.com.br/media/1469459/PlacaIdentVLogradRev00.pdf).
  São Paulo uses `block` for the CEP and `name2` for the short street name.
  In Chennai `district` is the zone and `block` the ward.
  In Shanghai, `suffixDirection: 'N'` selects the north/south axis and `outer: 'right'` swaps the ends.

`abbreviate(style, name)` returns the displayed `name`, `prefix` and `suffix`.
`measure` needs no canvas or loaded fonts. It returns total `width` and
`height`, `plate: { x, y, width, height }` for the main plate, and `outline`,
an array of polygons of `[x, y]` points. All coordinates are metres from the
top left, y down. Close each ring and union the solid parts; curves are sampled.
`draw` fits and centres the whole drawing in `{ width, height }` pixels, or
accepts pixels per metre as a number or `{ scale }`. It leaves the surrounding
pixels untouched, so clear reused canvases first.

Street fonts keep their natural proportions. Berlin uses [DINish](https://github.com/playbeing/dinish)
as a German road-sign approximation, not a replica of Berlin street lettering.
San Francisco, New York, both Los Angeles styles, Honolulu and Chicago use centre-line lettering.
San Francisco fits stock blanks by changing letter widths and spacing; names
too long for the narrowest series get a longer blank. Unsupported runs use
Overpass. Characters outside the bundled coverage, including Japanese,
Chinese, Bengali, Arabic outside Khartoum, Hebrew, Thai, Devanagari outside Pune, Gurmukhi, Kannada,
Gujarati, Tamil, Telugu, Ethiopic, Myanmar and uncommon Hangul,
require device fonts. Plain signs measure them
on a canvas when available and estimate by script otherwise. See [FONTS.md](FONTS.md) for file sizes and licenses.

## Development

Use `npm ci`, `npm test` and `npm run build`. Serve the repository root with
any static server and open `/demo/`, or run `npm run demo` and visit
`http://127.0.0.1:8000/demo/`. With Playwright Chromium installed,
`npm run preview` checks both renderers and a worker and saves `.pictures/`.

`npm run maker` builds the standalone Sign Maker in `maker/dist/`. Serve that
directory at `/signs/` or any other directory URL with a trailing slash.

The WOFF2 files and advances are checked in. Only regeneration (`npm run fonts`)
needs Python 3 with `fonttools[woff]`. The script reads Fontsource packages,
checks name reservations, subsets Gothic A1 and regenerates the inventory.
The two transit-only assets use the pinned sources in [FONTS.md](FONTS.md):
copy the upright Daikonic WOFF2 unchanged with its OFL and NOTICE, and run
`fonttools ttLib.woff2 compress MetroSongTC-Medium.ttf -o fonts/MetroSongTC-Medium.woff2`
with the upstream LICENSE alongside as `fonts/MetroSong-OFL.txt`.
Code, [Helsinki Enamel](scripts/helsinki.py), [Madrid Enamel](scripts/madrid.py) and [Madrid Tile](scripts/madrid_tiles.py): [MIT](LICENSE). Third-party fonts: SIL OFL 1.1 or Apache 2.0 (Roboto Slab).
