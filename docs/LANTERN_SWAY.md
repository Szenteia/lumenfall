[Lumenfall automation]

# Lámpáslengés — 2026-12-03 (#77)

A kalandozó lámpásának kerete és fénye a testhez kötött (-10.5, 2) felfüggesztési pont körül legfeljebb ±0,15 radiánt fordul. A meglévő 180 ms-os járási stride vezérli; a nulla végpont pontosan az eredeti rajzot adja. Támadáskor és őrző-only akciókor nincs hozzáadott lengés. Csökkentett mozgás és megszakítás a meglévő animációkezelőn át alaphelyzetet rajzol.

Csak a lámpás lokális transzformációja változik, saját save/restore párral. Nem változik a mentés, szimuláció, többi testrész vagy háttércache; nincs új időzítő, asset vagy függőség.

## Ellenőrzés

- npm test: 202/202 sikeres, 0 kihagyott. Három új lámpásteszt; a korábbi stride-teszt a lámpás külön ellenőrzött transzformációját kihagyva továbbra is pontosan a hat köpenycsúcs és két csizma változását követeli meg.
- Affin transzformációval számolt rajzhatárok, keret/fény együttmozgása, rögzített forgáspont, 20/40/80 px, négy irány, öt lépésfázis; érvénytelen és túl nagy stride, támadás, álló/őrző-only póz.
- Valódi main modul DOM/Canvas modelltesztje: lámpásforgás, azonnali mentés és HUD, szünet/lapelrejtés visszaállítása; a meglévő import-, új futam-, gyors akció- és reduced-motion tesztek is sikeresek. A testpozíció ellenőrzése most külön kezeli a lámpás helyi forgáspont-transzformációját.
- Animációkezelő és tényleges rajz együtt: megszakítás, késve visszaérő callback, reduced motion, nulla függő üresjárati frame. Rules1–5 export/import és sértetlen bemenet.
- Natív Canvas kontaktlap: három környezet padlószíne, négy irány, öt fázis, 1000 px és 360 px szélességen szemrevételezve. Ez képi ellenőrzés, nem valódi eszközteszt.
- Chromium headless indítás megkísérelve: /usr/lib/chromium/chromium hiányzik, exit 127. Valódi böngészős/fizikai mobilos próba és FPS-mérés nem történt.
- Futási forrás növekedése: 188 bájt; gzip-különbség 78 bájt, nem hálózati betöltésmérés. git diff --check sikeres.

A #58 integrációs feature PR frissítése; nincs automatikus merge vagy élesítés.
