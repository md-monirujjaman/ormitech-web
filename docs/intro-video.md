# First-visit intro video

A 5-second brand video that plays full screen the first time someone opens the home page, then lifts up to reveal the site.

## Behaviour

| Situation | Result |
| --- | --- |
| New tab or new browser window on `/` or `/bn` | Plays once |
| Reload, or navigating back to the home page in the same tab | Does not play (`sessionStorage` key `ormitech-intro-seen`) |
| Landing on any other page (blog post, pricing, `/p/...`) | Does not play |
| Search-engine crawlers, link-preview bots, Lighthouse/PageSpeed, headless/automated browsers | Never play; they get the normal page |
| `prefers-reduced-motion`, Save-Data | Does not play |
| Autoplay refused, video fails, or does not start within 4 s | Dropped at once, the site shows |
| Anything else goes wrong | Hard limit 9 s; CSS fallback in `globals.css` shows and unlocks the page after 12 s even if no JavaScript runs |

While it plays, page scrolling is frozen (`overflow: hidden` on `<html>` and Lenis stopped). It is released when the overlay has left the screen.

## SEO and crawlers

- The overlay is rendered by JavaScript on top of a page that is already in the served HTML. Nothing is removed or replaced in the document, so the content, headings, links and JSON-LD are unchanged.
- The only server-rendered addition is a small inline script in `<head>` (`INTRO_BOOT_SCRIPT`) that sets `data-intro` on `<html>` for eligible visitors, so the page does not flash before the overlay is up. It uses the same rules as `shouldShowIntro` (a test checks they agree) and skips crawlers, so they never get a hidden page.

## Files

- `src/components/common/IntroVideo.jsx` — the overlay (custom controls: Skip intro, sound toggle, brand-red progress line; Escape also skips).
- `src/lib/introVideo.mjs` — the "should it play?" rules and the head script. Tested in `src/lib/introVideo.test.mjs`.
- `src/components/common/SmoothScroll.jsx` — exports `setScrollLocked`.
- `public/videos/intro.mp4` (about 100 KB, 720p, faststart) and `intro-poster.jpg`.
- `src/styles/globals.css` — hide-until-ready and the failsafe animations.

To change the video, replace `public/videos/intro.mp4` (keep it small, muted-autoplay friendly, with `+faststart`). To show it on more pages, edit `INTRO_PATHS`.
