# Oszlopos kétcsarnokos prototípus

[Lumenfall automation] 2026-12-04, #78; a #58 integrációs PR része.

A külön `generatePillaredTwinDungeon(dayId)` generátor `pillared-twin-v1` verziót ad. A változatlan twin-hall-v1 25×19-es pályájának északi és déli termében egy-egy belső, entitásmentes padlómezőt fallá alakít. Mindkét oszlop négy oldalról megkerülhető. A két fő út, a termek határai és az entitások változatlanok. A `pillars` mező a két koordinátát tartalmazza; a `rooms` határoló téglalapokat jelent, amelyek belsejében már fal is lehet.

Ez külön prototípus, nincs a futamindításba bekötve. A rulesVersion 5, a mentések és a böngésző által betöltött modulok változatlanok. Új függőség nincs; a külön generátor 1287 bájt forrás.

## Ellenőrzés

- `npm test`: 204/204 sikeres, 0 kihagyott.
- 365 nap: pontosan két módosult mező, belső oszlopok négy padlószomszéddal, entitás-/folyosó-/kapuütközés kizárása, teljes összefüggőség és mindkét fő út önálló járhatósága.
- Három napi SHA-256 snapshot, ismételhetőség, hívási sorrend és módosítások elszigetelése, hibás dátumok és szökőnap.
- Natív Canvas: három nap × három környezet 1000×760 és 360×274 képei elkészültek. A kilencképes mobil kontaktlap és a december 4-i ködös desktop kép szemrevételezve.
- A Chromium indítása sikertelen: `/usr/lib/chromium/chromium` hiányzik. Valódi böngészős és fizikai mobilos teljesítményteszt nem futott.

## Előnézet

`CANVAS_MODULE=/path/to/@napi-rs/canvas/index.js node scripts/preview-pillared-twin.mjs /tmp/pillared-preview`

A Canvas modul csak az opcionális fejlesztői előnézethez kell. A prototípus későbbi játékbeli bekötése külön fejlesztési lépés; merge és élesítés nem történt.
