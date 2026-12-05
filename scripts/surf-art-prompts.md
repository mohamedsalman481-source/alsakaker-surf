# Surfing character and prop art — production prompts

All four assets were generated through built-in ImageGen with true transparency, then cropped/resized/packed only. Original generated PNGs remain unchanged in the conversation workspace. The game ships only compressed WebP atlases.

## Shared references

- Existing Layla cartoon portrait: longer loose brown curls, teal clothing.
- Existing Layali cartoon portrait: short tight curls, floral clothing.
- Approved surfing concepts: rear three-quarter camera, bright turquoise water, toddler surfing poses, teal/yellow and pink/lilac boards.

## Hero atlases (two separate generation calls)

Use case: stylized-concept. Asset type: production sprite atlas for a 2.5D children's surfing game. One transparent background asset, exactly 3 columns × 2 rows; six equally sized square cells on a 1536×1024 canvas. No panel lines, text, labels, UI, environment, water splashes, floor shadow, white outline or baked background. Entire full-body character and entire board inside each cell, generous gutters. Same character, board/body scale, camera slightly above and behind; head lightly turned to show the cute recognizable three-quarter face. Nose points up/right. Fully covering long-sleeved surf suits and flotation vests. Rich clean children's animation finish, upper-left light.

Pose order: neutral bent-knee arms-out surfing; lean left; lean right; jump with bent knees and feet on board; low forward boost stance; funny surprised wobble with waving arms, no injury or added props.

- Layla: longer loose brown curls, big brown eyes, teal suit, yellow float vest, teal/yellow board with simple white wave emblem.
- Layali: shorter tight brown curls, big brown eyes, purple/magenta floral suit, coral-pink vest, pink/lilac board with tiny flowers.

## Props atlas

Use case: stylized-concept. One true-transparent 4×2 prop atlas, equal square cells, generous gutters. Toy-like rounded clean glossy cartoon, same upper-left light and slightly elevated three-quarter camera. No people, environment, UI, typography or water plane. Reading order: orange/white buoy with top handle; rounded grey mossy rock cluster; two driftwood logs tied with rope; small empty white/blue dinghy; blue curled foam wave ramp; golden scallop shell; golden wrapped candy; translucent blue bubble orb with white shield emblem. Objects isolated in their own cells.

## Cosmetic variants atlas

Use case: stylized-concept. One true-transparent 2×2 atlas. Neutral stance and camera from the top-left hero frames, same board/body scale and distinct face/hair identity. Fully covering long-sleeved suits, flotation vests with yellow buckles. No text, environment, shadows or splashes. Reading order: Layla orange/coral suit and sun-emblem board; Layla lavender/navy suit and moon-emblem board; Layali sunny-yellow/mint suit and flower board; Layali cobalt/aqua suit and flower board.

## Integration

- Hero atlases: 512 px square cells, 3×2, anchor `[256,490]`.
- Cosmetic variants: 512 px square cells, 2×2, anchor `[256,490]`.
- Props: 256 px square cells, 4×2, anchor `[128,242]`.
- Exact source rectangles are in `assets/surf-art.json`.
- Packing uses one common scale across all frames within each hero atlas; skin/hair are never recolored in code.
