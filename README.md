# sheetmetalsigns: street name sign generator

An open-source TypeScript library for drawing street signs on maps, in city
scenes and in the browser. Render inline SVG, Canvas or `OffscreenCanvas` in
a worker without runtime dependencies. Dimensions are visual estimates, not
fabrication specifications.

[Render a street sign](#render-a-street-sign) · [City and style catalog (JSON)](https://tactile.earth/signs/catalog.json) · [Agent guide](llms.txt)

[![Street signs from London, Tokyo, Oakland, Stanford, Paris and New York](maker/public/street-signs.png)](https://tactile.earth/signs/)

[Try Sign Maker](https://tactile.earth/signs/) to preview your street on
171 designs with 380 examples and download a transparent PNG. Local examples appear by default;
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
| 57, 67 | [Nanjing](https://tactile.earth/signs/#nanjing), [Shenyang](https://tactile.earth/signs/#shenyang) | Shared China layout based on [Nanjing guidelines](https://news.ifeng.com/c/7fa4r7Ifn8y), [Zhuangyuanjing](https://commons.wikimedia.org/wiki/File:Sign_of_Zhuangyuanjing_Lane.jpg) and [Shenyang’s colour and Pinyin rules](https://news.sohu.com/20110308/n279703461.shtml). End markers are illustrative; no terminus dots. |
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

[Fukuoka · Tenjin 2006](https://tactile.earth/signs/#fukuoka-tenjin) is a separate
historical design. Its gray face and green marker strip are based on
[GK Graphics’ photographs](https://www.gk-graphics.jp/archives/works/works-145)
of a [temporary pedestrian wayfinding trial](https://tenjin.keizai.biz/headline/801/),
not a citywide standard. Set `block` to a marker such as `#0` or leave it blank.

The regional examples include [Brisbane's CBD blade](https://docs.brisbane.qld.gov.au/standard-drawings/v23-City-Plan/3000-series-Traffic-management/BSD-3102-C-Street-name-plate-setout-sign-code-G5-2.pdf),
[Auckland's street-name blade](https://at.govt.nz/media/165098/1009-street-name-blade-design-all-other-cbd.pdf)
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
| `nyc`, `bart`, `chicago`, `sao-paulo` | Local Helvetica first, then Helvetica Neue, Arial and sans-serif. No Helvetica files are distributed. |
| `washington` | Local [Helvetica Now Medium](https://www.wmata.com/initiatives/plans-and-projects/wayfinding/wayfinding-faq.html), then the Helvetica stack. |
| `tube` | Daikonic Transit Sans 600, not Johnston. London street plates retain Archivo Narrow. |
| `metro`, `mrt` | Barlow Condensed for Paris and Singapore, in place of Parisine and [Stroudley](https://jooferj.github.io/resources/tsm/LTA%20Transit%20Signage%20Manual%20Volume%201.pdf). Singapore adds device Chinese and Tamil. |
| `muni`, `vta`, `skyline`, `mexico-city`, `bangkok` | [Barlow](https://github.com/jpt/barlow) 600, including Hawaiian ʻokina and kahakō. Thai uses device Noto Sans Thai when installed. Barlow is not the Bay Area's [FF Transit](https://mtc.ca.gov/sites/default/files/documents/2026-02/RegionalNetworkIdentityDesignGuide260217.pdf). |
| `mtr` | Local Source Sans 3, plus MetroSong TC for Han text only (4 MB). |
| `tokyo-metro`, `toei` | Device Japanese Gothic faces, including Noto Sans JP. |
| `stockholm`, `prague` | Overpass 600 instead of [SL Gothic](https://www.red-dot.org/project/sl-stockholm-public-transport-25816/) and [Metron](https://luc.devroye.org/fonts-48695.html). |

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
Chinese, Bengali, Arabic, Hebrew, Thai, Devanagari outside Pune, Gurmukhi, Kannada,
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
Code and [Helsinki Enamel](scripts/helsinki.py): [MIT](LICENSE). Third-party fonts: SIL OFL 1.1 or Apache 2.0 (Roboto Slab).
