# PAWITRA · Penanggungan 3D Terrain HUD (PWA)

Offline-capable 3D terrain HUD: Sun light, shadows, sky, celestial arcs (ALT/AZ/δ/H), gnomon shadow, WMMHR2025 north reference.

## Files (upload all to the repo root)
`index.html` (1.4 MB) · `data-tex.js` (5.2 MB) · `data-ix.js` (19.7 MB) · `data-mikro.js` (6.8 MB) · `data-dem.js` (4.1 MB) · `data-rbi.js` (3.0 MB) · `sw.js` · `manifest.webmanifest` · `favicon.svg` · `icon-192.png` · `icon-512.png` · `icon-maskable-512.png` · `apple-touch-icon.png`

The app is split into several files because GitHub's web upload accepts at most 25 MB per file (the single-file build is 27.7 MB). `index.html` loads the five `data-*.js` files in order; all five must be in the repo root. The manifest and icon set (`favicon.svg`, 192/512 px icons, a maskable icon and the Apple touch icon) are included.

## Deploy on GitHub Pages
Repository: https://github.com/rakawi182/PAWITRA-DNS29
App URL: **https://rakawi182.github.io/PAWITRA-DNS29/**

1. Upload all files in this folder to the root of the repository (`index.html` must be in the root, not in a sub-folder).
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch** → branch `main`, folder `/ (root)` → Save. Wait 1-2 minutes.
3. Open the App URL in Chrome (Android) while online and wait until the terrain is fully drawn. This first visit fills the offline cache.
4. ⋮ → Install app (or tap INSTALL in the toast). After that the app starts without signal.

## GPS (needs HTTPS, so GitHub Pages)
Tap the crosshair button on the right. A blue marker with an accuracy circle is draped on the terrain.
- **Status:** `searching N s`, `fix ±N m`, `coarse` (accuracy over 100 m, usually a network fix), `old N s` (no update for 10 s), `denied`, `unavailable`, `needs HTTPS`, `no GPS API`, with a hint line.
- **Target:** the tapped point (pin). Shows geodesic distance (WGS84, Vincenty), bearing in the chosen north (TRUE / MAG / GRID), bearing uncertainty `atan(accuracy / distance)` and height difference. A line is draped from you to the target.
- **Height:** GPS altitude is converted to orthometric height with the **EGM2008 height anomaly grid** (112-113°E, 8-7°S, 0.01°, embedded as 27 KB) and compared with the DEM (`GPS−DEM`). Android reports ellipsoidal height, iOS reports MSL: the `ALT ELL/MSL` button sets which one your phone gives.
- **OBS GPS / PIN:** use your GPS position, or the pin, as the observer for the Sun, shadow and celestial arcs. Point A (MEASURE) still takes priority.
- **CENTER** moves the camera to your position.
- Outside the 24 km DEM area the marker is hidden and the bar says so.

## Offline behaviour
- `sw.js` caches the app (about 41 MB) and Three.js r128 (5 scripts from jsDelivr) on first visit. Cache-first: the app is not downloaded again on every launch.
- Persistent storage is requested so the browser is less likely to evict the cache.
- A toast shows when the device goes offline or online.

## Display
Plinth with elevation reference lines (every 100 m, DEM datum), graticule floor (0.05°), 5 km scale bar and an Overview button. Presentation only; terrain data and measurements are unchanged. The plinth can be switched off in the Layers panel.

## Geology layer
Optional layer (Layers panel, off by default): Pandaan 1608-13 geological map by remote-sensing interpretation, 1:50,000 (Badan Geologi, Pusat Survei Geologi, 2013), colour-classified from the scanned map and resampled to the DEM frame. Indicative only; many units share almost the same legend colour, which the panel lists. Source map: not for sale. Penanggungan unit list after Paripurno et al. 2018, IOP Conf. Ser.: Earth Environ. Sci. 212, 012045 (CC BY 3.0).

## NDMI layer
Optional layer (droplet button or Layers panel, off by default): Sentinel-2 L2A NDMI of 14 Oct 2026, averaged 2×2 to 20 m and placed on the DEM grid (`data-ndmi.js`, cached like the other data files; raise `?v=` in `index.html` and `sw.js` if it is replaced).

## Lithology layer
Optional layer (mountain button or Layers panel, off by default): Badan Geologi hydrogeology map layer “Litologi Akuifer”, vector polygons (8 lithology classes with permeability class and age) clipped to the 24 km box and drawn from the vectors. Regional generalisation: no formation names and no faults.

## Geology, ground-movement, aquifer, fault layers
Optional layers (Layers panel, off by default; the choice is remembered), vector data from the Kebijakan Satu Peta service (BIG / Badan Geologi), clipped to the 24 km box and embedded in `index.html`:
- **Geology 1:100,000** (layer 8): 8 units, drawn from the polygons. Different map from the Pandaan 1:50,000 raster layer, so codes and boundaries do not match one to one.
- **Ground movement** (layer 13): 4 susceptibility zones (very low to high), year 2016. A susceptibility map, not a hazard or risk map.
- **Aquifer productivity** (layer 16): 7 units (aquifer type, productivity class, yield class). Regional map, does not replace a well test.
- **Faults and lineaments** (layers 44 and 9): 2 active faults (JM 48, JM 62; 1:1,000,000 compilation, so indicative only) and 3 lineaments of undefined type, draped on the terrain.

Tapping the terrain shows the unit of every active layer (lines within about 200 m). Display layers only; terrain data and measurements are unchanged.

## Updating
Change `CACHE` in `sw.js` (for example `pawitra-v24`) whenever `index.html` changes. If a `data-*.js` file changes, raise its `?v=` in both `index.html` and the `DATA` list in `sw.js`. Installed copies show "New version ready · RELOAD".

## Notes
- Service workers, GPS and motion sensors need HTTPS (GitHub Pages) or localhost. They do not run from `file://` or `content://`.
- The first visit must be online so Three.js can be cached.

## RBI 1:25.000 layers (BIG)
The Layers panel has an RBI section (contours, rivers, road classes, land cover, boundaries, facility points, village and hamlet names). All layers are off by default; the choice is remembered between sessions. Data: © BIG, clipped to the 24 km area.

## 24 km frame
Terrain, Sentinel-2 (12 Aug and 14 Oct 2026), WorldCover, OSM roads/trails/streams/POI cover 24 x 24 km centred on the summit (DEM 20 m grid). RBI 1:25,000 layers (BIG) cover the full 24 km (Mojokerto, Pasuruan and Sidoarjo sheets).

## Search, profile and terrain layers
- **Name search:** the *Go to* box (POINT tab) accepts a place name or coordinates. Typing shows up to 8 matches (POI, villages, sub-districts, hamlets, settlements, peaks, water; about 1,400 names). Tap one to set the target and fly there. GO, → A and → B also take names.
- **Elevation profile:** Summit → target (POINT) and A → B (MEASURE) now show ascent/descent, maximum and mean slope, and a touch cursor (distance, height, slope) with a marker on the terrain.
- **Slope and Aspect** (Base imagery): from the 20 m DEM, Horn method, with legends.
- **LRM, SVF and Hillshade** (Base imagery): micro-relief from DEMNAS 8 m (local relief model, sky-view factor, multi-direction hillshade). DEMNAS is a surface model with cell-like noise at 30-50 m, so terraces under forest canopy are not reliably resolved. DEMNAS © BIG.
