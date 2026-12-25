# Chronos

**[Live demo](https://chronos-orpin-seven.vercel.app)**

![Historical story of Alexander the Great on 3D globe](https://github.com/user-attachments/assets/949bbdb8-cd4c-4784-a732-894a654dc222)

**An interactive 3D history atlas, in English and French.** Chronos has two ways in. **Stories** tell a chapter of history as a guided journey across the globe, one step at a time, with the people who made it. **Atlas** lets you pick any year from 3500 BCE to today and choose what to see: states and empires, dominant religions, language families, population density, trade routes and great events.

The globe looks like an engraved cabinet globe: vellum land, a dark ink sea, a fine graticule and washes of colour. Small 3D figures bring it to life: armies march, junks and galleys sail, caravans cross the desert, walled towns, temples and factories rise where the story goes. Front lines move, clouds drift, and the real sky turns behind. Most steps show a painting, a print or a museum piece from the period.

## Stories

Each story is a sequence of 10 to 16 steps. A step flies the camera somewhere, shows a short narration and only the one to three things that matter at that moment: an event, a route, the extent of an empire. Earlier steps stay on the globe as faint markers, so the story leaves a trail.

- **53 stories:** Mesopotamia, the Phoenicians and Carthage, the road of Buddhism, Ethiopia, Korea, Russia, Qing China, the American independences, the American West, the scramble for Africa, Egypt of the Pharaohs, the Persian Empire, Ancient Greece and Alexander, the Roman Empire and its fall, Imperial China, the Silk Road, the Bantu Expansion, Polynesian voyaging, the Vikings, the Islamic Golden Age, the Crusades, the empires of West Africa, the Mongol Empire, the Indian Ocean world, the empires of India, Southeast Asia, Byzantium, the Americas before 1492, Japan, the Renaissance and the Reformations, the slave trades, seven centuries of French and English rivalry, the Aztecs and the Incas, the Ottoman Empire, the Age of Sail, the Columbian Exchange, the French Revolution and Napoleon, the Industrial Revolution, the First and Second World Wars, decolonisation, the Cold War, the Space Race, the threads of silver, zero, plague, paper and printing, and the journeys of Xuanzang, Ibn Battuta, Zheng He and Olaudah Equiano.
- **Key figures:** each story introduces two to six people. Opening one shows their portrait, dates and role, and draws their life on the globe, place by place.
- **Play or step through:** autoplay paces each step by its length, and arrow keys or a swipe move between steps. "Learn more" opens a dossier with context, the geographic reason the event happened where it did, a primary source when one is genuine, and Wikipedia.
- **Acts, words and presentation:** stories are divided into acts with title cards, difficult words are explained on hover, and `P` turns a story into a full-screen presentation.
- **Sound:** optional ambience follows the place on screen, and optional music is improvised in a mode that evokes the region.
- **Share:** copy a link, save a poster, record a 15 second film, or copy code that embeds the current view in another page.
- **What is not known:** more than a hundred steps carry a short note on a debated date, figure or cause.
- **Borders of the time:** an optional switch shows the historical political map behind any step.

## Atlas

The atlas has a single background map and a few overlays, each with its own legend, so the globe never shows everything at once.

| Background map | Source |
| --- | --- |
| States and empires | Cliopatria polity borders, rasterised in a Web Worker, crossfading as the year changes |
| Dominant religions | Curated timelines of the majority religion of each modern country's population (approximate, drawn as soft zones) |
| Language families | Curated timelines of the majority language family of each modern country (approximate) |
| Population density | HYDE 3.2 grids at 28 dates, interpolated on the GPU |

Overlays: 369 world events across every region and era, 61 great trade routes labelled with their goods, the great cities of each period, and winds, currents and climate. Advanced tools add travel times by era, the edge of the known world for five cultures, and an outline comparison with another year.

**What was here?** Hovering names the state under the pointer. Clicking answers for the current year: the state that ruled the place, its dominant religion and language, the population density, the nearest great city and nearby world events. Any state can be followed through time: it keeps its colour while the others fade.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000; the proxy redirects to `/en` or `/fr` from the browser language (a cookie remembers an explicit choice). No configuration is needed. In production a service worker keeps the pages and data already visited available offline. `NEXT_PUBLIC_SITE_URL` sets the absolute base URL used in Open Graph images.

| Script | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Development, production build, production server |
| `npm run lint`, `npm run typecheck` | ESLint (Next.js rules) and TypeScript |
| `npm test` | Vitest unit and data-integrity suites |
| `npm run test:e2e` | Playwright end-to-end tests (set `PLAYWRIGHT_CHANNEL=chrome` to use an installed Chrome) |
| `npm run check:links` | Checks every Wikipedia slug (also run weekly in CI) |
| `npm run data:borders`, `data:elevation`, `data:population` | Rebuild the Cliopatria, ETOPO and HYDE derivatives from their sources |
| `npm run data:surface`, `data:glyphs`, `data:covers`, `data:credits` | Rebuild the painted globe, the map symbols, the story covers and the credits file |
| `npm run check:budget` | Fails when scripts, textures or images exceed their size budget (also run in CI) |
| `npm run data:illustrations`, `data:oldmaps`, `data:plates` | Rebuild the step pictures, the period maps and the plates of figures |
| `npm run data:territories`, `data:polities`, `data:regions`, `data:routes`, `data:cities` | Rebuild story territories, state sheets, regions, trade routes and city populations |
| `npm run data:sky`, `data:catalog`, `data:thumbs` | Rebuild the stars and clouds, the story catalog and the layer thumbnails |
| `npm run data:models` | Rebuild the 3D figures (needs Blender on the path) |

### Controls

| Input | Action |
| --- | --- |
| Drag / scroll | Orbit and zoom (yields the directed camera) |
| Double-click | Swoop down to a low view with the horizon; again to climb back |
| `Shift` + arrows, `+` / `-` | Orbit and zoom from the keyboard |
| `←` / `→` | Previous or next step in a story; ten years back or forward in the atlas (`Alt` for a century) |
| `Space` | Play or pause |
| `P` | Present the story full screen |
| Scroll over the atlas timeline | Zoom the timeline around the pointer |
| `Cmd+K` / `Ctrl+K` | Search stories, people, events, or type a year such as `1789` or `52 BC` |
| `Esc` | Close the open card |

## Architecture

```
src/
  app/[lang]/        Localised page with metadata; app/api/og renders share images
  components/story/  Story panel, step timeline, figure card, narration
  components/atlas/  Layer panel, legends, atlas timeline, place card, world event card
  components/hud/    Top bar and mode switch, search palette, labels, first-use hint, playback and hotkeys
  components/landing/ Welcome page and story cards
  audio/             Ambience, improvised period music
  components/ui/     Icons, bottom sheet, switches, error boundary
  data/              Stories (campaigns and trails), catalog, world events, trade routes, region timelines
  geo/               Spherical math, land mask, relief, borders, regions, population, travel solver
  i18n/              Locale config, dictionaries, French translations of every story and dataset
  scene/             React Three Fiber layers
  shaders/           GLSL for the globe, atmosphere, raster overlays, territories, population, routes, markers, lights
  store/             Zustand stores (time and mode, atlas layers, world data, polities)
  workers/           Travel-time and border rasterisation workers
scripts/             Painted surface, symbols, covers, credits, catalogs, borders, elevation, population, sky, 3D models, link checks
```

Scene layers read the stores transiently inside `useFrame`, so playback never triggers React renders in the render loop. Every layer eases in and out over time instead of popping, raster overlays crossfade between dates, and stories load on demand from a lightweight catalog.

## Data model

A story is a chronicle (events, routes, territories) plus a story layer: an era, ordered steps that each reference the events, routes, territories and figures they show, and key figures with dated places. French translations mirror every field and are merged at load time. Validators in `.claude/scratch` check ids, dates, coordinates, Wikipedia titles, French coverage and typography.

## Quality and performance

- **Tests:** Vitest covers spherical math, the travel solver, the catalog, the integrity of every story and translation, narration parsing, cover licences, the atlas timeline and its zoom, region timelines and population decoding. Playwright covers the welcome page, stories, figures, search, shared links, atlas layers, place lookups, state following, the French locale, sound, film recording, embedding, offline use and the presentation mode. Ten reference views can be compared with `VISUAL=1`. GitHub Actions runs lint, typecheck, unit tests, build and end-to-end tests on every push, plus a weekly Wikipedia link check.
- **One textured globe:** land, sea, rivers and coastlines are drawn by a single shader from a painted texture and a distance field, with no post-processing. Layers above it do not write depth, which removes flicker while moving.
- **Steady frame rate:** the renderer lowers its resolution when frames run late and restores it afterwards; the frame rate drops when nothing moves. Quality tiers can be set by hand in settings.
- **3D figures:** More than 200 models are built by Python scripts in Blender, packed in a compact binary format, instanced, and animated in the vertex shader. A screen-space test keeps them from crowding.
- **Accessibility:** the map has a keyboard-reachable list of its objects with a text description, palettes are tested for the three common kinds of colour blindness, and motion can be reduced or the figures alone held still. An automated audit checks seven views against WCAG AA.
- **Off the main thread and lazy:** travel times and border rasterisation run in Web Workers, and stories, world data and large textures load on demand.
- **Safe failure:** each globe layer has its own error boundary, and the stories stay readable without WebGL.

## Data sources and credits

- Historical borders: **Cliopatria**, Seshat Global History Databank (Bennett et al. 2025, *Scientific Data* 12, 247), CC BY 4.0. See `public/data/borders/ATTRIBUTION.md`.
- Population: **HYDE 3.2.1** (Klein Goldewijk et al., PBL Netherlands Environmental Assessment Agency), CC BY 3.0, aggregated to one degree. See `public/data/population/ATTRIBUTION.md`.
- Relief and bathymetry: **NOAA NCEI ETOPO 2022** (public domain). See `public/data/ELEVATION_ATTRIBUTION.md`.
- Painted relief, rivers, lakes, coastlines and country outlines: **Natural Earth** (public domain).
- Map symbols: **Lucide** (ISC). Stars and constellations: **d3-celestial** by Olaf Frohn (BSD 3-Clause). 3D figures: modelled for Chronos.
- Story covers: **Wikimedia Commons**, public domain, CC0 or CC BY. Every work is listed with its author and licence in `public/CREDITS.md` and on the "Sources and method" page.
- Religion and language timelines, stories, world events and trade routes: written for Chronos from standard references; the religion and language maps are explicit approximations.
- Step pictures: **Wikimedia Commons**, **Wellcome Collection** and **Cleveland Museum of Art**, public domain, CC0 or CC BY, listed in `public/CREDITS.md`. Portraits, summaries and the pictures still missing: **Wikipedia** REST API, fetched at runtime.
- City populations: **Reba, Reitsma and Seto 2016** (CC BY 4.0).

## License

MIT — see [LICENSE](LICENSE). Third-party data keeps its own license as listed above.
