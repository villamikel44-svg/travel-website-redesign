# Atlas Journeys — Portfolio Redesign

A responsive, editorial travel-planning landing page prepared as a self-contained portfolio demonstration. The visual direction uses a warm paper palette, oversized display typography, layered destination panels, responsive navigation, motion-aware reveals, and Italian, English, and Spanish interface copy.

## Demonstration content

The brand, people, testimonials and service descriptions in this package are fictional examples created for presentation. Geographic destinations are real, but the scenic images are AI-generated illustrations in a photographic style, not documentary photographs or verified views. No client photography or logos are included. Social, privacy, and booking destinations have been removed or replaced with in-page demo links. No analytics, tracking identifiers, credentials, or account URLs are included.

## Files

- `index.html` — accessible single-page structure and demo content.
- `style.css` — responsive visual system and page styling.
- `script.js` — navigation, destination carousel, language switching, and motion behavior.
- `translations.js` — IT/EN/ES demonstration strings.
- `assets/images/` — six locally stored, AI-generated WebP destination and coastal illustrations and an original SVG favicon.

Open `index.html` in a browser to view the static demo. Each destination has its own image in the carousel and destination gallery. All media and scripts are local. The language selector is a front-end preview feature and stores its choice locally in the browser.

## Planned WordPress integration

The design is intended to be integrated into a WordPress child theme while leaving the active parent theme, page builder, and content model in control of rendering. The supplied CSS can be adapted into the child theme stylesheet, while the small reveal script can be enqueued as a versioned child-theme asset. Header, footer, destination cards, and editorial sections should map to existing WordPress templates or page-builder sections rather than duplicating site-wide systems.

For production, replace the fictional copy and illustrations with approved content and licensed media. Make navigation and calls to action point to the site’s WordPress pages. Store destination cards and editorial content in maintainable WordPress fields or blocks. If multilingual publishing is required, connect each language to its own WordPress page and localized URL through the site’s chosen translation plugin; the client-side selector in this demo is not a production localization or SEO solution.

Before release, validate the integration in a staging environment across mobile and desktop, including keyboard navigation, reduced-motion behavior, image loading, page-builder compatibility, translated URLs, and any approved forms or consent tools. This portfolio package itself contains no forms, analytics, consent scripts, or production integrations.
