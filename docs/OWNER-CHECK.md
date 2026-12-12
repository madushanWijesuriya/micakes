# Owner check list

The owner checks the whole site at the end (owner, 2026-12-12), not after each task. Every task that made a
choice for the owner adds it here. Strike an item out once the owner has confirmed or changed it.

## T13 Cake data v2 (Claude judged these from the photos)
- **Icing:** Fondant = makeup theme cake only. Ganache = Oreo strawberry, square chocolate truffle, plain
  chocolate ganache. Light icing = the other 5 plain cakes. Every other cake = Buttercream. Check the tuxedo cake
  (fondant?).
- **Categories:** Kids = teddy bear, unicorn, alphabet blocks. Theme = makeup, tuxedo, gym, chef, cartoon drip,
  Best Dad, Best Husband Best Dad. Love & anniversary = two-tier rose (now "homecoming cake"), ring topper,
  Mr & Mrs, peach rose, 25th, red heart, couple portrait. Vintage heart and the "lovely wife" heart cake are in
  Birthday.
- **Keywords** still *(proposed)* in the PRD: kids birthday cake, anniversary cake, bento cake; Plain cakes page
  uses "butter cake".
- **Bento** has no photos, so it has no page or link yet.
- **Plain cakes:** only chocolate ganache has a photo (it has a piped border: does it count as plain?). The other
  5 show "Slice photo coming" until T15.
- **Cutouts not used yet** (real photo is HEIC only): "Happy Birthday DAD" chocolate cake, peach macaron drip
  cake, single yellow rose cupcake. Send a JPG to add them.

## T14 Cakes page filters
- **/cakes/ shows every cake**, also the ones without an edited cutout (they show the real photo), like the
  category pages do. DESIGN.md says only cutout cakes should appear there. Pick one: show all, or only cutouts
  (then DESIGN.md or the code changes).
- **Page intro** changed to "Filter by kind, flavour or icing to see cakes we have made. …".
- **Empty state** copy: "Nothing matches that yet" + WhatsApp button, "Plan a custom cake" and "Clear filters".

## T15 Flavours page (owner input asked at the end, owner 2026-12-12)
- **Send: a description for each flavour** (Chocolate, Butter, Chocolate ganache, Ribbon, Sponge, Fresh fruit).
  They show "Description coming" now. Your words go in `src/data/flavours.ts` unchanged.
- **Send: one line for Buttercream and Fondant** (also "Description coming"). Ganache ("A glossy chocolate
  coating.") and Light icing ("A thin layer of cream. Works with any flavour.") use the PRD wording: OK?
- **Send: a slice photo per flavour.** Only Chocolate ganache has a photo, and it is the whole plain cake, not a
  slice. The other 5 show "Slice photo coming".
- **Keywords** still *(proposed)*: title "Chocolate Cake & Butter Cake Flavours, Nugegoda", h1 "Chocolate cake,
  butter cake, ribbon cake and more".
- **Copy written by Claude:** intro "Any design can be made in any of these flavours, and each one is also sold as
  a plain cake. …"; size pills "Bigger on request", "Bento 250g", "Cupcakes, box of 12 or 24".
