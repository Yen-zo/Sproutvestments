# Sproutvestments

An early, web-based personal finance prototype inspired by the idea of investing small amounts over time. This beta is a simulation, not a payment or investment service.

## Run locally

Open `index.html` in a modern web browser, or use a local development server. No installation, build tools, API keys, or dependencies are required. The project can also be hosted as a static site on GitHub Pages.

## Current features

- Minimal home page and original transparent SVG sprout logo.
- Demo card setup prompt with fixed, fictional details.
- Simulated $1 deposits and withdrawals.
- Withdrawal protection when the simulated balance is below $1.
- Responsive layout for desktop and mobile.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page elements and card dialog |
| `style.css` | Layout, typography, colors, responsive styles |
| `script.js` | Demo state, event handlers and balance updates |
| `sprout.svg` | Transparent brand icon and favicon |
| `README.md` | Project documentation |

HTML defines the elements, CSS handles presentation, and JavaScript handles behavior. Money amounts are represented as integer cents. JavaScript updates existing elements without creating new ones.

## Safety and limitations

No real card information can be entered into the demo fields. The app does not connect to any financial provider, store card details, transmit requests, move money, or execute investments. Demo state resets when the page reloads. Never put real credentials, financial records, or payment card details in this repository.

## Next milestones

1. Expand the home page and refine the UI.
2. Add a local transaction ledger and round-up calculations.
3. Add simulated contribution and investment tracking.

Any real financial integration would be a separate project milestone, subject to provider authorization, account eligibility, and a security review.
