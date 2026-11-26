# am_ — archivedmoments_ photobooth

**Live app:** https://clrayos.github.io/archivedmoments.go_/
**Made by:** [@archivedmoments.pr](https://www.instagram.com/archivedmoments.pr/)
**Current version:** see `VERSION` in `index.html` · full history in [CHANGELOG.md](CHANGELOG.md)

> *Because someday, the photographs we take today will become the echoes of our yesterdays_*

---

## What it is

**am_** is a vintage analog photobooth that runs on a phone. You step up to the booth, tap one button, and it takes four photos with a countdown and flash, then "prints" a black-and-white strip that drops out of the **PHOTOS HERE** slot, just like a real booth.

It's a web app (a PWA): people open the link in Safari or Chrome and can add it to their home screen, where it opens full-screen with the white-spade **am_** icon. There's nothing to install from an app store, and photos never leave the phone. The only thing sent online is a +1 to the shared print counter.

## How a session works

1. **Eye level.** The camera window shows you live in black and white.
2. **Tap** the black spade button.
3. **Pose 4×.** A 3-second countdown with beeps and a red light, then the flash and shutter. It repeats automatically for all four photos (Pose · Smile · Laugh · Anything).
4. **Collect.** "Developing your strip…", then the strip feeds out of the slot with printer sounds and lands in the slot.

You can also **upload photos** instead of using the camera (link in the bottom-right of the panel).

## Features

**Booth**
- Booth design from the archivedmoments_ brand book: lit PHOTOBOOTH sign, aged cream panel, riveted matte-black metal, wood panelling, forest-green velvet curtain
- One-tap session: 4 photos, 3-second countdown each, screen flash that lights your face, shutter and film-advance sounds
- Live black-and-white camera preview; the camera window keeps a fixed size
- One-line instructions: EYE LEVEL → TAP → POSE 4X → COLLECT, which turn into a 4-photo counter during a session
- Upload photos as an alternative (no flash, quiet click); the link shows how many are still needed
- **PRINTS** counter on the booth, shared by everyone who uses the app

**The strip**
- Slim classic strip: 1.33 × 6 in, 4 portrait photos, thin even black border
- Classic neutral black-and-white booth look: bright flash whites, deep blacks, film grain, light vignette, auto-brighten for dim rooms
- Gentle natural retouch: softens small blemishes and keeps eyes, lips and hair sharp (a filter, not AI)
- "the echoes of my yesterdays_" and the strip number (**No. 0012**) under the last photo
- ♠ archivedmoments_ mark in the bottom-right corner
- Strip prints from the PHOTOS HERE slot with a printing animation and sound
- Uploaded photos can be moved and zoomed after printing (faint pencil icon on each); booth-camera photos stay as taken, like a real booth

**Saving and printing**
- **Save strip:** opens the iPhone share sheet → Save Image
- **4×6 print:** three strips side by side on one 4×6 (600 dpi), with dotted cut lines. Print with "Fit" / "Actual size", not borderless.

**App**
- Home-screen app named **am_** with the white-spade icon
- Works offline after the first visit; updates itself when a new version is published
- Every screen fits the phone with no scrolling (checked on iPhone SE through Pro Max)
- Brand typography: Courier Prime (typewriter) for the wordmark and quote, Manrope (all caps, wide spacing) for supporting text

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app: layout, styles, camera, strip drawing, sounds, counter |
| `sw.js` | Service worker: offline cache, always fetches the newest version when online |
| `manifest.json` | Home-screen app settings: name **am_**, icon, colours |
| `icon-180/192/512.png` | White spade on black app icon |
| `spade.png`, `wordmark.png` | Brand marks for the strip, cut from the brand book |
| `shutter-icon.png` | Spade-in-viewfinder icon on the camera button |
| `wood.jpg`, `paper.jpg`, `metal.jpg`, `curtain.jpg` | Material textures for the booth |
| `logo.png`, `am.png` | Older marks, no longer shown (kept in the offline cache, safe to remove later) |
| `.github/workflows/keep-counter.yml` | Monthly job that keeps the shared print counter from expiring |
| `CHANGELOG.md` | Every version and what changed |

## The shared print counter

- Uses **[Abacus](https://abacus.jasoncameron.dev/)** (free, no account). Namespace `archivedmoments-go`, key set by `COUNTER_KEY` in `index.html` (currently `test`).
- Each printed strip adds 1. The booth shows the total and each strip gets its number.
- Only a number is stored, never photos. If someone is offline, the app uses the last known number.
- Abacus clears counters after 6 months unused; the monthly GitHub Action and every app open prevent that. If GitHub emails that the workflow was paused (60 days of no repo activity), re-enable it under **Actions**.
- The counter isn't locked down. Treat it as a fun tally rather than exact stats.
- **Fresh start:** change `COUNTER_KEY` to a new name and it starts again at 0.

## Making updates

1. Edit `index.html` (and any assets).
2. Bump `VERSION` and `UPDATED` near the top of the script in `index.html`.
3. Add an entry at the top of `CHANGELOG.md`.
4. If you add a new image, add it to the `FILES` list in `sw.js` so it works offline.
5. Commit with a message like `v3.35 – what changed`, then push. GitHub Pages publishes in 1–2 minutes and phones update the next time the app opens.

**Changing the icon, name or status bar?** iPhone reads these only when the app is added to the home screen, so remove the icon and add it again from Safari.

## Roadmap ideas

- Custom web address (e.g. archivedmoments.com.au) instead of `clrayos.github.io`
- Native iPhone app via Capacitor and Xcode (the web app can be wrapped as-is)
- Printable QR card or poster with install steps
