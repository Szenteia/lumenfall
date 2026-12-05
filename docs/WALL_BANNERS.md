[Lumenfall automation]

# Saját céhzászlók — 2026-12-02, #76

A Ködkő-romok szakadozott türkiz lámpászászlót, a Borostyáncsarnok arany lépcsőmotívumot, a Kristálykripta lila, hasított kristályzászlót kap. Mindhárom forma és jelkép saját rajz, külső asset nélkül.

A wallBanners kizárólag a geometriából választ legfeljebb négy, járható mezővel szomszédos falcellát. Kizárja a fali fények helyét; legalább négy mező Manhattan-távolságot tart. A rajz 40 px alapméreten a 6–34 px belső tartományban marad. Ismeretlen téma nem rajzol; hibás geometria nem ad díszt.

A drawDungeon statikus háttércache-ének része, nincs új animáció, renderciklus, futási függőség vagy RNG-hívás. Nem változik a térkép, ütközés, harc, bank vagy mentési formátum. A rules1–5 mentéseket a tesztek változatlanul visszatöltik.

## Ellenőrzés

- npm test: 199/199 sikeres (196 korábbi és 3 új teszt).
- Elhelyezés: 28 nap × öt szabályverzió, mindhárom pályaméret; determinisztikusság, ritkaság, szomszédság, fények kizárása, változatlan bemenet és mentés round-trip.
- Rajzolás és tényleges háttérintegráció: három téma × 20/40/80 px; határok, elkülönülő formák, állapotkezelés és cache-újrahasználat.
- Natív Canvas képi ellenőrzés: három különböző kétcsarnokos pálya, mindhárom téma; 360 px széles képek és 1000×760 desktop rajzok. A zászlók a falon belül maradnak, a járható terület és szereplők olvashatók.
- Böngészőindítás megkísérelve: a /usr/bin/chromium wrapper mögötti /usr/lib/chromium/chromium bináris hiányzik (127). Nincs igazolt böngészős vagy valódi mobileszközös próba, FPS- vagy betöltésmérés. A natív képek ezeket nem helyettesítik.
- Hozzáadott futási forrás: 2482 bájt; fájlonként gzip-elve 1125 bájt növekedés (nem HTTP-forgalommérés).

Az integráció a #58 feature PR része; automatikus merge és élesítés nélkül.
