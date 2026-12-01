# Nutri Elan cinematic website implementation prompt

Build the Nutri Elan website in Next.js with TypeScript. Use the attached frame package to implement the uploaded video as a scroll-controlled cinematic homepage. Work inside the existing project where one exists; inspect it before changing its structure. Preserve working features and follow its conventions. Complete implementation and verification, not just a plan.

## Supplied files and installation

Copy the contents of this package's public folder into the application's public folder. Do not add another public directory inside public. Read public/nutrielan/sequence.json for authoritative counts, dimensions and filenames.

Desktop: /nutrielan/frames/desktop/frame_0001.webp through frame_1440.webp, 1280 × 720, 24 frames per second, 60 seconds.
Mobile: /nutrielan/frames/mobile/frame_0001.webp through frame_0720.webp, 640 × 360, 12 frames per second, the same 60-second source.
Poster: /nutrielan/poster.webp. Final still: /nutrielan/end.webp.

The frames are extracted from the user's actual generated video. They are not eight independent illustrations and are not real-time 3D models. Preserve their order, colours and composition. Do not regenerate imagery, invent missing frames, upscale them as purported 4K, or use a timed autoplay video instead of scroll playback.

## Visual direction

Premium, restrained food-brand presentation: deep aubergine and warm cocoa in the opening, transitioning into warm ivory as the supplied footage brightens. Use the original blue Nutri Elan logo when available. Pair elegant editorial serif headings with a highly readable sans-serif body. Use refined spacing, subtle borders and restrained champagne accents. No excessive gradients, glass cards, bouncy transitions or invented awards.

Header: logo, Home, Shop, Our Story, Ingredients, Contact, cart and account access. On mobile use an accessible menu. Header links must work. Maintain sufficient contrast as the background changes.

## Scroll sequence implementation

Create a client-only CinematicSequence component. Prefer a sticky stage and native page scroll. A single GSAP ScrollTrigger may drive progress if GSAP is already used or installed deliberately; do not add competing scroll engines. Never trap wheel or touch events.

Start with a desktop wrapper height of approximately 900svh and a 100svh sticky viewport, giving roughly eight viewports of animation travel. Make the scroll distance a single configurable value. Use a shorter 600svh wrapper on mobile. The media's 60-second duration does not mean the visitor waits 60 seconds; scroll distance controls the experience.

Compute progress over the wrapper's actual travel, clamp it to 0–1, and select:
index = Math.round(progress * (frameCount - 1))
filename = frame_(index + 1 padded to four digits).webp

Use the selected variant's frameCount. Desktop and mobile map to the same normalised progress despite different frame counts. Scrolling upward must reverse the sequence correctly. No off-by-one requests, frame_0000 or frame_1441.

Draw only when the desired decoded frame or canvas size changes. Use requestAnimationFrame to coalesce work. Avoid React state updates on every frame. Do not run a permanent render loop when the stage is offscreen.

Keep the source aspect ratio. Use contain scaling as the safe default, with a stage background that matches the footage. Do not stretch or blindly cover-crop the canvas: the final collection spans the width. On ultrawide screens allow a colour-matched surround. On portrait mobile, put the landscape scene in a clear 16:9 media area and copy above or below it. The supplied mobile frames are smaller landscape images, not a portrait reframe.

Set the drawing buffer from the displayed media dimensions, cap pixel ratio at 1.5–2, and avoid allocations larger than useful source resolution. Recalculate through ResizeObserver and retain current progress on resize or orientation change. Never change canvas dimensions on every scroll.

## Loading and memory

Do not eagerly load or decode all 1,440 frames. That would consume gigabytes of decoded memory even though the compressed files are much smaller.

Show poster.webp immediately. Preload the first frame and a short initial window, then prioritise the exact target frame and nearby frames. Use a bounded request queue with approximately four to six concurrent requests, favour the scroll direction, and cancel or deprioritise stale requests after large scroll jumps.

Use a bounded LRU decoded-frame cache, starting around 48 desktop frames and 24 mobile frames. Release ImageBitmaps with close() when evicted. Adapt down if measured memory is excessive. Compressed downloads may use normal HTTP caching; decoded image retention must remain bounded.

When the target has not loaded, retain the last valid frame rather than flashing a blank canvas. Retry failed frames at most a small bounded number of times, then retain a nearby valid frame or poster. Do not silently request another index forever. Expose an unobtrusive loading state and make Shop Collection usable immediately.

Choose mobile before bulk loading, and load only one variant at a time. Reduced-motion or Save-Data mode should use a static product still and normal page flow without a long pinned region. If scripting or canvas fails, preserve headings, shopping links and product content in HTML.

## Copy and actual video timing

The source begins with grains, reveals all four products, features Choco Millet, Millet Nutri Bar, Nutri Ragi Mix and Ragi Bhel, then gathers the collection on an ivory background.

