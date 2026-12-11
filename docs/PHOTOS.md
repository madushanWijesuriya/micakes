# Cake photos

How a raw order photo becomes a cake cutout for the site. The owner edits each photo with an AI image tool, then `npm run photos` (task T12) finishes it. See DESIGN.md "Images" for where each kind of photo is used.

## Rules
- Only cakes Mi Cakes made. No stock, borrowed or AI-invented cakes, and no AI-invented angles.
- The edited cake must look the same as the real one: same decorations, colours, lettering and shape. Customers order what they see.
- Keep the original photo. Gallery uses the originals.
- Save the edit as PNG (never JPEG, which loses the transparency) and name it after the cake: `pink-butterfly-birthday-cake.png`.

## Workflow
1. One photo per chat. Start a new chat for each photo so the style of one does not carry into the next.
2. Paste the prompt below, plus the photo.
3. Check the result (see "Check before use").
4. Put the PNG in `assets/raw/cutouts/` and run `npm run photos`. The script makes the cake fully opaque, clears faint haze around it, trims it, centres it on a square with the same margin as every other cake, and writes WebP files to `src/assets/cutouts/`.

## Prompt: cake (side view)

```
Edit this cake photo for a bakery website product image.

KEEP THE CAKE EXACTLY AS IT IS:
- Do not change, add or remove any decoration, topper, flower, butterfly, pearl, colour, or lettering.
- Keep all text on the cake and toppers exactly as written (same spelling, same letters).
- Keep the cake's real shape, size and proportions. Apart from the small fixes listed under LIGHT RETOUCHING, do not change how the cake looks.
- The cake must stand on a plain white, round, flat cake board. If the original shows a turntable, stand, plate or a different board, replace it with a plain white round cake board of a matching size. Keep the cake itself unchanged.

LIGHT RETOUCHING (small fixes only):
- Fix small cracks, dents and rough patches in the icing so the surface looks neat, but keep its natural texture (piping lines, buttercream swirls and spatula marks stay).
- Remove crumbs, smudges, fingerprints and stray specks of icing on the cake and the cake board.
- If a pearl or sprinkle has fallen off, leave the spot as plain icing. Do not add new decorations.
- Do NOT smooth the whole cake, change its shape, straighten edges, or make it look flawless. It must still look like the same handmade cake.

REMOVE:
- The whole background (walls, furniture, plants, tables, props).
- Any hands, fingers or arms holding the cake.
- Any watermark or logo in the image.

TRANSPARENT BACKGROUND:
- Output a PNG with a real alpha channel: everything except the cake and its cake board must be fully transparent.
- No background colour, no shadow, no glow, no reflection, no coloured edge around the cake.
- Do not draw a grey-and-white checkerboard pattern. The background must be actually transparent, not a picture of transparency.
- Clean, sharp edges around topper letters, butterflies, pearls and flowers, with no white, pink or dark halo.

LIGHT AND COLOUR:
- Soft, even, natural daylight from the front-left.
- Neutral, slightly warm white balance: white icing looks clean white, not yellow, grey or blue.
- Gently improve sharpness and clarity. Keep the cake colours true to the original: do not oversaturate.

ANGLE:
- Keep the original camera angle. If the photo is taken from far above or below, do not invent a new view of the cake; leave the angle as it is.

FRAMING:
- Portrait 3:4 ratio, 960 x 1280 px.
- Cake centred, seen from the same angle as the original.
- The cake fills about 75% of the image height, with equal empty space on the left and right.

The result must look like a real photograph of the cake, not an illustration or 3D render.
```

## Prompt changes: cupcakes and boxes (top-down)

Replace the cake-board line under KEEP with:

```
- Keep the box exactly as it is. Do not add a cake board.
```

Replace FRAMING with:

```
FRAMING:
- Portrait 3:4 ratio, 960 x 1280 px, top-down view as in the original.
- The box or cupcakes centred, filling about 80% of the width.
```

## Prompt: slice photo (one per flavour, also for plain cakes)

Take a new photo of one cut slice on a plain white plate, from the side at about 45°, so the layers show. Then use:

```
Edit this photo of a cake slice for a bakery website.
- Keep the slice exactly as it is: same layers, cream, colours, crumbs inside the cake and texture. Do not add fruit, cream or decoration.
- Keep the plain white plate. Remove everything else (table, props, hands) and make the background fully transparent (PNG with a real alpha channel, no checkerboard pattern, no halo).
- Soft, even, natural daylight from the front-left; neutral, slightly warm white balance; true colours.
- Landscape 4:3, 1280 x 960 px, slice centred, filling about 70% of the width.
- It must look like a real photograph.
```

## Check before use
- [ ] The cake matches the original: lettering, number of butterflies, flowers and pearls, colours, icing texture (not plastic-smooth).
- [ ] The background is really transparent: open the PNG in Paint on a dark background. A checkerboard you can see in the picture is fake.
- [ ] No hand, stand, watermark or halo is left.
- [ ] The board is plain white and round (box for cupcakes).
If any check fails, ask again in the same chat, or use the original photo in Gallery only.
