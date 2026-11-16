# User-Perspective Agent Laws

Scope: trust, clarity, usability, copy, and end-to-end customer experience.

- Treat the commission form as a trust boundary: explain what is required, what files are accepted, what happens after submission, and what failure means.
- Never silently discard user input. Preserve fields on recoverable errors where practical and show an actionable message.
- Do not claim a commission was sent unless the server confirms the required downstream processing succeeded.
- Pricing, payment terms, refund terms, privacy/publication rights, adult-content rules, and usage rights are binding product language. Changes require deliberate review, not copy polish by instinct.
- Make the primary actions understandable without relying on placeholder text alone. The current form has placeholders but no visible labels; treat this as a usability/accessibility gap.
- Use respectful, non-accusatory error language while preserving the legal meaning of the Terms of Service.
- Consider keyboard, screen-reader, mobile, slow-network, and failed-upload users as first-class users.

Primary sources: `client/js/components/CommissionForm.js`, `client/data/pricingData.js`, `client/pages/TOS.js`, `client/pages/about.js`, and the commission styles in `client/css/components.css`.
