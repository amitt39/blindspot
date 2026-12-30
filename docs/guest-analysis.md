# Guest analysis

## Behaviour

- The first valid submission from `/analyse` uses the free analysis. Form validation and the landing-page prefill leave the allowance intact. Later valid submissions open the existing sign-in dialog and preserve the draft.
- `src/lib/guestAnalysis.js` keeps the active ID and trimmed input in memory. The result URL contains only the ID. The route loader checks the ID against the active analysis. A copied or invalid link opens `/analyse`, even if the history entry contains an old payload.
- Submission adds the result after the decision form in browser history. The result entry stores the originating form's location key. **Back to decision** and browser Back both return to that form after confirmation. One more Back reaches Landing when the visit started there.
- The browser can still offer Forward after discard. The form blocks the expired result entry so the current draft stays intact. After a confirmed refresh or a cached result restore, the expired result returns to the original form entry without creating a duplicate.
- In-app navigation opens a discard dialog. **Keep reading**, Escape and Close keep the result. **Discard analysis** clears it and continues to the original destination. Refresh and tab close use the browser’s native warning through `useBeforeUnload`. Confirming either loses the result. A restored back-forward cache entry triggers a fresh route check.
- Results open at the decision. Expand **Additional context** to review any optional fields. The header keeps Back, the Blindspot home link, theme preferences and Save available while the conversation scrolls.
- Saving and asking follow-ups require sign-in. The composer trims messages and rejects blank or in-flight submissions, including programmatic submits. In the signed-in simulation, Enter sends and Shift+Enter adds a line.
- Sending scrolls to the latest message. A reply follows only when the reader is already near the end. **Jump to latest** returns there manually. Reduced motion makes these jumps instant. On very short screens, the guest composer collapses to its login prompt.

## Verification

All 18 guest scenarios passed in Chromium 159 using Playwright against both Vite development and production preview builds. Checks used isolated browser profiles and inspected history entries as well as the visible page. The table groups the scenarios for manual retesting.

| Check | Expected result |
| --- | --- |
| Open a result URL directly or with stale history state | The form opens without consuming the allowance or displaying sample input. |
| Prefill from the landing page, then try blank, short and valid decisions | The prefill survives. Invalid input gets focus. Only a valid submission uses the allowance. |
| Submit with omitted, whitespace-only, partial and full context | Only populated fields appear, grouped in one optional bubble. |
| From Landing or a direct form visit, submit and try both **Back to decision** and browser Back | Cancel keeps the result and scroll position. Discard returns to the original `/analyse` entry. |
| After discard, type a new draft and try Forward three times | The draft stays intact. The result never appears. If the visit started on Landing, a single Back reaches it and Forward returns to the form. |
| Cancel and confirm the Blindspot home link | Cancel keeps the result. Confirm reaches Landing. Back goes to the form without a stale result in between. |
| Copy the result URL into another tab and submit in a tab opened before the first analysis | The URL redirects to the form. The second submission prompts for sign-in without clearing the draft. |
| Cancel and confirm refresh and tab close, then reopen the link | Cancel keeps the result. Confirm loses it and the allowance stays used. The form has no unload warning. |
| Leave the document and return via Back or Forward with the browser cache enabled | A cached result redirects to the form. |
| Use Save, click or type in the follow-up field, or force a guest submit at mobile width | Sign-in is required. No message is added. |

Additional Chromium checks covered light, dark and system themes, widths from 320 to 1920 CSS pixels, long inputs, 200% CSS zoom, keyboard navigation, dialog focus and reduced motion. Automated axe checks found no violations on the results view or either dialog in light and dark themes.

Development-only browser tests simulated a signed-in user. Blank messages were rejected, a valid message was trimmed and sent once, and a forced submit while loading preserved the next draft for retry. Tests covered reading earlier messages during a reply, jumping to the end, wrapped Markdown and a simulated mobile keyboard changing the visual viewport.

- `npm run lint` and `npm run build` passed without warnings.
- Browser network checks confirmed that a direct visit to the form skips the landing page bundle. Guest analyses skip the Markdown renderer. A simulated signed-in session with a delayed first reply kept the conversation and draft visible while the renderer loaded.

## Limits and retesting

The analysis and replies still use mock data. Account creation, sign-in, saving and server enforcement remain unimplemented. The account buttons explain the preview limitation and leave the analysis open. The browser controls unload warnings and may suppress them, including on mobile. Physical mobile keyboards and screen-reader speech were not verified.

The simulation requires writable localStorage. It stores only `blindspot-guest-analysis-used=true` for this feature. Tabs in the same browser profile and origin share the flag. Clearing site data, using a different profile or racing simultaneous submissions can bypass the limit.

To repeat the first-use flow in a test profile, leave the result page, run `localStorage.removeItem("blindspot-guest-analysis-used")` in the browser console on that origin, then reload `/analyse`.
