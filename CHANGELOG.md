# archivedmoments.go_ — changelog

Overview of the app: see README.md.

To release an update:
1. Open index.html and change VERSION (and UPDATED) near the top of the script.
2. Add a line below saying what changed.
3. Upload all the files to your site, replacing the old ones.

## v3.37 — 27 Nov 2026
- Instructions box and photo counter are now exactly as wide as the camera frame above them
- Camera button sits evenly between the instructions box and the PRINTS / UPLOAD row (no extra gap above it); the session tip (e.g. Photo 2 of 4) floats in the space above the button
- Strip screen: a little more room above the PHOTOS HERE slot so it doesn't hug the top

## v3.36 — 27 Nov 2026
- Strip mark back to the brand typewriter wordmark (archivedmoments_ from the logo), drawn at its exact proportions and a little smaller so it doesn't spread across the strip
- Instructions box (EYE LEVEL → TAP → POSE 4X → COLLECT) is slimmer: less padding above and below the text; the camera window still keeps the same size

## v3.35 — 27 Nov 2026
- Upload link only counts down ("Upload 2 more") when you're uploading; during a camera session it stays "Upload 4 photos"
- Strip mark: archivedmoments_ is now set in the typewriter face (Courier Prime Bold) instead of a scaled image, so it's crisp and never looks stretched

## Counter keep-alive — 27 Nov 2026
- Monthly GitHub Action reads the shared print counter so Abacus's 6-month inactivity rule never wipes it

## v3.34 — 27 Nov 2026
- Print counter is now everyone-wide: each printed strip adds 1 to a shared online counter (free Abacus counter API, no account, only a number is stored - never photos)
- The PRINTS counter on the booth and the No. on each strip show the shared total; falls back to the last known number if offline
- Currently using a test counter; switching the key name at launch starts a fresh count from 0

## v3.33 — 27 Nov 2026
- Print counter on the booth: a little mechanical counter (PRINTS 0012) in the bottom-left of the cream panel, ticking up each time a strip prints
- Each strip is numbered: "No. 0012" printed under the last photo on the right, opposite "the echoes of my yesterdays_" (on saves and 4×6 prints too)
- Counts are kept on each phone (no account or server)

## v3.32 — 27 Nov 2026
- Fix: the camera window no longer changes size when the camera turns on; it's sized from the space available and always fills its metal frame
- Instructions line and photo counter share one fixed height, so switching between them doesn't resize the camera window

## v3.31 — 27 Nov 2026
- Strip: "the echoes of my yesterdays_" typed just under the last photo, lined up with its left edge, in the typewriter face (also on saves and 4×6 prints)

## v3.30 — 26 Nov 2026
- Strip mark (♠ archivedmoments_) moved down into the bottom-right corner, sitting just above the strip's bottom edge with the same margin as the side border

## v3.29 — 26 Nov 2026
- Strip screen order: "4×6 print = 3 strips…" now sits above the buttons; the "Because someday…" quote sits below the buttons, just above Created with love

## v3.28 — 26 Nov 2026
- Fix: spade viewfinder icon on the camera button keeps its true proportions (was squashed on iPhone)

## v3.27 — 26 Nov 2026
- Camera button uses your spade-in-viewfinder icon (shutter-icon.png, cream on the black button) instead of the generic camera

