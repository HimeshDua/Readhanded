# Readhanded design rules

Readhanded makes it easy to find a free classic, start reading, and return to the same place. The landing page helps people discover books. The reader keeps the book in focus.

## Brand and theme

- Write **Readhanded** with a capital R. Use [the official mark](public/icon.svg), the ivory three-page hand on raspberry. Render it through [BrandLogo](components/brand-logo.tsx) where it identifies the app.
- Use the light and dark tokens in [globals.css](app/globals.css) for text, surfaces, borders, focus, and primary actions. Check contrast against the actual background in both themes. Keep raspberry for the brand and meaningful emphasis.
- Use the existing Inter interface typography and the reader’s separate typography settings. Keep interface copy short and legible.

## Layout and controls

- Preserve the current Browse, book detail, and recommendation layouts during refinements. Keep their navigation, hierarchy, and controls recognizable unless the task calls for a redesign.
- Use the [shared Button](components/ui/button.tsx) and its [variants](components/ui/button.module.css). The primary action uses the raspberry pill. Use the quiet secondary or outline treatment for supporting actions. Keep hover, focus, pressed, and disabled states distinct.
- Keep cards and borders purposeful. Use spacing and alignment to group related content. Keep visible keyboard focus and clear names for icon-only controls.

## Landing page and motion

- Work from the [hero](components/essentials/hero.tsx), [landing styles](components/essentials/landing.module.css), and [genre list](components/essentials/subject-list.tsx). Keep the main browsing action easy to find.
- Keep the raspberry genre pills crisp as their labels appear. Avoid gray placeholder fills and heavy pink hover glows. Let the label color carry hover emphasis when it does not signal another state.
- Keep content readable before and during motion. Respect reduced-motion settings and avoid delaying access to links or controls. Check scroll-triggered effects at their actual scroll positions with mouse and touch.

## Before handing off a visible change

Check the affected flow on a narrow screen and a desktop in both themes. Check keyboard navigation and reduced motion for interactions you changed. For reader changes, check that the reader can still open a book and return to the saved position. Report what you actually checked.
