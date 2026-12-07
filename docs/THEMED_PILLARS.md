# Tematikus oszlopok · 2026-12-07
[Lumenfall automation]

A mentett térkép négy oldalról járható belső falmezői saját oszloprajzot kapnak:
repedezett ködkő, faragott borostyánkő és kristálydíszes oszlop.
A talapzat, törzs és oszlopfő a 40×40-es cellán belül marad.
Fali lámpa, zászló és sarokdísz nem kerül az oszlopra; a meglévő padlóárnyék megmarad.
A régi pályák izolált falmezőire is ugyanaz a kozmetikai felismerés érvényes.
Nincs napi újragenerálás, új mentési mező vagy szabályverzió-váltás.

A meglévő háttércache tárolja a rajzot; nincs új animáció, függőség vagy hálózati asset.
A fények és zászlók helyválasztása változatlan, az oszlopra eső díszt csak kihagyjuk,
így a többi dísz helye nem rendeződik át.

## Ellenőrzés
- node --test: 215 sikeres, 0 hibás, 0 kihagyott.
- 365 seed: mindkét generált oszlop felismerése, változatlan bemenet.
- Három külön motívum, cellán belüli rajzolás, díszek kizárása.
- Rules1–6 mentés/export/import és játékmenet változatlansága; cache újrahasználata.
- Meglévő örökölt mentési, reduced-motion és main integrációs tesztek is sikeresek.
- Natív Canvas: három nap × három téma, 1000×760 és 360×274 előnézet;
  mobil kontaktlap és kristály desktop kép szemrevételezve.
- git diff --check sikeres.

Korlát: a valódi böngészőpróba nem futott, mert a Chromium indító mögül hiányzik
a /usr/lib/chromium/chromium bináris. Valódi mobileszközös teljesítménymérés
és interaktív zoom/próba nem történt; a natív képek ezeket nem helyettesítik.
Nincs automatikus merge vagy élesítés.

[Lumenfall automation] 2026-12-07: #80 és #81 teljes beszélgetése üres; a megkezdett munka befejezve. A teljes tesztcsomag frissen újrafuttatva: 215/215. A natív előnézet újragenerálva; a Chromium bináris továbbra is hiányzik.