## v3.26 — 26 Nov 2026
- Solid black status bar instead of see-through: iOS now gives the home-screen app the full screen, so the band at the bottom is gone (needs re-adding the app to the home screen once)
- Upload link says how many to pick: "Upload 4 photos", then "Upload 2 more" as frames fill (iPhone doesn't let web apps cap the photo picker)
- If more photos are picked than there are free frames, the first ones are used and the rest are ignored
- Dark floor strip now starts right under the cream panel on the booth screen and right under the New strip / 4×6 print buttons on the strip screen

## v3.25 — 26 Nov 2026
- Undid the v3.19 stretch: the band below the home-screen app is outside the page, so stretching pushed the version number behind it
- New dark floor strip (#2a1f17) along the bottom behind the footer, the same colour iOS paints in that band, so they read as one continuous base
- Floor height follows the footer on each screen

## v3.24 — 26 Nov 2026
- Strip mark is now the spade with archivedmoments_ next to it, bottom-right corner, right edge lined up with the photos; wordmark cut from the primary logo in the brand book (wordmark.png)

## v3.23 — 26 Nov 2026
- Quote above Save strip is smaller (10.5px) and set on two lines, with more space between it and the slot

## v3.22 — 26 Nov 2026
- Footer: "Created with love: @archivedmoments.pr" with the version number underneath, both centred, on both screens

## v3.21 — 26 Nov 2026
- Uploading photos no longer flashes: each photo slides into its frame with a quiet shutter click (~0.25s each); the flash is kept for real booth shots
- Replacing a photo in the adjust screen also uses the quiet click

## v3.20 — 26 Nov 2026
- Strip screen: the PHOTOS HERE slot and strip are bigger and centred in the free space; the quote, buttons and footer sit at the bottom
- Slightly slimmer slot plate and flaps so more of the height goes to the strip

## v3.19 — 26 Nov 2026
- Fix for the brown band at the bottom on the home-screen app: iOS reports a viewport that's short by the status-bar height; the app now measures the real screen height on launch and stretches the wood, curtain and layout to the true bottom

## v3.18 — 26 Nov 2026
- Adjusting (move/zoom) is only for uploaded photos; photos taken with the booth camera print as they are, like a real booth
- After the strip prints, each uploaded photo shows a tiny pencil in its corner, kept faint like a watermark (screen only, never on the saved strip or print)
- Removed "Tap a photo to adjust it" from the bottom note

## v3.17 — 26 Nov 2026
- Footer on both screens: version number (just vX.Y) in the bottom-left corner, "Created with love: @archivedmoments.pr" on the right, linking to the public Instagram (opens in Safari / Instagram)
- Background fallback colour (page, manifest, theme) set to the wood's average tone so any edge iOS paints outside the page blends in

## v3.16 — 26 Nov 2026
- Wood background now fills the entire screen, including behind the home bar; the page no longer bounces to show a plain brown band

## v3.15 — 26 Nov 2026
- Strip screen: added the line "Because someday, the photographs we take today will become the echoes of our yesterdays_" above Save strip, in the typewriter face
- "Tap a photo to adjust it" moved into the small note at the bottom with the 4×6 print tip (for now)

## v3.14 — 26 Nov 2026
- Instructions panel is now one line (option B): EYE LEVEL → TAP → POSE 4X → COLLECT; it still switches to the 4-photo counter during a session

## v3.13 — 26 Nov 2026
- Curtain is now forest green velvet (around brand heritage green) instead of red

## v3.12 — 26 Nov 2026
- While the strip is printing, the photo borders in the counter blink in forest green (brand heritage green #18352F) instead of red

## v3.11 — 26 Nov 2026
- App icon is now a white spade on soft black; home-screen name is am_
- Strip screen buttons, option E: Save strip as a full-width cream button on top, New strip and 4×6 print as black buttons underneath; flat, no gradients

## v3.10 — 26 Nov 2026
- Strip mark is now the classic spade with am_ next to it, both cut from the brand identity page (exact spade and typewriter lettering, not a substitute font)

## v3.9 — 26 Nov 2026
- One continuous wood background behind everything (no seams or colour bands at the bottom)
- Removed the archivedmoments.go_ / PHOTOBOOTH wordmark from the booth panel
- Upload photos link moved to the bottom-right corner of the cream panel

## v3.8 — 26 Nov 2026
- One button: a flat black round camera button starts the booth (no "Start" text); "Upload photos" is now a link underneath
- Countdown is 3 seconds per photo (instructions updated)
- Sign now reads PHOTOBOOTH with archivedmoments_ underneath, like the reference lightbox
- Wood background fills the whole screen behind the booth (no grey showing)
- PHOTOS HERE slot rebuilt in code so it's sharp (no more pixelation) and bigger: the whole strip drops and sits inside the opening behind rubber flaps
- Removed "4 poses make a strip"

## v3.7 — 26 Nov 2026
- App opens straight inside the booth (no outside / curtain opening step)
- No gradients anywhere: flat brand colours plus the real material textures (wood, cream paint, metal, curtain); flat screws
- Strip screen uses the actual PHOTOS HERE slot artwork from your reference (slot.jpg); the strip drops out of its opening and hangs below it
- Fix: strip no longer overlaps the buttons on the slot screen
- Flat PHOTOS lightbox and flat buttons; removed unused styles from the earlier recreated outside and slot

## v3.6 — 26 Nov 2026
- Every screen now fits the phone's height, no scrolling: outside, inside the booth and the strip slot
- Camera window, sign, steps and buttons scale to the space available; the strip in the slot sizes itself to the screen
- Strip screen buttons on one row: New strip, Save strip, 4×6 print; shorter tips

## v3.5 — 26 Nov 2026
- Brand typography applied throughout the app
- Primary typeface (wordmark only): bold typewriter Courier Prime, lowercase, with a slight ink texture — archivedmoments.go_ and am.go_ (also on the printed strip)
- Secondary typeface (all supporting text): clean sans serif (Manrope), regular weight, all caps, wide letter-spacing — tips, buttons, steps, countdown, labels, adjust screen, version line
- Booth signage (PHOTOS sign, PHOTOS HERE plate) kept as in the booth design
- Fix: removed a stray 8px page margin

## v3.4 — 26 Nov 2026
- New opening screen: the outside of the booth from the brand design (front elevation) — lit PHOTOS sign, cream side panel with archivedmoments_ and sample strips, red curtain over the dark interior with the black stool, wood panels and the PHOTOS HERE slot, all in a riveted metal frame
- Wordmark inside the booth and on the outside panel now reads archivedmoments.go_ in the typewriter font
- Tap the curtain (STEP INSIDE): it slides open with a swish and you're inside the booth

## v3.3 — 26 Nov 2026
- More realistic, less illustrated booth: real material textures (wood grain, aged cream paint, worn matte-black metal, velvet curtain folds) generated as small images
- Phillips-head screws on every metal frame, overhead light falling on the cream panel, deeper shadows and edges
- Illuminated sign looks like a lit lightbox with an aged face; buttons sit in dark metal bezels
- Output slot and outside wood use the same textures

## v3.2 — 26 Nov 2026
- Instructions panel like the booth's printed one: 4 numbered steps with little line drawings (Sit at eye level, Tap Start, Pose 4 times 5 sec each, Collect your strip)
- Shown while the booth is idle; switches to the pose counter with thumbnails as soon as a session starts

## v3.1 — 26 Nov 2026
- Real photobooth session: tap Start once and the booth takes all 4 photos on its own
- 5-second countdown with beeps before each photo, flash and shutter, short pause, then the next one
- Screen shows which photo and pose is coming (Photo 2 of 4: Smile!); strip prints automatically after the 4th
- Take photo button renamed Start

## v3.0 — 26 Nov 2026
- New print look matching the classic booth reference: neutral black & white (no warm/sepia tint), bright flash whites, deep inky blacks, stronger S-curve contrast
- Lighter vignette and finer grain; slightly crisper photos

## v2.9 — 26 Nov 2026
- New PHOTOS HERE output slot based on your reference: riveted dark metal frame, painted plate, dark opening with rubber flaps
- The strip feeds down slowly inside the slot while printing, then drops the last bit, swinging the flaps, and lands with a small bounce
- Drop thunk now lines up with the landing

## v2.8 — 26 Nov 2026
- Gentle retouch on every photo: softens small blemishes, spots and uneven skin texture while keeping eyes, lashes, lips and hair sharp
- Only affects skin mid-tones and only faint, low-contrast marks (softened by half at most); film grain and vintage look are applied on top so it stays natural
- Plain image filter: nothing is AI-generated or added, your real features stay as they are

## v2.7 — 26 Nov 2026
- 4 portrait poses per strip again (Pose, Smile, Laugh, Anything), each 9:10
- Slim classic strip: 1.33 × 6 in (800 × 3600 px at 600 dpi) with a thin, even 30px (~1.3mm) border on left, right and top, 24px gaps
- Save 4×6 print now puts 3 strips side by side with 2 dotted cut lines (no waste)
- Footer ♠ am.go_ resized for the slimmer strip

## v2.6 — 26 Nov 2026
- 3 portrait photos per strip (each a little taller than wide, 9:10) instead of 4 landscape ones, like classic booth strips
- Still exactly 2×6 and 2 strips per 4×6 print with the dotted cut line
- Even 120px (~5mm) black border on left, right and top of each strip; thin 50px gaps between photos
- Camera window, frame counter thumbnails and adjust screen are now portrait to match
- Camera keeps the full frame so you can reframe each photo in the adjust screen

## v2.5 — 26 Nov 2026
- New Save 4×6 print button: two copies of the strip side by side on one 4×6 (2400 × 3600 px, 600 dpi), with a dotted cut line down the centre and solid ticks at the top and bottom edges
- Both strips have identical, even borders (same black border on left, right and top of each strip after cutting)
- Strip is now exactly 2×6 proportions (1:3), so each half is a true photobooth strip after cutting
- Printing tip under the buttons

## v2.4 — 26 Nov 2026
- Strip footer: the spade now sits right next to am.go_ in the bottom-right corner; shorter footer

## v2.3 — 26 Nov 2026
- Restyled to match the archivedmoments_ brand board
- Booth screen is the inside front panel: illuminated PHOTOS sign (lights up as the flash), aged cream panel, riveted matte-black metal camera frame with red light during the countdown, eye-level marks, red curtain at the side, wood panelling
- Frame counter is now a 4-step instruction panel (Pose, Smile, Laugh, Anything) that fills with thumbnails
- Buttons in brand colours: Take photo in deep burgundy, Upload photo in heritage green
- Typewriter wordmark with PHOTOBOOTH underneath
- Strip footer is now minimal: just the spade, with am.go_ small in the bottom-right corner
- Strip screen is the outside of the booth: wood panel with the black PHOTOS HERE output slot the strip prints from

## v2.2 — 26 Nov 2026
- After the 4th photo: a few seconds of "Developing your strip…" in the booth with the frame lights blinking
- The strip then slowly feeds out of the slot (about 5 seconds) while it develops from white
- Printing sound during the feed: start clunk, motor hum, gear clicks, and a thunk when it drops
- Save strip / New strip appear once the strip is out

## v2.1 — 26 Nov 2026
- Real flash: the screen lights up white just before each camera shot, so faces are lit in dim rooms
- Auto-brighten: every photo is balanced before the vintage effect, so dark shots come out clear
- Brighter black-and-white preview in the camera window

## v2.0 — 26 Nov 2026
- Redesign: the screen is the inside of a photobooth (flash bar, camera window, frame lights, curtain edges)
- Two buttons only: Take photo (3-2-1 countdown with beeps) and Upload photo
- Every photo taken or uploaded gets a full-screen flash and a camera sound (flash pop, shutter click, film advance)
- Live camera shows in black and white in the booth window
- Fixed design for everyone: black strip, vintage black and white, 4 frames, spade logo (style options removed)
- After the 4th photo the strip develops and drops out; tap a photo on it to move or zoom, then Save strip or New strip
- Frame lights show thumbnails; tap one to adjust that photo

## v1.7 — 26 Nov 2026
- Tap any photo on the big strip to open the adjust screen (move and zoom); tap an empty frame to add a photo

## v1.6 — 26 Nov 2026
- Home-screen name is now am.go_ (the app heading still says archivedmoments.go_)

## v1.5 — 26 Nov 2026
- Updates show up straight away: the app always checks GitHub for the newest copy instead of using one saved for up to 10 minutes
- Checks for updates each time you come back to the app, and reloads itself once when a new version arrives

## v1.4 — 26 Nov 2026
- Adjust each photo: tap a photo's square to drag it into place and pinch (or use the slider) to zoom, with a thirds grid to help line it up
- Reset and Replace buttons on the adjust screen
- Square thumbnails now show the framing you chose

## v1.3 — 26 Nov 2026
- Add photos one at a time: each pick goes into the next empty square instead of replacing the strip
- Button shows progress (e.g. Add next photo, 2 of 4); once full it starts a new strip
- Picking several at once still works

## v1.2 — 26 Nov 2026
- Tapping any square now lets you pick several photos at once; they fill from that square onwards
- One photo picked on a square still replaces just that square

## v1.1 — 26 Nov 2026
- Choose photos: pick all 3 or 4 at once in the photo picker; they fill the strip in the order you ticked them and replace the old ones
- Button now says how many to pick (follows the 3/4 photos setting)
- Shows a note if you pick too many or too few
- Fix: the 3/4 photos buttons were laid out on top of the page, and the live booth countdown could wipe them

## v1.0 — 26 Nov 2026
- First release: live front-camera booth with 3-2-1 countdown, 3 or 4 shots
- Choose photos from library instead, retake any single shot
- Looks: Vintage B&W (default, analog booth style: grain, soft focus, faded blacks, vignette), Vintage colour, colour, black & white, sepia, warm
- Strip colours: white, black, pink, red, cream, blue
- spade + archivedmoments_ logo footer, optional date
- Save strip opens the iPhone share sheet (Save Image)
- Works offline after first open; installs to the home screen
