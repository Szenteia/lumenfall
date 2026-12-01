# Játszható kétcsarnokos dungeon · 2026-12-01

[Lumenfall automation] A #75 javaslat megvalósítása a #58 integrációs ágon. Az új futam rulesVersion 5 és twin-hall-v1: 25×19 mező, négy terem, északi/déli út a keleti kincsteremhez. A generátor eredménye változatlan; a futam csak tiles/enemies/chests adatokat vesz át, diagnosztikai metaadatot nem tárol.

A rules1/2/3/4 és örökölt mentések térképe, haladása és kincstára megmarad; rules4 továbbra is hall-v1. Csak új expedíció vált rules5-re. A mentési kulcs és exportformátum változatlan. A meglévő méretfüggő megjelenítés, mentésvalidálás és játékszabályok kezelik az új térképet.

## Ellenőrzés

- Kiindulás: 192/192 teszt sikeres; változtatás után 196/196, nincs kihagyás.
- 365 új futam pontosan egyezik a twin-hall-v1 generátorral és export/import után is változatlan. A korábbi pályagenerátor-snapshotok, a két független út és éves bejárhatósági ellenőrzések változatlanul sikeresek.
- Megkezdett rules1–4 mentések pontos round-trip ellenőrzése; az új expedíció őrzi a kincstárat.
- Mindkét tényleges útvonalon keleti zsákmány és kijutás; ebben a navigációs tesztben az ellenfelek eltávolítva. A keleti terem harca, előnézete és harc utáni folytatás külön tesztben szerepel.
- Hibás méret, ismeretlen szabály és pályán kívüli entitás elutasítása.
- A valódi main.js DOM/Canvas tesztdublőrös integrációja rules5-tel is ellenőrzi a három környezetet, háttércache-t, véges animációkat, importot és nagyítható nézetet. Ezek nem valódi böngészőtesztek.
- Az újonnan betöltött generátormodul 2859 bájt nyersen, 1366 bájt gzip méretben. Nincs új külső asset vagy függőség; ez forrásméret-mérés, nem hálózati betöltési idő vagy mobilos FPS-mérés.
- git diff --check sikeres.

## Korlátok és kiadás

A Playwright Chromium indítás ténylegesen megkísérelve: a /usr/bin/chromium wrapper mögött hiányzik a /usr/lib/chromium/chromium bináris (exit 127). Ezért desktop/360 px valódi böngészős és fizikai mobilteszt nem készült; teljesítményt eszközön nem mértem. Kiadás előtt ezek még szükségesek.

A főág és az éles oldal változatlan. Ez tesztelt kód a nyitott integrációs PR-ban, nem éles kiadás és nem szerveroldalilag hitelesített ranglista.