Use these approximate editorial ranges as a starting point and verify transitions against the supplied frames before locking overlays:
0–4 seconds: “It starts with something small.”
4–12 seconds: “Goodness, beautifully made.” and Shop Collection.
12–23 seconds: “Choco Millet Nutri Bar” with a short ingredient-focused line.
23–31 seconds: “Millet Nutri Bar”.
31–39 seconds: “Nutri Ragi Mix”.
39–46 seconds: “Ragi Bhel”.
46–60 seconds: “Meet your everyday favourites.” and an action to the collection below.

Convert times into progress using time / 60. This is an approximate overlay map, not a guaranteed shot-detection result. Use the contact sheet for overview and inspect nearby actual frames to refine it. The video has its own shot transitions; do not promise a seamless camera move where a cut exists. Do not interpolate or crossfade product labels between frames.

Keep headings, copy, links and progress indicators in HTML above or outside the canvas. Use short fades at editorial changes; keep a stable accessible text summary and do not announce every frame to screen readers. At each stage visually check that the copy does not cover product labels or important ingredient imagery. Mobile copy belongs outside the landscape frame.

Provide a visible “Skip to collection” anchor. Respect reduced motion when navigating. Release the stage naturally at the end and show a genuine product grid below it; do not pretend areas inside the canvas are clickable product cards.

## Pages and shopping

Build Home, Shop, Our Story, Ingredients, Contact, FAQs and individual pages for:
- Choco Millet Nutri Bar
- Millet Nutri Bar
- Nutri Ragi Mix
- Ragi Bhel

Nutri Ragi Mix replaces Ragi Murukku in this requested catalogue. Do not include Ragi Murukku or automatically redirect its old URL to a different product.

Below the cinematic opening include: four-product collection, product-specific ingredient highlights, approved brand story, genuine testimonials only if supplied, FAQs and footer.

Use original product photos supplied separately for shop cards and product galleries, not distorted labels from extracted video frames. If the original logo or product assets are missing, identify the exact required assets and keep clearly marked development placeholders. Never present generated replacements as exact pack photography.

Product pages need gallery, description, confirmed price and pack size, stock, quantity, ingredients, verified nutrition/allergens, preparation and storage details when supplied, delivery/returns and related products. Read the attached site architecture document if present and implement its agreed scope.

Preserve an existing working commerce backend where appropriate. Cart, checkout, accounts, orders and payment must use actual server-side integration. Do not invent prices, use fake payment success, or claim checkout works without configuration and end-to-end validation. If integrations are unavailable, complete the presentation and clearly report the remaining configuration.

## Ingredient content source

Use the client's lists, preserved here. Resolve ambiguous wording against approved labels before public release; do not silently invent corrections.

Choco Millet Nutri Bar: dates; cocoa extract liquid; cocoa powder; dates syrup; honey; cardamom; almond; pumpkin seeds; ghee; jaggery; jowar miller; crisp rolled oats; gar gum; yellow raisins; cashewnut.

Millet Nutri Bar: dates; dates syrup; honey; little millet; cardamom; almond; pumpkin seed; ghee; jaggery round; jowar millet; crisp rolled oats; gar gum; yellow raisins; cashewnut.

Nutri Ragi Mix: ragi; rice; wheat; toor dal; urad dal; chana dal; jeera; pepper; methi; mustard seed; curry leaves; flax seeds; almonds; cashew; walnuts; peanuts.

Ragi Bhel: ragi murmura; peanut; fried gram; fried curry leaves; cashew; coconut slices; sunflower oil; sugar; chat masala.

Open terminology: “gar gum”, “jowar miller”, “crisp rolled oats”, “jaggery round” and “chat masala”. Do not add little millet to Choco Millet from older site content without confirmation. Ingredient hero imagery is illustrative and is not an exhaustive ingredient declaration. Do not infer allergen safety, nutritional values or medical benefits from video visuals.

## Acceptance checks and handover

1. Run the project's production build and relevant checks; report commands and results honestly.
2. Verify first/last frame, all four products and correct forward/reverse mapping.
3. Test fast scroll jumps, resizing, orientation changes and scroll restoration mid-sequence.
4. Test 390px mobile, tablet, desktop and ultrawide; no stretched or clipped product packs.
5. Test cold-cache throttled loading and failed image requests; no blank stage or blocked shopping.
6. Confirm only one resolution variant loads and decoded cache memory stays bounded.
7. Test reduced motion, keyboard navigation, visible focus, skip link, headings and real links.
8. Check collection cards, ingredient pages and supplied product assets. Keep text readable over changing footage.
9. Verify purchase paths against actual integration where configured; clearly list any backend or content blockers.
10. Deliver working components, styles, manifest integration and concise setup notes. Do not leave a static mockup in place of the requested scroll interaction.
