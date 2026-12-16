# Badge

A pill label for a state or a short tag: 14px Medium, 4px × 20px padding, fully rounded (landgasti.com uses 15px; 14px is `typography.label-md` on the shared scale).

| Tone | Fill / text (light) | Fill / text (dark) | Use |
| --- | --- | --- | --- |
| Outline (default) | 1.5px `border-control` ring, `heading` text | same roles | "Coming Soon", "For Rent" |
| Alert | `cta` / `on-cta` | same | Something needs action now: "Boundary Change" |
| Warning | `warning-container` / `warning` | same roles | Needs attention soon: "Visit Overdue", "Document Expiring" |
| Success | `success-container` / `success` | same roles | Verified or done: "Visit Done" |
| Progress | `tint` / `primary` | same roles | In progress: "Under Review" |
| Neutral | `neutral-container` / `neutral` | same roles | Quiet tags: "Scheduled", "Premium" |

Tokens: `typography.label-md`, `radius.full`, `spacing.4`, `spacing.20`. Small badges in tables and lists: `typography.label-sm`, 2 × 12px padding.

## Rules

- One to three words. The word carries the meaning, never the colour alone (WCAG 1.4.1); add an icon for status where space allows.
- The outline ring is grey, not red, so red stays for the logo, the primary action and alerts. (landgasti.com uses a crimson ring.)
- Badges aren't buttons.
