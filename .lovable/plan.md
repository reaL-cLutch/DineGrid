
Goal: replace the current text/emoji-style restaurant markers with real brand logos, fix the zoom-level visibility issue for those markers, and reuse the DineGrid website logo on the landing/splash screen as requested.

What I found
- `src/components/RestaurantMap.tsx` still renders markers as `L.divIcon` circles with text initials, not real brand logos.
- Popup close-on-move logic is already present for `movestart`, `zoomstart`, and `drag`, so the remaining complaint is now about marker/logo visibility while zooming out.
- `src/components/DineGridLogo.tsx` already uses the created website logo PNG.
- `src/components/SplashScreen.tsx` still uses emoji-based branding (`🍽️` and floating food emojis) instead of the DineGrid logo, so the landing screen is inconsistent.
- There are no restaurant brand logo assets in `src/assets` yet, only `dinegrid-logo.png`.

Implementation plan
1. Add restaurant logo assets
- Create a small asset set for supported brands shown in the dataset: McDonald’s, Pizza Hut, Domino’s, Burger King, KFC, Subway, Taco Bell, Belgian Waffle, Starbucks, Chai Point, MTR, Meghana Foods, Truffles, Empire, Vidyarthi Bhavan.
- Use local static images/SVGs in `src/assets/restaurant-logos/` and map restaurant names to asset paths in code.
- Keep a clean fallback badge for any restaurant without a logo so no marker breaks.

2. Rebuild marker rendering for logo markers
- Update `RestaurantMap.tsx` so `createCustomIcon` uses a consistent HTML structure:
  - white circular/squircle badge
  - centered logo image
  - subtle border + shadow for map readability
- Use fixed dimensions and `background-size/object-fit` rules so markers remain crisp and centered.
- Keep anchors/popup offsets aligned so markers do not look rotated or off-center.

3. Fix markers disappearing at lower zoom levels
- Adjust marker icon sizing/class styling so the logo image is rendered inside a stable container rather than relying on fragile inline layout.
- Review Leaflet icon sizing/anchor math and CSS overflow to avoid logos clipping/disappearing when the map is scaled at different zooms.
- If needed, separate the outer pin/badge size from the inner image size and enforce minimum visible dimensions with CSS classes in `src/index.css`.

4. Keep popup behavior reliable during zoom/move
- Preserve the existing popup-close handlers and tighten them if needed by listening to the most reliable Leaflet movement events.
- Make sure the popup closes before or during zoom transitions so it never lingers awkwardly while the map changes scale.

5. Add the DineGrid logo to the landing page
- Update `SplashScreen.tsx` to use the same `dinegrid-logo.png` branding used in the top-left app header.
- Replace the large emoji hero and floating food emojis with logo-first branding so the landing screen feels professional and visually consistent.
- Keep the DineGrid wordmark and animation, but base the splash identity on the real logo rather than emojis.

6. Validate end-to-end
- Verify splash screen shows the DineGrid logo.
- Verify map markers show real brand logos.
- Verify markers remain visible while zooming in and out.
- Verify popup behavior still closes correctly on map movement.
- Verify no regressions in search, fly-to, location button, and order panel flows.

Technical details
- Primary files to update:
  - `src/components/RestaurantMap.tsx`
  - `src/components/SplashScreen.tsx`
  - `src/index.css`
  - `src/assets/restaurant-logos/*`
- Likely code changes:
  - replace `getRestaurantInitials()` with a logo registry
  - generate `L.divIcon` markup using `<img>` tags and stable CSS classes
  - add marker CSS classes such as:
    - `.restaurant-marker`
    - `.restaurant-marker__badge`
    - `.restaurant-marker__logo`
    - `.restaurant-marker--fallback`
- Fallback approach:
  - if no brand logo exists, render a polished monogram badge instead of broken/missing content

Known dependency/blocker
- To use actual official brand logos properly, I need the logo image files available in the project. If they are not already included, implementation will require either:
  - adding provided logo assets, or
  - sourcing/importing appropriate logo files during the build step in editable mode.

Acceptance criteria
- Restaurant markers use real brand logos instead of emoji/initials.
- Brand logos stay visible across zoom levels and do not disappear when zooming out.
- Splash/landing screen uses the DineGrid logo instead of emoji artwork.
- Popups still dismiss correctly during map interactions.
