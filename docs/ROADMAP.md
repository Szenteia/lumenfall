# Termékterv

## Alapélmény

Stratégiai, megszakítható expedíciók. Saját kalandozó és céhkincstár. A játékos azzal versenyez, milyen értéket képes kimenteni a közös napi labirintusból. Kezdetben aszinkron verseny: nem szükséges egyszerre online lenni, és bármikor megállítható a játék. Élő PvP csak külön módként, későbbi döntés alapján.

## Elsődleges irányok · 2026-10-29-től

Tulajdonosi prioritás: nagyobb, látványosabb és változatosabb dungeonök, saját anime stílusú animált szereplőkkel. Eredeti világ és karakterek; ismert anime-szereplők átvétele nélkül. Minden napi feladat egy kicsi, önállóan befejezhető lépés.

1. Eredeti lámpáscéhes kalandozó, rövid lépés- és kardcsapás-animációval (már a projekt része). További őrzők, mozgás- és harci megjelenések külön lépésekben.
2. Eltérő vizuális dungeon-környezetek: Ködkő-romok, Borostyáncsarnok és Kristálykripta, saját fal-/padlórészletekkel és színvilággal (ennek a változásnak a hatóköre), a taktikai olvashatóság megőrzésével.
3. Pályaméret növelése verziózott, mentéskompatibilis módon; előtte a fix 17×13 feltételezések és mobilos kamera/zoom/pan kezelése. A régi expedíció nem generálódhat újra.
4. Eltérő terem- és útvonalstruktúrák, összefüggő bejárhatósággal, elérhető kijárattal és zsákmánnyal, determinisztikus napi feltételekkel.

Gyors betöltés, mobil/desktop teljesítmény és mentéskompatibilitás minden lépés követelménye. A fenti sorrend munkairány, nem a még hiányzó funkciók elkészültének állítása. Valódi mobil- és több-böngészős próbák továbbra is szükségesek.

## Termek és folyosók · első szerkezeti lépés

Az új, 2-es pályaszabály három külön termet kapcsol össze szűk, elágazó folyosókkal, napi seed alapján változó nyomvonallal és teremméretekkel. Ez a terem-/útvonalstruktúra első bővítése, még 17×13 méretben; nagyobb térkép és mobilos kamera továbbra is külön lépés. Az 1-es pályaszabályú és örökölt mentések saját térképpel folytathatók; új expedíció kapja a 2-es szabályt.

## Nagyobb dungeon · 2026-11-12

Az új expedíciók 3-as pályaszabállyal 21×15-ös, négytermes gyűrűpályát kapnak. Mentés, import/export, előnézetek, háttér és nagyítható nézet a szabályhoz tartozó méretet használja. Az örökölt és szabály-1/-2 futamok 17×13-as térképe megmarad. A főágra kerülés és az élesítés külön művelet.

## További tervezett lépések

- Lámpásmechanika: fényerő–észlelés–jutalom döntés; átlátható ellenséges szándékok.
- Három eltérő kezdő felszerelés; ranglistás módban egyenlő kezdő feltételek.
- Szerveroldali futamhitelesítés és globális napi ranglista.
- Céhes fejlődés, HU/EN felület, hang és akadálymentesítési finomítások.

A determinisztikus napi alap, a taktikai előnézetek, a mentésexport/import és az indítási mentésvédelem már a projekt részei.

## Napi ranglista tervezett szerződése

Időzóna: Europe/Budapest, nyári/téli időszámítással. A napi verseny éjfélkor zárul; a végleges lista az addig beérkezett és ellenőrzött eredményekből készül. A következő nap új seedet és külön versenyt kap. A lezárt lista nem változik új beküldéstől. A futamoknak dayId és rulesVersion azonosítójuk van.

