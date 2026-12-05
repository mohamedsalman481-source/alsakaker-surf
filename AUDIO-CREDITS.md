# Alsakaker: Surf Adventure — original audio

All music and sound effects in `dist/audio.js` are synthesized locally with the browser's Web Audio API. There are no third-party recordings, sampled instruments, song quotations, human voices, voice cloning, external audio requests, or runtime API keys.

| Beach | Theme | Musical treatment |
|---|---|---|
| Alexandria / إسكندرية | Alexandria Daybreak / صباح إسكندرية | Sunny plucked melody, soft chords, bass and light wooden percussion |
| Agami / العجمي | Agami Boardwalk / جروف العجمي | Syncopated keys and bass, brushed backbeat, playful hi-hats |
| North Coast / الساحل | Sahel Sun Sparkles / شمس الساحل | Tropical marimba-like melody, bright harmony and hand-percussion patterns |
| Sokhna / السخنة | Sokhna Sand Pulse / نبض السخنة | Original reed-like melody using an Eastern-inspired scale over a gentle dum/tak pulse |
| Hurghada / الغردقة | Hurghada Coral Hop / مرجان الغردقة | Calypso-inspired syncopation, light bell partials, bass and wooden percussion |
| Dahab / دهب | Dahab Golden Current / تيار دهب | Sunset keys, repeated offbeat figures, four-beat dance pulse and resolving Dorian phrases |

Each theme has eight composed bars plus an answering eight-bar variation, with separate melody, bass, chord and percussion parts. These are synthetic timbres rather than recordings of real instruments. A quiet low-pass noise loop with slow gain modulation supplies the ocean texture.

`setRush(0..1)` changes tempo smoothly up to 26% above the base tempo and introduces extra light percussion as the value rises. The game should pass zero during the calm portion, then increase the value through the final third of a stage. Tempo changes do not raise the master volume. The default master level is 0.28. Music briefly ducks around splash/boost/result effects.

Effects include collection, jumping, landing splash, collision splash, boost, shield pickup, wave ramp, final-wave warning, win, loss and unlock. Music, ambience and effects share the mute/volume control. Pausing cancels pending notes and gently stops active voices and ocean texture. One lazily created AudioContext is reused; effects are rate-limited and scheduled voices have a hard upper bound.

The original musical compositions and synthesized effects created for this game are dedicated under **CC0 1.0 Universal**. This dedication covers the audio material and original score data only; it does not apply to the family images, character art, fonts, or other game assets.

## ملحوظة عربية

الموسيقى والمؤثرات مؤلفة لهذه اللعبة وبتتولّد محليًا؛ مفيش أغانٍ مقتبسة أو تسجيلات خارجية أو أصوات مستنسخة للعيلة. لكل شاطئ لحنه وإيقاعه، ومع آخر جزء من المرحلة الموسيقى بتتسرّع تدريجيًا. يبدأ الصوت بعد أول تفاعل حسب سياسة المتصفح. زر الكتم يشمل الموسيقى والموج والمؤثرات معًا.

## Validation

JavaScript syntax and a simulated Web Audio lifecycle test passed for all six themes, 50 seconds per theme, all effect names, rush ramping, pause/resume, mute and disposal. The test reused one context, reached 23–27 concurrent scheduled musical/effect voices, stayed within the 96-voice guard, and left no source/timer active after pause cleanup. This checks scheduling/resource behavior; it is not a listening or physical-device test.
