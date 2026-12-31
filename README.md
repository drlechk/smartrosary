# Smart Rosary

Smart Rosary is a handheld, touchscreen rosary for following prayers bead by bead. Choose a mystery or chaplet, pray silently or with spoken guidance on supported devices, and keep a personal prayer history. The device works on its own. Connect over Bluetooth to review statistics, manage intentions or change settings from a browser or phone.

[Explore Smart Rosary](https://drlechk.github.io/smartrosary/) · [Quick Start](https://drlechk.github.io/smartrosary-howto/) · [Install firmware](https://drlechk.github.io/smartrosary-web-installer/) · [Open the dashboard](https://drlechk.github.io/smartrosary-dashboard/) · [Get the Companion app](https://drlechk.github.io/smartrosary/app.html)

<a href="https://buymeacoffee.com/drlechk"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy me a coffee" width="180"></a>

## What’s next

Here are three ideas I’d like to explore for Smart Rosary.

- **Reflections on the mysteries (*rozważania*).** An optional short meditation before each decade to help you focus on the mystery.
- **More languages.** Bring the menus, mystery texts and spoken guidance to more people in their own language.
- **Saints as narrators.** Expand the choice of voices for spoken guidance, including the voices of saints where suitable recordings and permission to use them are available. Thank you for the inspiration, Olivia!

## Repositories by feature

| Feature | Repository | What it provides |
| --- | --- | --- |
| Device firmware | **Public repository coming soon** | Prayer sequences, touch and button controls, audio playback, display drivers, local storage and Bluetooth communication. |
| Smart Rosary Companion | **Public repository coming soon** | Mobile pairing, live prayer view, settings, backups and updates. The Android app is already available from the Companion page. |
| Website and downloads | [smartrosary](https://github.com/drlechk/smartrosary) | Product information, device comparisons, Companion downloads and privacy information. |
| Setup and updates | [smartrosary-web-installer](https://github.com/drlechk/smartrosary-web-installer) | USB installation, Bluetooth updates and packages for each device model. |
| Browser controls | [smartrosary-dashboard](https://github.com/drlechk/smartrosary-dashboard) | Live view, device settings, statistics, wallpaper management, backups and integrated history and intentions editors. |
| Prayer log | [smartrosary-history-editor](https://github.com/drlechk/smartrosary-history-editor) | Standalone tools for opening and editing a local `history.bin` without pairing. |
| Intentions | [smartrosary-intentions](https://github.com/drlechk/smartrosary-intentions) | Shared prayer intentions and package definitions. |
| Intentions editor | [smartrosary-intentions-editor](https://github.com/drlechk/smartrosary-intentions-editor) | Prepare individual intentions and schedules, preview text and export device data. |
| Languages | [smartrosary-language](https://github.com/drlechk/smartrosary-language) | Translated device menus, prayers and mystery texts used by the installer and instructional previews. |
| Spoken prayer | [smartrosary-audio](https://github.com/drlechk/smartrosary-audio) | Speech text, recordings, voices and tools for building audio packages. |
| Artwork | [smartrosary-wallpaper](https://github.com/drlechk/smartrosary-wallpaper) | Painted and graphic wallpapers, source images and package manifests for different screen shapes. |
| Instructions | [smartrosary-howto](https://github.com/drlechk/smartrosary-howto) | Interactive Quick Start, device manual, Companion guide and dashboard help. |

The language editor is used to prepare and validate device translations. The mockup project supplies device illustrations for the website and guides. These tools currently have no public source links.

## Website maintenance

The header and mobile menu link to the dashboard, web installer and instructions. The editor tiles and sitemap link to the History and Intentions sections of the dashboard. The dashboard opens the requested section after Bluetooth synchronization. To edit local files without connecting, use the [standalone history editor](https://drlechk.github.io/smartrosary-history-editor/) or [standalone intentions editor](https://drlechk.github.io/smartrosary-intentions-editor/).

The Smart Rosary logo opens the [product home page](https://drlechk.github.io/smartrosary/).

Links pass the chosen language using `lang` (the audio catalogue uses `ui` for the interface). The homepage rotates seven Companion views. The [Companion page](pages/app.html) shows 17 captioned views including the optional download summary, SD package, planner and remote control. The gallery advances every eight seconds while in view, pauses for zoom or reduced motion and supports manual navigation. Both pages use Flutter captures with sample data in six languages and two themes. Keep the filenames under `design/companion/` in sync with `src/feature-tours.ts` and the [illustrated app guide](https://drlechk.github.io/smartrosary-howto/howto/companion.html?lang=en).

The language list under the product highlights shows the eight device menu and prayer audio languages available in the installer. Language names are written in their own language. Flags are decorative, with the Vatican flag representing Latin. The website language selector remains separate.

The [hands-free prayer section](https://drlechk.github.io/smartrosary/#voices) links to the voice setup chapter and plays the opening of the Hail Mary on request. The sample language defaults to the site language. Check both speakers for all eight languages when updating the audio catalogue. The player reads `chatterbox/<language>-<speaker>/030.mp3` from Smart Rosary Audio.

The device tour reads the [published firmware version](https://drlechk.github.io/smartrosary-web-installer/manifest.json) as text. It uses the portrait screens from the [device manual](https://github.com/drlechk/smartrosary-howto/tree/main/howto/screens) for the selected language. Only a fully decoded set replaces the local screenshots. The version remains visible on phones and in both themes.

Run `node scripts/sync-rosary.mjs` with the installer and manual checked out alongside this repository, then `npm run compile` and `npm run build` to refresh the offline copy. The official build runs this step with the published installer manifest and the current manual. The live page checks again at load time, so later firmware releases reach visitors without waiting for another site build.

The travel case below the Dashboard uses a local copy of the case guide's `src/case-motion.ts` and `design/case-motion.webp`. Update them together with the two transparent endpoint previews after a geometry change. The animation loads on demand and is skipped for reduced motion.

The project motto and device caption follow the selected website language in `src/hardware.ts`. The transparent Waveshare mockup uses two separate local WebP files. When the firmware UI or the painted Fátima wallpaper changes, refresh `design/rosary-portrait.webp` from the 368 × 448 portrait simulator with no mystery selected, bead index 7 and the clock at 12:00. Set the image’s `?v=` in `index.html` to the first ten hex digits of its SHA-256 digest. The enclosing glass and perspective are handled by `design/landing.css`.

The hardware section refers to [Waveshare 1.8 V2](https://docs.waveshare.com/ESP32-S3-Touch-AMOLED-1.8), the CO5300/CST820 revision used by the portrait and landscape firmware. Check the linked installer profiles on updates. Smart Rosary does not sell hardware. Browser capability notices belong to the device tools.

## What is in this repository

- [pages/](pages/) contains the [home page](pages/index.html), [Companion downloads](pages/app.html), [privacy policy](pages/privacy.html), their six language variants and the [sitemap](pages/sitemap.xml). Keep the project links and both dashboard editor bookmarks in sync.
- `pages/wa/` contains the WhatsApp share pages and their preview images. The favicon, Google verification file and APK changelog also live in `pages/`.
- `design/` holds shared styles, images and the generated browser bundle. Edit its TypeScript sources in `src/`.
- `downloads/` holds versioned Android APKs and `smartrosary-companion-latest.apk`.
- `dist/` is the generated site. The build publishes the contents of `pages/` at the site root alongside shared assets. Public URLs do not include `pages/`.

The default build omits the personal story, its images, navigation and sitemap entries. Historical commits may still contain previous versions.

## Local development

Build the site before previewing it so that relative links to shared images, styles and downloads resolve.

```sh
npm ci
npm run build
python3 -m http.server 8000 --directory dist
```

Open [the local site](http://localhost:8000/). After source changes run `npm run compile` and `npm run build` again.

## Release notes

The site links to hosted SmartRosary services such as:

- Dashboard: `https://drlechk.github.io/smartrosary-dashboard/`
- [Desktop app for macOS, Windows and Linux](https://drlechk.github.io/smartrosary-desktop-app/)
- Web installer: `https://drlechk.github.io/smartrosary-web-installer/`
- Intentions editor: `https://drlechk.github.io/smartrosary-dashboard/#intentionsEditorTitle`
- History editor: `https://drlechk.github.io/smartrosary-dashboard/#historyEditorTitle`
- How-to pages: `https://drlechk.github.io/smartrosary-howto/`

When publishing a new Android APK, update `downloads/`, `pages/app-changelog.js`, and the latest APK alias together.

## Validation

Check `dist/index.html`, `dist/app.html`, and `dist/privacy.html` in a browser after changes. Run the automated checks described under Web release.

## Search and translations

Run `npm run compile` after editing the three original HTML pages in `pages/`, translation sources or APK metadata. Commit the regenerated language pages and sitemap together. The original addresses still accept `?lang=` and act as the default destinations. Each translated page has a stable address, rendered text, a canonical link and reciprocal language links. The landing page uses the hand photo as its preferred preview. The app uses the localized statistics screen. Keep the WhatsApp redirects out of the sitemap.

The [host sitemap](https://drlechk.github.io/sitemap.xml) covers the related projects as well. If the set of URLs or images changes, run `node build-sitemap.mjs` in the drlechk.github.io repository after deployment and publish the updated sitemap there.

## Web release

Use Node.js 22 or newer and npm. The build includes the current versioned APK and its latest alias. Older downloads remain in the repository. The Pages build also keeps the previous version for cached links. On release, add the next retired APK to the exclusions in `_config.yml`. Keep the versioned download, fallback HTML metadata and cache key in `pages/app.html` in sync with `pages/app-changelog.js`. Include translations for all six languages. The release tests verify both APK digests and the current changelog.

```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --directory dist
```

Edit the TypeScript in `src/` and run `npm run compile` to refresh the checked-in browser entry. The build checks that it matches and stages only public assets in `dist/`. The workflow runs on main pushes, v-prefixed tags, published releases and manual dispatch. CI uploads the static web artifact. Only the official repository deploys the main branch to GitHub Pages through Actions.

Refresh the parish screen in the host repository at `smartrosary-story/images/pmk.png` alongside the Fátima preview. Use the same portrait capture state and the original `img-368x448-png/pmkdus.png` wallpaper. The annual and monthly list previews in `about.css` and `calendar.js` follow the firmware colors and scroll focus. The official build fingerprints the parish PNG, photo overlays and both stylesheets. Verify the About page in all six languages and run the Rosary Lab display checks before publishing.

The six personal stories and their artwork live in the separate website repository under `smartrosary-story/`. The official workflow imports a pinned revision after the standard tests. For changes, update that source first and then its commit in `.github/workflows/web.yml`. The same workflow pins the calendar in `smartrosary-intentions/intentions-data.json`. The About example uses local dates. The package list, Spiritual Adoption entry, monthly labels and prayer all follow the page language. The Living Rosary example pairs each papal intention with its own year and month. Its December 2026 decade runs through 3 January 2027. The next assignment starts on 4 January. Without a known assignment the page shows only the intention. For 2026 only, the build can use the reviewed Düsseldorf calendar and its local renditions. All other years require an explicit papal edition. This display does not rename or change downloadable packages. It checks the public catalogue only when the built version lacks that year. To preview locally with the story repository one level above the Smart Rosary group and the intentions repository beside this checkout, run `node scripts/search.mjs --story ../../drlechk.github.io/smartrosary-story` after the standard build, then `SMARTROSARY_OFFICIAL=1 npm test`. This writes only to `dist/`. Run `npm run build` again to return to the default site.

## Prayer guides

Keep the device manual link in the first product example. The beginner
section underneath links to the Holy See for the Rosary and Vatican News
for the Divine Mercy Chaplet. In Polish, the Rosary link points to paragraph
29 of Rosarium Virginis Mariae. The Chaplet of Peace opens locally. Its
Vatican link provides background on Medjugorje. Check all six languages
in the static output and after switching language.

## Landing page banner

The welcome emblem stays for three seconds. The following eight-second views alternate between four groups of Marian sites, saints, images of Jesus and individual mysteries of the Holy Rosary. Each Marian or mystery group shows three distinct paintings chosen at random. Each Jesus group shows one. The star, chalice, cross or crown marks the corresponding set in the firmware colour. Each scene has its own short reflection. The order is shuffled on page load. Previous and Next step through that same sequence and preserve the pause setting. Playback stops off screen. With reduced motion enabled the banner starts paused and visitors can still browse or start playback.

The header shares the gallery request for the [wallpaper manifest](https://github.com/drlechk/smartrosary-wallpaper/blob/main/README.md#landing-page-slideshow). Publish new art and optional localized prayers there. No landing page update is needed. The local prayers and images are a fixed offline set. Check the header on phones and desktops after publication.

## License and credits

Credit **SmartRosary and its contributors**. Noncommercial forks and changes are permitted with attribution. See [LICENSE](LICENSE) and [third-party credits and dependencies](README-LICENSES.md).

The Marian emblem represents the project across hardware variants. The vehicle scene illustrates spoken prayer with the 1.8 V2. Keep the localized safety note below it and the link to the voice chapter. For German road safety guidance see [StVO § 23](https://www.gesetze-im-internet.de/stvo_2013/__23.html).

## Search and previews

Keep `google9a3c2cd464231675.html` unchanged next to `index.html` in both `pages/` and `dist/` so Google Search Console can recheck ownership of the project URL prefix.

Use [the sitemap](https://drlechk.github.io/smartrosary/sitemap.xml) in Google Search Console for the project URL prefix. The project lives below the domain root. Crawler directives for the entire host belong at its root. Keep the canonical homepage independent of language and UI preferences.

The centre phone uses the Flutter Live View with a simulated Waveshare 1.8 V2 portrait profile. Capture all six locales in both themes. Keep the vehicle illustration together with the safety notice and mount availability note.

## Sharing and browsing

The sharing section at `#share` above the contribution and coffee links follows the page language. Its platform links use the static `wa/<language>/` entries so readers reach the localized homepage and preview crawlers can read the correct Open Graph metadata without executing JavaScript. Keep the image, caption and alt text in `src/share-cards.ts` in sync with those entries when replacing a preview. The Instagram post (1080 × 1350), story (1080 × 1920) and Pinterest pin (1000 × 1500) are in `design/share/`. Instagram uses the system file share sheet where supported. The image download and caption copy work independently.

The gallery in `#wallpapers` reads manifest.json and categories.json from the wallpaper repository. On phones, a category dropdown below the previews opens the selected group via the gallery button. Inside the gallery the dropdown counts reflect the search and style filters. The same image ID across screen sizes appears once. Keep names and category memberships in the shared manifests. Browsing, filtering and viewing full images are independent of device pairing and the dashboard link.

## Printable quick start

[Choose one of eight PDF editions](https://drlechk.github.io/smartrosary/#quick-guide).
The selector after the FAQ defaults to the current page language. Choosing
another edition updates the preview and the single download link without
changing the site language. Add new editions to `#guide-language` in
`pages/index.html` with matching four-page A4 PDFs and PNG previews in
`design/guides`. Normal builds require no PDF tools.

To update the editions, keep the matching smartrosary-howto and
smartrosary-language checkouts beside this repository. Use a Node environment
with Playwright and its Chromium browser, qrencode and Poppler on PATH.
Run `node scripts/quick-guide/render.cjs` from this repository. The optional
`CHROME` variable selects a Chromium executable. Check the rendered pages
in the temporary folder printed by the script. Check both page margins,
QR destinations, text and screenshots before running the usual compile,
build and web tests. Each thirteen-line block in `scripts/quick-guide/texts.txt`
covers one language. Button names come from the language fixtures. Each
edition uses the home page's SVG ring and favicon, 20 portrait screens
(368 × 448) from the 1.8″ V2 and a link to the same profile in the manual.
Regenerate the guides after changing the emblem or any featured screen.

## Skill examples

The Skills list and chat images are illustrative, localized renders without account data. With Playwright and Chromium available as for the quick guide, run `node scripts/skill-previews.cjs` to refresh both themes, then `npm run compile`, `npm run build` and `npm test`. The logo comes from the same favicon as the Smart Rosary skill.

The chat carousel and the ChatGPT, Claude and Gemini examples use independent controls. Downloads go directly to the latest [MCP release](https://github.com/drlechk/smartrosary-mcp/releases/latest). To refresh the Installer's example images, set `INSTALLER_PREVIEWS` to its `design/skill` directory when running the same render script.
