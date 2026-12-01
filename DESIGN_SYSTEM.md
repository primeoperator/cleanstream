# CleanStream Design System — Foundation v2

This document records the first shared visual foundation for the existing static HTML/CSS/JavaScript MVP. It does not introduce a framework, build step, theme editor, or database change.

## Principles

- Premium, restrained, monochrome dark interface.
- No advertising placements or promotional inventory anywhere in CleanStream.
- Consistent components across public pages, account pages, creator tools, and the player.
- Accessible focus states, readable contrast, and reduced-motion support.
- Preserve existing page behavior while gradually replacing one-off styling with shared tokens.

## Tokens

The canonical tokens live in `assets/style.css` under `:root`. Prefer the `--color-*`, `--space-*`, `--radius-*`, `--font-*`, `--motion-*`, and `--content-width` variables for new styles.

Legacy aliases (`--bg`, `--panel`, `--panel2`, `--line`, `--muted`, `--soft`, `--white`, `--green`, `--red`, `--radius`) remain temporarily so existing page styles do not break. New code should not add dependencies on these aliases.

## Component conventions

- Primary action: `button.primary` — light surface with dark text.
- Secondary action: default `button` — dark surface with a restrained border.
- Destructive action: `button.danger` — reserved red treatment.
- Compact action: `.small-btn`.
- Content surface: `.panel` or `.card`.
- Form control: `.field` wrapping a label and native input/select/textarea.
- Status feedback: `.message[data-kind="success|error"]`; neutral guidance: `.hint` or `.notice`.
- Empty/loading placeholder: `.empty`.

## Responsive and interaction rules

The existing breakpoints remain 900px and 640px. This iteration adds shared focus-visible treatment, touch highlight normalization, reduced-motion handling, and consistent control transitions. A complete mobile navigation is a later Foundation task; the existing hidden desktop navigation is not represented as a finished mobile menu yet.

## Global App Shell (Foundation v2)

The shared shell is now applied to the canonical pages and the 404 page:

- Consistent desktop header with brand, primary navigation, and session-aware account actions.
- Accessible mobile menu with expanded state, Escape-to-close, outside-click close, and close-on-navigation.
- Mobile account actions use the same Supabase session state as desktop actions.
- Active navigation state is reflected with both styling and `aria-current`.
- Shared footer with consistent brand, navigation, and product positioning.
- Nested GitHub Pages routes retain the existing `<base href="../">` behavior, so shared links resolve to the project root.

The shell uses the existing `pageShell()` entry point in `assets/app.js`; no new framework or build step is introduced. The 404 page has a small standalone menu controller so it does not need to initialize Supabase merely to render navigation.

## Scope of Foundation v2

This iteration updates the shared HTML shell, navigation behavior, and corresponding CSS. It does not alter Supabase schema, authentication semantics, video transport, payment behavior, or creator data flows.


## Page Patterns (Foundation v3)

The canonical page patterns are implemented with reusable classes in `assets/style.css` and existing page modules. They do not change authentication, database queries, payment state, or video transport.

- Home: editorial hero, creator discovery/search, and three product principles. The copy describes CleanStream as a premium space for people who support creators; it does not imply that payments or paid access are already active.
- Creator profile: identity header, channel action panel, and clearly marked membership price with an explicit notice that subscription payments are not yet enabled.
- Creator Studio: consistent page heading, profile editor panel, and separate connection/infrastructure panel.
- Account: identity block, profile settings, security, and destructive account action are visually grouped.
- Watch: dedicated player and chat columns, with a responsive single-column layout on narrow screens. Existing WHEP and Twitch Chat logic is preserved.
- Auth and recovery: retain the existing compact form pattern and behavior.

Page pattern classes are presentation-only. Existing element IDs used by JavaScript are preserved.
