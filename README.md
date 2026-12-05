# السكاكر — مغامرة الأمواج | نسخة التحدي 🌊

السورس الكامل لآخر نسخة عربية وإنجليزية، بتعديلات السرعة والصعوبة، وكل الصور والموسيقى والمؤثرات.

## الرفع على GitHub

1. فك ضغط الملف.
2. ارفع **المحتويات بعد فك الضغط** إلى المستودع، بحيث يكون `index.html` و`main.js` ومجلد `assets` في الجذر مباشرة. لا ترفع ملف ZIP وحده.
3. افتح **Settings → Pages**.
4. عند **Source** اختار **Deploy from a branch**.
5. اختار **main** ثم **/ (root)** واضغط **Save**.
6. بعد اكتمال النشر افتح الرابط الذي يظهر في GitHub Pages.

## التشغيل والتحكم

اللعبة جاهزة بدون بناء أو تنزيل مكتبات. للموبايل: اسحب على البحر أو استخدم أزرار الحركة والنط والدفعة. للكمبيوتر: الأسهم أو A/D، وSpace للنط، وShift للدفعة، وP أو Escape للإيقاف.

زر اللغة يبدّل الواجهة والتعليمات والنتائج بين العربية والإنجليزية، ويمكن استخدام `?lang=ar` أو `?lang=en` في نهاية الرابط.

للتجربة المحلية شغّل خادم HTTP من هذا المجلد، مثلًا لو Python متوفر:

```sh
python -m http.server 8000
```

ثم افتح `http://localhost:8000`. لا تفتح ملف HTML بالنقر المزدوج؛ ملفات ES modules تحتاج HTTP.

## فحص السورس

لو Node.js متوفر:

```sh
npm test
npm run check
```

هذه نسخة التحدي: ٦ شواطئ، سرعة أعلى، عقبات ومراوغات أكثر، وتسارع يصل إلى ٨٥٪ إضافية في آخر ثلث من المرحلة. الأطقم والألواح تُشترى بالصدف، مع حفظ تلقائي على نفس الجهاز والمتصفح.

حفظك في الرابط القديم لا ينتقل تلقائيًا إلى عنوان GitHub الجديد؛ كل عنوان يحتفظ بحفظه. تفاصيل حقوق الصوت في `AUDIO-CREDITS.md` والخط في `assets/FONT-LICENSE.txt`. شخصيات وصور العائلة ليست مشمولة بترخيص الصوت.

---

# السكاكر — مغامرة الأمواج / Alsakaker — Wave Riders

A colorful browser surfing game starring Layla and Layali. Static HTML, Canvas 2D and ES modules, with no dependencies, accounts, analytics or remote assets required by the game itself.

## Play

Serve this repository’s root directory with any static HTTP server. Open `index.html` through HTTP, rather than opening a file URL (ES modules require HTTP).

- Arabic: `/?lang=ar`; English: `/?lang=en`. The top language button switches all menus, instructions and results and saves the choice. Arabic uses RTL layout; physical steering directions remain consistent.
- Keyboard: Left/Right or A/D to steer, Space to jump, Shift to boost, P or Escape to pause.
- Mobile: drag across the sea or hold the left/right buttons. Use the large Jump and Boost buttons; a quick tap on the sea also jumps. Controls support simultaneous pointers.
- Collect shells and candy, avoid rocks, buoys and boats, jump over logs, use blue ramps and pick up bubble shields. Three hits end a round. A shield absorbs one hit and expires after five seconds.
- Survive to the finish to unlock the next beach. Three stars require all three hearts and the beach's shell target. Two stars require at least two hearts; one star completes the route. Shell rewards include a completion bonus; failed rounds retain half their shells.
- Cosmetic suit and board sets are bought with earned shells. One purchase unlocks both sisters' variants; equipment is selected separately for each sister.

## Six beaches

| Beach | Round | Base speed | Final third |
| --- | --- | --- | --- |
| Alexandria / إسكندرية | 90 s | 42 | Gradual rush |
| Agami / العجمي | 95 s | 48 | Gradual rush |
| North Coast / الساحل | 100 s | 54 | Gradual rush |
| Ain Sokhna / السخنة | 105 s | 60 | Gradual rush |
| Hurghada / الغردقة | 110 s | 66 | Gradual rush |
| Dahab / دهب | 120 s | 72 | Gradual rush |

Scenery is imaginative artwork inspired by Egyptian coasts, rather than a geographic recreation. Challenge tuning raises base speed by 56–95% compared with the original release. Hazard rows arrive every 1.60–1.25 seconds before the rush (0.86–0.68 seconds at full rush, faster with boost). Most rows block two lanes, and the safe route changes more often. Later beaches add drifting buoys and shorter reaction windows. Shields and hearts are rarer, and post-hit protection lasts 0.95 seconds. Existing stars, cosmetics and shell balances are retained. In the final third, speed rises continuously up to 85%, with stronger wave visuals and faster music. Boost adds another 28%. Obstacle generation always leaves a reachable safe route.

## Save and settings

Progress, stars, scores, shells, owned sets, selected rider, language and settings are stored in this browser's localStorage. Progress does not sync between devices or private windows. If browser storage is unavailable, the game still runs and the result screen warns that progress could not be saved. There are toggles for sound and motion, plus automatic, low and high rendering quality. Hidden tabs and lost focus pause play and audio.

## Source

- `core.js`: deterministic route generation, fixed-step gameplay, progression and purchases.
- `renderer.js`: perspective projection, sprite poses, water, wake and particles.
- `main.js`: UI, input, dialogs, language switching and persistence.
- `i18n.js`: complete Arabic/English string tables.
- `audio.js`: original procedural music and effects; six themes, no network audio loads.
- `assets/`: local character atlases, portraits, scenery and Arabic font.
- `scripts/`: asset notes and static validation; `tests/`: gameplay tests.

## Checks

Requires Node.js with the built-in test runner. No package installation is necessary.

```sh
npm test
npm run check
```

Tests traverse full routes with both riders, verify reachable paths and boosted runs, the final speed ramp, jump/impact behavior, shields, energy, rewards across restarts, shop validation and matching translations. Browser QA additionally checks desktop and responsive mobile layouts, language switching, input, shop feedback, pause and results. Responsive browser testing does not replace testing on a physical phone; sound starts only after a user gesture.

## Credits and reuse

Original procedural music and sound effects are dedicated to CC0; see `AUDIO-CREDITS.md`. The Arabic font uses the SIL Open Font License; see `assets/FONT-LICENSE.txt`. Character portraits and names are family-specific assets supplied or commissioned by the user and are not offered as stock or under the audio license. Do not use the CC0 audio notice as a license for family likenesses. Beach and surfing artwork was generated for this game; prompts and atlas metadata are included for maintenance.

## Static hosting / GitHub Pages

Upload the extracted files with `index.html` at the repository root. Do not upload the ZIP itself as the website. In Settings → Pages, choose Deploy from a branch, branch `main`, folder `/ (root)`, then save. All asset paths are relative; no build step or managed Site configuration is needed.

For local preview, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. Double-clicking index.html as a file URL does not run ES modules correctly.
