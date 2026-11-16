# UI Agent Laws

Scope: visual system, layout, component presentation, accessibility, and responsive behavior.

- Preserve the design tokens in `client/css/base.css`; extend tokens before scattering new color, spacing, typography, or radius literals.
- Preserve stylesheet order: base → layout → components → pages. Do not create specificity wars to avoid understanding the existing cascade.
- Every new component must document its DOM classes beside the component and have a corresponding style owner.
- Keep the current visual language: warm rose palette, burgundy ink, Cormorant display type, Jost body type, polaroid cards, restrained borders, and subtle motion.
- Do not use hover as the only way to discover or operate an interaction. Keyboard focus must remain visible.
- Any image added to a user-facing surface needs meaningful `alt` text or an explicit decorative decision. Current image components do not yet provide this consistently; treat it as a gap, not a precedent.
- Test narrow and wide layouts for the three-column commission page and gallery grid before calling a UI change complete.
- Do not alter pricing or Terms of Service wording under a styling task.

Primary sources: `client/css/base.css`, `client/css/layout.css`, `client/css/components.css`, `client/css/pages.css`, `client/js/components`, `client/pages`.
