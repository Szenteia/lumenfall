# Környezeti őrzősisakok · 2026-11-29

[Lumenfall automation] A #73 napi lépés a #58 integrációs ágon a ködös őrzőknek keskeny, hátrahajló tarajt, a borostyán őrzőknek lépcsős legyeződíszt ad. A kristályváltozat és az ismeretlen/hiányzó témák alapértelmezett sisakja változatlan. Az eredeti anime/chibi formák kozmetikai eltérések, nem új ellenféltípusok.

A változtatás kizárólag a guard.js három sisakpoligonját érinti. A fej x=-10..10, y=-16..3 határokon belül marad 40 px-es mezőn. A szemek, rostély, test, HP-sáv, árnyék és animációs elmozdulások változatlanok. Nincs új asset, timer, mentett adat vagy RNG-hívás; a háttércache, a szimuláció és a mentésformátum változatlan.

## Ellenőrzések

- npm test: 190/190 sikeres, 0 kihagyott. Az előző 187 teszt és három új sisakteszt.
- Három eltérő fejgeometria színek nélkül is; geometriai határok és 20/40/80 px méretezés; determinisztikus rajz és Canvas-állapot visszaállítása. A kristályfej koordinátái az előző változattal egyeznek, a fallback hívások teljes rajza változatlan.
- A palettateszt a fej helyett a teljes többi geometria azonosságát ellenőrzi. A main-guard találatieffekt-felismerése a tényleges 10→15 px sugarakat azonosítja: az új sisak 0,-15 pontja önmagában nem találati effekt.
- Befagyasztott rajzbemenetek, lépés szélsőértékei és négyirányú együttes találat/támadás; a test elmozdulási korlátja 4 px marad. RulesVersion 1–4 export/import után azonos őrzőrajz, változatlan állapot.
- A meglévő main-integrációs, animációmegszakítási, reduced-motion, három pályaméretes és cache-tesztek sikeresek.
- Natív Canvas: három téma × nyugalom/lépés/támadás/találat kontaktlap szemrevételezve. Mindhárom teljes pálya 350 px szélességen és 1000×760 méretben: szereplők és tárgyak elkülönülnek. A sisakformák a nagyított nézetben jobban olvashatók.
- git diff --check sikeres.

Korlát: a Playwright Chromium indítását a hiányzó futtatható fájl akadályozta. A natív Canvas-kép és DOM-modell nem valódi böngészős vagy fizikai mobilos teljesítményteszt. Merge és éles telepítés nem történt.
