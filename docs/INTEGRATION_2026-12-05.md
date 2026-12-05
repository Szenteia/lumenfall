# Játszható oszlopos kétcsarnokos dungeon

[Lumenfall automation] 2026-12-05 · #79 · #58 integrációs ág.

Új expedíció: rulesVersion 6, pillared-twin-v1, 25×19. Az északi és déli csarnok belső oszlopa fal, négy oldalán megkerülhető. A generátor változatlan; csak tiles/enemies/chests kerül a futamba. A mentésformátum és tárhelykulcs megmarad. A korábbi rules1–5 és örökölt futam saját pályával folytatható; csak új futam vált, a bank megőrzésével. A rules5 explicit generálása változatlan twin-hall-v1.

## Ellenőrzés

- Kiindulás: 204/204; végső teljes npm test: 210/210 sikeres, 0 kihagyott.
- 365 rules6 futam generátor-egyezése, export/import és metaadatok kizárása; 365 explicit rules5 és korábbi snapshotok továbbra is ellenőrizve.
- Mindkét fő út valódi step lépésekkel a keleti ládához és vissza, kijutás és bankolás. E navigációs tesztben az őröket eltávolítjuk; a keleti harcot külön rögzített őrpozícióval ellenőrizzük.
- Oszlopba lépés és előnézet blokkolt, nem fogyaszt kört; átellenes őr falon nem lép át; négy lépéses megkerülés és tényleges kapuút. Ezek izolált, dokumentált elhelyezési fixture-ök, nem nehézségi egyensúlytesztek.
- Örökölt/rules1–6 aktív, kijutott, elbukott mentések; napváltás, bankmegőrzés, változatlan régi állapot, hibás verzió/geometria elutasítása.
- Valódi main modul modellezett DOM/Canvas környezetben: rules6 eredeti térképe mindhárom témával, szereplőkkel; import, méret, HUD, animáció és háttércache. Rules5 regresszió megmarad. A cache-teszt új térképnél ténylegesen padlómezőt változtat meg; a korábbi mesterséges térkép (1,1) pontja itt eleve fal volt.
- Natív Canvas: három nap × három téma desktop és 360 px képei elkészültek. Mobil kontaktlap és december 5-i kristály desktop szemrevételezve. Újragenerálás: CANVAS_MODULE=/path/to/@napi-rs/canvas/index.js node scripts/preview-pillared-runtime.mjs /tmp/pillared-runtime-preview.
- Chromium nem indult: /usr/lib/chromium/chromium hiányzik. Valódi böngészős touch/pan és fizikai mobileszköz-teljesítmény nem tesztelt.
- Nincs új függőség vagy renderciklus. A módosított futási forrás +207 bájt; az eddig csak prototípusként használt generátor további 1287 bájt betöltendő forrás. Ez nem hálózaton vagy eszközön mért teljesítmény.

A teljes issue-beszélgetés 14:00 után üres volt. A meglévő #58 PR frissül, nincs duplikált PR, automatikus merge vagy élesítés.
