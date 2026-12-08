---
name: stickman-video
description: Build this channel's Tarantino-style true-story videos in Remotion: 2D cartoon stickmen (big white heads, expressive faces, suits) acting inside a 3D world, cut fast against real archival photos, slammed text, reconstructed newspapers and chapter cards, timed word by word to an AI voiceover. Makes both the long 16:9 episode and the 1-minute vertical 9:16 Short with burned-in captions, then creates a custom thumbnail for each upload, writes titles and descriptions, and publishes them to the Weirdly True YouTube channel. Use whenever the user wants to turn a script or case from this channel into a video, make a Short or a 1-minute version of a story, redo a "boring" video with more action, asks for "a video like Garry Hoy" / "like the last two", or wants to upload or publish a finished video to the channel, even if they don't say Remotion or stickman.
---

# Stickman-in-3D story videos

The reference build is the Garry Hoy episode. Everything you need already works there, so copy and adapt it instead of writing an engine from scratch:

- Long video: composition `GarryHoyTarantino`, code in `remotion-video/src/hoyt/`
- Short: composition `GarryHoyShort`, code in `remotion-video/src/hoyt/Short.tsx`
- Rendered results: `remotion-video/out/GarryHoyTarantino.mp4`, `remotion-video/out/GarryHoyShort.mp4`

Read `references/engine.md` before touching code (file map, APIs, how the clocks work). Read `references/shot-craft.md` before writing a shot list (style, pacing, framing rules and the mistakes already made once). Read `references/publish.md` before writing titles or uploading (channel, the vidIQ flow, limits, title rules).

## What the user liked, and why it matters

The first Garry Hoy video was static scenes over good narration, and the user called it boring. What fixed it:
- a cut every 1.5 to 3 seconds, keyed to the exact word that motivates it
- stickmen with personality: a face whose expression follows the action, suits, ties, hair, a different look for every character
- real photos of the real places and people, mixed with 3D scenes
- big slammed text, chapter cards, freeze-frame name supers, a "reconstruction" newspaper
- the narration itself left alone: it was already good

Keep all of those. The narration drives everything; the picture serves it.

Since the molasses flood (Dec 2026) the user also requires richer, higher-quality backgrounds, animals that look real, and a distinct look for every character. Read `references/visual-quality.md` before building sets, animals or the cast.

## Workflow

### 1. Script and voice

- The script comes from the `history-script` skill (house rules in `script-rules.md`) or from the user. Humanize English narration with the `humanizer` skill. Facts must be verified before voicing.
- For a Short: write a new ~150-word script (about 57 seconds at this voice's pace), not a cut of the long audio. Open on the strongest image in the story as the hook, keep one twist, end on a question to the comments. Save it as `scripts/<case>-short.txt`.
- Voice: `python3 tools/gemini_tts.py <script.txt> remotion-video/public/<case>/vo.wav Charon` (Short: `public/<case>/short/vo.wav`). The key is read from `~/.gemini_key`; never print it or pass it on the command line.
- Word timings: `scripts/transcribe.sh <vo.wav> <same dir> small` writes `vo.json` with per-word start/end. Print them as `word@start` so you can key cuts to words.

### 2. Photos

Real photos make it feel true. Get them from Wikimedia Commons (public domain or CC) with curl into `public/<case>/photos/`, and log file, author, license and URL in `CREDITS.txt` there. Look at each photo before using it. When no free photo of a real person exists, don't fake one: use the stickman, and label any reconstructed newspaper "RECONSTRUCTION".

### 3. Build

1. Copy `src/hoyt/` to `src/<case>/` (or share `Stickman.tsx`, `World.tsx`, `Shots2D.tsx` from `hoyt/` and copy only `action.ts`, `shots.tsx` and the composition file).
2. Rewrite `action.ts`: the hero's look, the cast and their looks, and the action timeline (where people stand, move, react) on the narration clock.
3. Following `references/visual-quality.md`, adapt the sets in `World.tsx` to the story's places (the room, the tower, a fall set, a plain colored "void" for symbolic scenes).
4. Write the shot list in `shots.tsx`: one entry per cut, `at` = the second of the word that triggers it.
5. Register the composition in `src/Root.tsx`: long at 1920x1080 30fps, Short at 1080x1920 30fps; duration = audio length rounded up.
6. Run `npx tsc --noEmit` from `remotion-video/`.

### 4. Check before showing the user

Render a contact sheet of stills and look at it yourself. Bundle once, then render every still through one shared browser (a separate `npx remotion still` per frame re-bundles and can hang):

```bash
cd remotion-video
npx remotion bundle --out-dir=<scratchpad>/bundle --log=error
cp ../.claude/skills/stickman-video/scripts/stills.mjs ./.stills.mjs   # must run from the project so it finds @remotion/renderer
node .stills.mjs <scratchpad>/bundle <CompId> <scratchpad>/sheet1 <36 times in seconds...>
bash ../.claude/skills/stickman-video/scripts/sheet.sh <scratchpad>/sheet1 480 270 6   # Short: 270 480 10
rm .stills.mjs
```

About one frame per second. Rebundle after code changes. Fonts are served from `public/fonts` (see `src/fonts.ts`), so renders never wait on Google Fonts. Ask for keep-awake before long background renders; a sleeping Mac stalls them. Look for: a figure cut off or hidden behind a foreground character, text over a face, text running off the frame, empty or dark shots, the hero missing from a shot that's about him. Fix and recheck only the changed frames. Then open Studio at `http://localhost:3000/<CompId>`.

### 5. Render

Only when the user asks. Run renders in the background (the long one takes about 20 minutes), one at a time:

```bash
cd remotion-video && npx remotion render <CompId> out/<CompId>.mp4 --log=error --timeout=120000
```

Check the result with `ffprobe` (size, duration, audio stream). Files over 30 MB can't be sent to the user's phone, so tell them it's only in the desktop app.

### 6. Titles, description, thumbnails, publish

Follow `references/publish.md`. In short:
- Write 3 title options per video (under ~60 characters, natural, a question without the answer), give your pick, and let the user choose. Descriptions open with two hook lines and end with the photo credits.
- Create, check, and attach a separate custom thumbnail for the long video and for the Short. Follow `references/publish.md` for aspect ratios, draft setup, and verification.
- Upload with `vidiq_video_upload` (localFile), draft with `vidiq_social_post_draft_create`, ask the user for visibility (public, unlisted or scheduled), and show them the full draft.
- Publish only after an explicit yes on that exact draft, then poll `vidiq_social_post_status` and give them the links.
- Free plan: 3 uploads a day. Paid vidIQ tools may be out of credits: if so, don't retry, judge titles yourself.

## Long vs Short

| | Long | Short |
|---|---|---|
| Frame | 1920x1080, letterbox bars | 1080x1920, no letterbox |
| Text | chapter cards, quotes, name supers | burned-in word captions (3 words, current word yellow) plus short slams placed above or below the captions |
| Camera | fov 40 | fov 50 for close shots, 55 to 62 for wide ones; reframe every 3D shot (see shot-craft) |
| Length | the full script | ~57 s, about 35 cuts |

The Short reuses the long video's shots and action timeline. Instead of new animation, map the Short's clock onto the long one's actions with `at: (_, t) => t + offset` so a hit or a fall lands on the right word.