Rangsor: kimentett érték csökkenő sorrendben; holtversenyben kevesebb kör, majd korábbi szerveroldali elfogadás. Egy játékos napi legjobb érvényes eredménye. Ranglistán nincsenek tartós statbónuszok a céhfejlődésből. A későbbi ranglistás futam kezdő állapotát a szerver adja; a kliens az akciósort küldi be, a szerver újraszimulálja. A localStorage pontszám soha nem hiteles ranglistaeredmény.

Felfüggesztett ranglistás futam: a mentés megmarad, de napi zárás után már nem kerülhet az előző napi versenybe; gyakorlóként folytatható. Nincs nyílt webszerverre titkos admin kulcsot tartalmazó frontend.

Szerveroldali tranzakció és dayId szerinti egyedi kulcs garantálja a lezárás idempotenciáját. Időzónás napváltás ellenőrzése minden eredményírásnál; külön szerveroldali ütemező éjfélkor lezár. Ezt a szolgáltatást még telepíteni kell; GitHub önmagában nem futtat folyamatos hiteles játék API-t. A tárhely és adatbázis kiválasztása külön megvalósítási lépés.

## Teljesítménycélok (mérés előtt célok)

Webes Canvas 2D alap; nincs WebGL követelmény vagy külső CDN. Eseményenkénti újrarajzolás; akció után rövid, véges animáció lehetséges. Üresjáratban nincs folyamatos render; csökkentett mozgás mellett azonnali állapotmegjelenítés. Chrome/Edge/Firefox/Safari, Android és iOS célzott tesztmátrix. Billentyűzet és touch, később gamepad. Jól olvasható UI 360 px-től, pálya zoom/pan kis képernyőre később. Assetekkel együtt külön betöltési keret és memória mérés.

## Integráció ellenőrzésre · 2026-11-19

A jelen ágon együtt szerepel a 21×15 négytermes gyűrűpálya, a három környezet fali díszei és mozaikjai, a rúnakapu és ereklyeládák, az őrpaletták és a játékos/őr járási, illetve játékos támadási animációi. A korábbi fejezetek történeti lépések; az új futam ezen az ágon rulesVersion 3. Ez még nem éles kiadás: a main és a GitHub Pages csak külön jóváhagyott összeolvasztás és telepítés után változhat. Részletek: [integrációs jegyzőkönyv](INTEGRATION_2026-11-19.md).

## Integráció frissítése · 2026-11-24

[Lumenfall automation] A #58 PR közös 21×15-ös változata a #60/#62/#64/#66 falárnyék-, karakterfej-, sarokdísz- és kardfény-fejlesztésekkel bővült. A régi mentések folytathatók. Ellenőrzések: [integráció](INTEGRATION_2026-11-24.md). A main és az éles oldal frissítéséhez továbbra is külön merge szükséges.

## Játszható csarnokdungeon · 2026-11-26

[Lumenfall automation] A #58 integrációs ágon az új futam rulesVersion 4-gyel, 25×19-es öttermes csarnokpályán indul. A hall-v1 generátor központi csarnokot és kerülőutakat ad; a korábbi szabályok és mentések megtartják saját méretüket. A három környezet, animációk és nagyítható nézet együtt működését az integrációs tesztek ellenőrzik. A főág és az éles oldal változatlan; a valódi böngészős és mobileszközös ellenőrzés még szükséges. [Jegyzőkönyv](INTEGRATION_2026-11-26.md).

## Őrzők harci visszajelzése · 2026-11-27

[Lumenfall automation] A #58 ágon a ténylegesen támadó őrzők rövid előrelendülést kapnak, a meglévő járás és találati reakció mellett. A harci szabályok és a mentések változatlanok. Részletek és tesztkorlátok: [GUARD_ATTACK.md](GUARD_ATTACK.md).

## Változatos padlómozaikok · 2026-11-28

[Lumenfall automation] A #58 ágon mindhárom környezet három eltérő padlómozaikot kapott, változatlan helyválasztással, mentésekkel és háttércache-sel. Részletek, 187 sikeres teszt és böngészős ellenőrzési korlát: [MOSAIC_VARIANTS.md](MOSAIC_VARIANTS.md). A főág és az éles oldal változatlan.

