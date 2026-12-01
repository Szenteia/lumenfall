# Kétcsarnokos prototípus · 2026-11-30

[Lumenfall automation] A generateTwinHallDungeon(dayId) külön, determinisztikus 25×19-es pályagenerátor. Azonosítója twin-hall-v1; ez nem mentési rulesVersion. A játszható futam továbbra is rulesVersion 4 és hall-v1. A prototípus nincs bekötve a main importláncába, nincs új futambetöltési költség vagy mentésmigráció.

Négy terem: nyugati indulóterem (2,6), északi csarnok, keleti kincsterem, déli csarnok. Kapcsolataik egy ciklust alkotnak. A külön északi és déli sávok az egyik út lezárásakor is megőrzik a másik utat. A naphoz kötött helyi RNG változtatja a termek méretét/helyét és a folyosók kanyarjait. Három őrző (6/8/10 HP) és három láda kerül a pályára; az első láda a keleti teremben van. A kezdőmező körüli négy lépéses távolság védett.

A visszatérési érték: width, height, generatorVersion, rooms, corridors, tiles, enemies, chests. A folyosó-metaadat csak a termeken kívüli padlócellákat sorolja fel. Minden hívás friss adatokat ad. A meglévő hall-v1 és a futó játék moduljai változatlanok.

## Ellenőrzések

- npm test: 192/192 sikeres, 0 kihagyott. A korábbi 190 teszt változatlan.
- 365 nap: zárt perem, összefüggő padló, elkülönülő termek, pontos folyosó-metaadat, elérhető és nem ütköző entitások, védett indulómező és keleti láda.
- Az északi folyosók kizárásakor a déli út járható, és fordítva; mindkét ág kizárásakor a kincsterem nem érhető el. Az ellenőrzés a tényleges tiles alapján keres utat.
- Több mint 350 különböző padlótérkép a 365 napban. Ismételt/fordított hívássorrend, visszatérési érték módosításának elszigetelése, hibás dátumok és három rögzített napi SHA-256 snapshot.
- git diff --check sikeres. Nincs módosítás a daily/game, hall-dungeon, expeditionSize, save/transfer modulokban.
- Natív Canvas szemrevételezés: 2026-11-30, 2026-12-01, 2028-02-29 × három környezet 350 px-es képei; 2026-11-30 ködös változata 1000×760 méretben is. Két elkülönülő csarnok/út és olvasható szereplők/tárgyak.

## Reprodukálható előnézet

Fejlesztői Node környezetben, elérhető @napi-rs/canvas csomaggal:

```sh
node scripts/preview-twin-hall.mjs /tmp/lumenfall-twin-preview
```

A CANVAS_MODULE környezeti változóval megadható egy már telepített Canvas modul abszolút fájlútvonala is. A script kilenc 1000×760-as képet, kilenc 350 px széles kicsinyítést és egy kontaktlapot ír. Nem változtatja a játékot, és nem igényel új alkalmazásfüggőséget.

A képek nem valódi mobil- vagy böngészőtesztek. Fizikai eszközön teljesítményt nem mértem. A játszható bekötés, új szabályverzió és mentési tesztek külön későbbi lépés; merge/élesítés nem történt.

## Bekötés · 2026-12-01

[Lumenfall automation] A fenti november 30-i állapot történeti leírás. A generátor most rulesVersion 5-ként az új futamok alapja; kimenete és snapshotjai változatlanok. A rules4/hall-v1 és a korábbi mentések megmaradnak. [Játszható integráció és ellenőrzési korlátok](INTEGRATION_2026-12-01.md).
