# Credits and dependencies

Credit **SmartRosary and its contributors** when using this project.
The [SmartRosary Noncommercial Attribution License 1.0](LICENSE) permits noncommercial use, forks, modification and sharing with attribution. Keep the notices and mark changes. Commercial use is prohibited.

## Components and external services

- Social logos in `design/share/` come from [Simple Icons](https://simpleicons.org/) v16.41.0 and v13.21.0 (LinkedIn), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). They are displayed in brand colors. The trademarks belong to their owners.
- The localized social graphics use the Smart Rosary simulator, the Waveshare illustration and Companion statistics with demo data. The browsing gallery uses the [Smart Rosary wallpaper catalog](https://github.com/drlechk/smartrosary-wallpaper).

- `design/waveshare-case.webp` is an AI-generated product illustration based on the Waveshare reference below. It is not a manufacturer photograph.
- `design/rosary-portrait.webp` uses the Smart Rosary simulator portrait layout, the painted Fátima wallpaper from [Smart Rosary Wallpapers](https://github.com/drlechk/smartrosary-wallpaper) and [LVGL 8.4](https://github.com/lvgl/lvgl/blob/v8.4.0/LICENCE.txt) (MIT). This is an illustrative render with sample time, status and prayer progress.
- Reference photograph `design/waveshare-amoled-18.jpg` from [Waveshare](https://www.waveshare.com/product/esp32-related/boards-kits/esp32-s3/esp32-s3-touch-amoled-1.8.htm), [original image](https://www.waveshare.com/media/catalog/product/cache/1/image/560x560/9df78eab33525d08d6e5fb8d27136e95/e/s/esp32-s3-touch-amoled-1.8-1.jpg). Rights remain with the manufacturer. The SmartRosary license does not apply to this photograph.

- The eight local flag SVGs in `design/flags/` come from [flag-icons 7.8.0](https://github.com/lipis/flag-icons/tree/v7.8.0) by Panayiotis Lipiridis ([MIT license](design/flags/LICENSE.txt)).
- [Lucide](https://lucide.dev/) supplies the inline navigation icons. See [the ISC and MIT notices](design/Lucide-LICENSE.txt).
- The train and bedside illustrations in `design/waveshare-train.webp` and `design/waveshare-evening.webp` were generated with AI using the same product and Fátima references as the shopping scene. The accessories are illustrative.
- The one-handed shopping scene in `design/waveshare-hand.webp` is an AI illustration based on the Waveshare reference photograph, the Fátima portrait preview and the air vent scene.
- The handedness comparison in `design/waveshare-hands.webp` and the exam scene in `design/waveshare-exam.webp` are AI illustrations. All six everyday scenes use separate, localized simulator captures for the displays. The case and controls follow the [Waveshare dimensional drawing](https://www.waveshare.com/img/devkit/ESP32-S3-Touch-AMOLED-1.8/ESP32-S3-Touch-AMOLED-1.8-size.jpg) as a visual reference.
- The air vent scene in `design/waveshare-car.webp` is an AI illustration based on the Waveshare case and Fátima portrait preview. It does not show a tested mounting accessory. The included APKs have their own in-app acknowledgements and version history. See the app repository for Flutter packages.

The project license applies only to original material for which the contributors can grant rights. Third-party components, embedded art, fonts, model outputs and separately licensed files retain their original terms. This inventory does not grant rights to them.

The invocation for [PMK Düsseldorf](https://zwola.karmelicibosi.pl/aktualnosci-klasztorow/zakonnice-i-zakonnicy-artykul-w-gazecie-sredzkiej/) follows the parish dedication to Matka Boża Królowa Polonii Zagranicznej.

The banner uses WebP versions of the painted illustrations, including dedicated full-scene crops from the high-resolution Marian originals by SmartRosary and its contributors from [Smart Rosary Wallpapers](https://github.com/drlechk/smartrosary-wallpaper) in `design/hero/`. Its short prayers draw on the [Litany of the Sacred Heart](https://www.usccb.org/prayers/litany-sacred-heart-jesus), [Litany of the Most Precious Blood](https://www.usccb.org/prayers/litany-most-precious-blood), [Litany of the Holy Name](https://www.usccb.org/prayers/litany-holy-name-jesus) and [Chaplet of Divine Mercy](https://www.usccb.org/prayers/how-pray-chaplet-divine-mercy).

## Web toolchain

Manrope is served locally under the [SIL Open Font License](design/Manrope-LICENSE.txt). TypeScript checks the new browser entry points. esbuild compiles them. [package.json](package.json) lists direct packages and [package-lock.json](package-lock.json) pins the dependency graph.

| Direct npm package | Version | Declared license |
| --- | --- | --- |
| [esbuild](https://www.npmjs.com/package/esbuild) | 0.25.12 | MIT |
| [typescript](https://www.npmjs.com/package/typescript) | 5.9.3 | Apache-2.0 |

The `design/companion/*-device.webp` images are Flutter Live View screenshots with simulated device data from Smart Rosary Companion.

## Home Assistant section

[Home Assistant logo](https://github.com/home-assistant/assets/tree/master/logo) identifies the project. The display is an HTML overlay of screenshots from the actual [Smart Rosary card](https://github.com/drlechk/smartrosary-ha) rendered by tests/card.cjs with fictional family data. The background [panel.webp](design/home-assistant/panel.webp) was created with the built-in OpenAI image generator. Prompt used for the illustration follows.

> Create a photorealistic architectural product photograph for a smart home website, landscape 3:2. A small rectangular landscape touchscreen home automation panel, about 11 inches, with a slim dark graphite bezel, flush mounted on an ivory textured plaster wall. Straight-on eye-level shot, optically centered, ZERO perspective distortion, sensor plane parallel to the screen, horizontal and vertical edges perfectly level. The whole unobscured panel occupies 68% of the photograph width in the left and center, leaving the right third for a beautiful small traditional standing dark wood Catholic crucifix with a delicate brass corpus of Christ on an oak wall ledge, a tiny candle and soft amber light. The screen area itself is landscape 16:10, uninterrupted, flat dark navy black glass suitable for placing a precise real UI over it later. No text, graphics or icons on the LCD. No objects overlapping the panel. Very subtle reflected window light on the bezel. The oak shelf runs along the bottom of the photograph. Soft out-of-focus olive leaves at the far edge. Warm and serene evening home interior with beautiful amber indirect light grazing the matte limewash wall, soft cast shadows, realistic material detail, modern minimal interior photography. No people, no watermarks, no labels, no extra screens.

### Home Assistant automation examples

The 36 WebP previews under `design/automations` are screenshots of the local Home Assistant 2026.12 automation editor with the [Smart Rosary blueprints](https://github.com/drlechk/smartrosary-ha/tree/main/blueprints) and simulated devices. The editor follows each locale and theme. Blueprint labels retain their original German text. The page adds the Home Assistant logo in the top right of the previews and enlarged views using CSS. No household settings or prayer titles are included.
