# Engine reference (remotion-video/src/hoyt/)

Remotion 4 + `@remotion/three` (ThreeCanvas) + `@remotion/google-fonts` (Anton, Oswald, SpecialElite, PlayfairDisplay). Everything animates from `useCurrentFrame()` only: no state, no effects that change over time.

## Files

| File | What it holds |
|---|---|
| `Stickman.tsx` | The character. Types `Pose`, `Look`, `Expr`. Poses `STAND HIT BOUNCE LAUGH POINT CROSSED SHRUG ARGUE FALL SIT LOOK_DOWN SLUMP`. Pose functions `walk(ph, amt) run(ph) laugh(t) clap(t) argue(t) flail(t)`, and `mix(a, b, k)`. Component `<Stickman pos pose facing cam look scale roll outline />` |
| `action.ts` | The story's action on the narration clock: `RUNS`, `HITS`, `FINAL`, `garryAt(t)` → `{pos, pose, facing}`, `GARRY_LOOK`, `STUDENTS` (pos, look, idle pose), `studentPose(i, t)`, `glassShake(t)`, `impact(t)` (drives camera shake) |
| `World.tsx` | `<World spec s d t />`, the 3D scene. Sets: `room`, `fall`, `tower`, `void`. `usePreloadPhotos(srcs)` / `usePhoto(src)` for photo textures |
| `Shots2D.tsx` | 2D layers: `Photo` (zoom, pan, crash, rot, filter), `Slam` (big words), `typed`, `Chapter`, `Quote`, `Stamp`, `NameSuper`, `Newspaper`, `Split`, `Pane`, `Grain`, `Letterbox`, `Caption`. Colors `YELLOW RED CREAM BLACK`, `FILTERS` |
| `shots.tsx` | Camera presets, shot builders and the `SHOTS` list for the long video. `shotAt(t)` |
| `GarryHoyT.tsx` | The long composition: picks the shot, applies whip/flash/filter, Grain, Letterbox, fade-out, `<Audio>` |
| `Short.tsx` | The vertical Short: its own `SHORT_SHOTS`, portrait cameras, word captions from `shortWords.ts` |

## Character

- `Look = { suit, tie (null for none), hair (null for bald), longHair, shirt, expr, skin }`. Give every character a different suit/tie/hair so they read apart; the hero keeps one fixed look (Garry: black suit, red tie, brown hair, grin).
- `Pose = { lean, head, aL, aR, lL, lR, y, expr? }`. Limbs are [upper, lower] angles in radians (forward kinematics). `expr` on the pose overrides `look.expr`, so the face follows the action: `smile grin laugh shock serious angry sad smirk worried`.
- Figures are flat billboards that turn to the camera; `facing` decides which way they look (mirrored with scale.x). A cream outline rim keeps them visible on dark backgrounds.

## Shots

```ts
type Shot = { at: number; v: (s, d, t) => ReactNode; whip?: boolean; flash?: boolean; filter?: string };
```

`at` = start second on the narration clock, `s` = seconds into the shot, `d` = shot length, `t` = global time. A shot lasts until the next one starts.

Builders (exported from `shots.tsx`):
- `room(cams, opts)`: 3D room, camera moves through the `cams` list over the shot. `follow(cams, opts)`: same, camera offsets are relative to the hero.
- `voidW({ bg, floor, cam, actors, extra })`: plain colored world for symbolic scenes (standoffs, the 160 LBS shot, a spinning pane).
- `photo(name, PhotoProps, overlay?)`, `slam(lines, opts)`, `chapter(n, title, sub)`, `withOver(base, overlay)`, `fallV(from, to)`.
- `actor(pos, pose, opts)` for extra characters; `c(pos, look)` makes a camera pose.
- `at(from, speed)`: action clock = from + s × speed (slow motion with speed < 1). `fixed(v)`: frozen action time.

WorldSpec options worth knowing: `fov`, `shake` (multiplies impact shake), `at` (action clock), `garry: false` / `students: false` to hide the cast (POV shots), `camFn` for a computed camera, `bg`, `night`, `grow`.

## Clocks

All action lives on the long video's narration clock in `action.ts`. A shot can show any moment of it through `at`. That is how the prologue flashes forward to the fatal run, and how the Short replays the long video's runs on its own timing: `at: (_, t) => t + offset`, with the offset chosen so the hit lands on the right word.

## Big surfaces (waves, floods, smoke)

One smooth surface in one color reads as a flat slab; the user called the first molasses wave "one big brown sheet". What worked (`molasses/Props.tsx`, `Flood`):
- A profile with a curling lip that overhangs, then a spreading foot.
- Vertex colors on a gradient from a dark base to a warm middle to a light lip near the crest.
- Ripple displacement on the leading edge, animated by the action clock (sines over angle and radius, damped as it calms).
- Spray: about 140 small spheres thrown off the crest in parabolas, concentrated toward the camera's street. Keep them small (0.06 to 0.18): bigger ones read as chocolate balls.
- Debris riding the crest (planks, barrels) for scale.
- Roughness around 0.3 to 0.6 with ripples. A smooth, low-roughness flat surface shows a big white specular blob.

## Gotchas already solved

- Textures loaded inside ThreeCanvas never show up (a state change in the canvas doesn't re-render the frame). Preload with `usePreloadPhotos` outside the canvas and render shots only when it returns true.
- `Grain` reads `useVideoConfig()`, so it fits both formats. Anything else with hard-coded 1920x1080 (Sign, Newspaper, XRay, Tally) must be scaled into a 1920x1080 box for the Short (see `scaled()` in `Short.tsx`).
- Lists of React elements in Face need `key`s, otherwise Studio logs a key warning.
- `npx tsc --noEmit` flags unused imports, so remove them.
- A render can fail on its first frames with `delayRender() "Extracting audio for frame N" ... not cleared after 28000ms`. Render with `--timeout=120000`.
- Flying panels or shards close to a low camera render as big black triangles (their back faces). Turn them off for that shot (`shards: false`, `tank: false`).
