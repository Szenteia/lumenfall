# Hajtincsek járási mozgása

A drawAdventurerHead opcionális stride értéke -1..1 közé korlátozott. A -10 helyi y-koordinátánál és fölötte lévő hajpontok rögzítettek; alatta a vízszintes elmozdulás folyamatosan nő, maximum 1 pixelig. A bal profil tükrözi az elmozdulást. A haj fényfoltjai ugyanazt a deformációt kapják, az arc és szemek változatlanok.

A drawAdventurer a meglévő, támadáskor kikapcsolt step értéket továbbítja. Nincs új időzítő vagy tárolt állapot; a motion vezérlő végén, megszakításkor és csökkentett mozgásnál a szokásos nyugalmi rajz áll helyre.

Ellenőrzés: node --test. A fejgeometria tesztje négy irányban ellenőrzi az egy pixeles határt, a hajtöveket, az arcot, az érvénytelen bemeneteket és a támadás alatti változatlanságot. A meglévő motion és mentés/import/export regressziók is futnak.

Fejlesztői előnézet: CANVAS_MODULE=<native Canvas module> node scripts/preview-hair.mjs. Négy irány, öt járási fázis. A scripts/preview-pillared-runtime.mjs a teljes pályák asztali és 360 px széles változatait adja. Ezek natív Canvas képek, nem böngészőtesztek. Ebben a környezetben a Chromium binárisa hiányzik; valódi böngészős és mobilos ellenőrzés még szükséges.