## Eltérő őrzősisakok · 2026-11-29

[Lumenfall automation] A #58 ágon a ködös és borostyán őrzők saját sisaksziluettet kaptak; a kristálysisak, a harci szabályok és mentések megmaradtak. A korábbi mozgás-/támadási animációk együtt működnek az új formákkal. [Tesztjegyzőkönyv](GUARD_HELMETS.md).

## Kétcsarnokos pályaprototípus · 2026-11-30

[Lumenfall automation] A #58 ágon külön twin-hall-v1 generátor készült: 25×19, négy terem, két független út a keleti kincsteremhez. Még nincs a játszható futamokba kötve; az alapértelmezett hall-v1/rules4 és minden mentés változatlan. [Leírás, tesztek és előnézet](TWIN_HALL.md).

## Játszható kétcsarnokos pálya · 2026-12-01

[Lumenfall automation] A #58 ágon az új expedíció rulesVersion 5-tel a 25×19-es twin-hall-v1 pályán indul. Az északi és déli út a keleti kincsteremhez vezet; a korábbi mentések saját térképpel folytathatók. 196 sikeres teszt, böngészős ellenőrzési korlát és kiadási állapot: [integrációs jegyzőkönyv](INTEGRATION_2026-12-01.md). A main és az éles oldal nem változott.


## 2026-12-02 — Saját céhzászlók (#76)

[Lumenfall automation] Három környezethez három eredeti, statikus céhzászló; legfeljebb négy determinisztikus faldekoráció, fényektől külön cellán. Háttércache-integráció és rules1–5 mentéskompatibilitás: 199/199 teszt sikeres. Natív Canvas képek ellenőrizve 360 px és desktop méretben; a böngészőpróbát hiányzó Chromium bináris blokkolja. Részletek: [WALL_BANNERS.md](WALL_BANNERS.md). A #58 integrációs PR része, nincs automatikus merge vagy élesítés.

## Lámpáslengés · 2026-12-03

[Lumenfall automation] A kalandozó lámpása a meglévő rövid járási animációhoz kapcsolódva finoman leng, megálláskor alaphelyzetbe tér. Csak kozmetikai változás, változatlan mentésekkel és háttércache-sel. 202/202 teszt sikeres; a valódi böngészőpróba hiányzó Chromium miatt nem futott. [Jegyzőkönyv](LANTERN_SWAY.md). A #58 PR része, merge és élesítés nélkül.

## Oszlopos kétcsarnokos prototípus · 2026-12-04

[Lumenfall automation] Külön pillared-twin-v1 generátor két belső, megkerülhető oszloppal; változatlan entitások és két járható fő út. Nincs futamindítási vagy mentésváltozás. 204 sikeres teszt; [jegyzőkönyv](PILLARED_TWIN.md). A #58 PR része, élesítés nélkül.

## Játszható oszlopos dungeon · 2026-12-05

[Lumenfall automation] A #58 ágon az új futam rulesVersion 6 / pillared-twin-v1 pályán indul. A korábbi mentések saját térképpel folytathatók. 210 sikeres teszt; böngészőpróba hiányzó Chromium miatt nem futott. [Jegyzőkönyv](INTEGRATION_2026-12-05.md). Nincs merge vagy élesítés.

## Tematikus oszlopok · 2026-12-07

[Lumenfall automation] Az izolált belső falmezők három környezethez illő oszloprajzot kapnak, a mentett térkép és játékszabályok módosítása nélkül. 215 sikeres teszt; natív Canvas előnézetek ellenőrizve, valódi böngészőpróba hiányzó Chromium miatt nem futott. [Jegyzőkönyv](THEMED_PILLARS.md). Külön PR a main ágra, automatikus merge nélkül.
