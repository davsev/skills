# Visual quality standard

After the molasses flood build (Dec 2026), the user asked for three things in every video from now on:

1. Richer, higher-quality backgrounds.
2. Animals that look real.
3. A distinct look for every character.

The flat box sets and box animals of the first videos no longer meet the bar. Read this file before building sets, animals or the cast. Check all three in the contact sheet before showing the user.

The engine does not support all of this yet. `Look` in `hoyt/Stickman.tsx` has only `suit`, `tie`, `hair`, `longHair`, `shirt`, `skin` and `expr`, and the sets are plain boxes. Extend the shared code the first time you need a feature, and keep it shared so later videos get it for free.

## Backgrounds

Every wide shot needs three layers: a foreground, the action in the middle, and depth behind it. A colored wall with nothing on it is a failure.

- **Buildings of the period and place.** Build them from parts, not one box:
  - window grids with frames, sills and lintels, some lit or with curtains
  - cornices and roof lines, chimneys, rooftop water tanks
  - doors with steps, awnings, shop signs with period lettering
  - fire escapes and drainpipes
  - varied heights and setbacks along a street
- **Materials.** Brick, stone, wood, painted metal and cobbles all need texture, not flat color. Draw tileable textures on a 2D canvas (`THREE.CanvasTexture`, created synchronously, so no loading problem). Vary the tint per building.
- **The street.** Cobbles or packed dirt, curbs, sidewalks, gutters. Add puddles or snow patches as the story's weather demands.
- **Street props.** Gas lamps, telegraph poles with sagging wires, carts, crates, barrels, hydrants, posters. Add background extras (seeded random looks) walking or standing.
- **Sky and depth.**
  - a gradient sky dome, not a flat background color
  - two or three layers of distant skyline silhouettes
  - fog tuned so the distance fades
  - for harbors, water with a moving normal or ripple
- **Light.**
  - turn on shadows (`shadows` on the canvas, `castShadow` / `receiveShadow` on the sun, props and figures)
  - pick a sun direction that models the forms
  - keep the time of day consistent with the story (a winter noon is low and pale)
- **Finish.**
  - Install `@react-three/postprocessing` for subtle ambient occlusion, a vignette, and bloom only on lights.
  - Keep antialiasing on.
  - Ask the user before adding a dependency the project doesn't have.
- **Performance.** Detail costs render time. Use instancing (`InstancedMesh`) for repeated parts: windows, cobbles, bricks, fence posts.

## Animals

Box animals look like toys. In order of preference:

1. **A free glTF model with its own animations.** Good CC0 sources:
   - Quaternius animated animals
   - Kenney
   - CC0 models on Poly Pizza

   Use the model this way:
   - Download it to `public/<case>/models/`.
   - Log the source and license in `CREDITS.txt`.
   - Load it with three's `GLTFLoader` behind `delayRender` / `continueRender`.
   - Drive its clip from the frame: `mixer.setTime(frame / fps)`. Never use real time, or the render won't match the preview.
2. **A hand-built animal**, if no fitting model exists:
   - rounded shapes (capsules, lathe bodies), with correct proportions taken from a reference photo
   - legs jointed at the knee and hock, and hooves or paws
   - a neck and head with ears and eyes, and a mane and tail where the animal has them
   - a real gait cycle (for a horse at a walk: four beats, diagonal pairs)

Animals stay realistic in proportion and movement even though the people are cartoon stickmen. The contrast is fine; the user wants the world to feel real.

## Characters

Each named character must be recognizable from silhouette alone, at a distance, without the name super.

- **Write a cast sheet** in `action.ts` before the shot list: one line per character with the one or two traits that set them apart. No two characters may share the same main color plus hair plus headwear.
- **Traits the `Look` type should support.** Add them to `Stickman.tsx` as they are needed:
  - headwear: bowler, flat cap, top hat, bonnet, kerchief, police or fireman helmet, sailor cap
  - face: mustache, beard, sideburns, glasses, freckles, an age line for elderly people
  - hair: style (short, parted, curly, bun, braids) and color, gray for the old
  - build: height and width scale, posture (a stoop and slower gait for the old, a bounce for kids)
  - clothes: apron, overalls, uniform with badge or buttons, dress or skirt, coat, scarf, rolled sleeves
  - props: bucket, lunch pail, cane, pipe, bag, tool
- **Ground traits in the history.** A firefighter wears a helmet and coat, a Navy cadet a sailor uniform, an Italian immigrant laborer a cap and vest. Don't invent features of real people that photos contradict.
- **Extras.** Give them seeded random combinations so no crowd is a row of clones, but keep them visually quieter (muted colors) than the named cast.

## Contact-sheet check

Add these to the usual checks:

- Is any wide shot a bare wall or empty ground?
- Does every animal read as real at thumbnail size?
- Could you tell the named characters apart with their faces covered?
