# Blindspot technical handover

[Overview](#1-project-overview) · [Stack](#2-technology-stack) · [Architecture](#3-architecture) · [Progress](#4-development-progress) · [Decisions](#5-engineering-decisions) · [Verification](#6-testing-and-verification) · [Limitations](#7-known-limitations) · [Roadmap](#8-development-roadmap) · [Handover](#9-technical-handover)

**Baseline** · 30 December 2026 · `main` · `12fd492` · 15 commits reviewed. The working tree was clean at inspection. This revision identifies the application reviewed, independently of the commit that adds this document.

**Current state** · Blindspot is a client-side decision review prototype. A guest can submit a real decision and read a complete results screen. **Every successful guest submission receives the same sample analysis.** There is no analysis service, authenticated session or saved decision store.

Use this document to locate the implementation, understand its constraints and scope the next change. [Guest analysis](docs/guest-analysis.md) contains the detailed regression checklist. [README.md](README.md) is the original starter guide. When they diverge, check the current source, lockfile and Git diff first.

- **Implemented** describes code present at the baseline. Section 6 separates checks rerun for this handover from earlier reports.
- **Open** means the repository does not establish an answer. **Proposed** items are recommendations for future work, with no implied approval, vendor choice or delivery date.

## 1. Project Overview

Blindspot helps someone examine a choice, surface assumptions and risks, consider alternatives and decide what to investigate next. The user retains responsibility for the decision. The landing page presents this as **Describe → Analyse → Reflect**. Reflection is illustrated in the walkthrough. There is no separate reflection editor.

### Functional requirements visible in the product

| User goal | Current flow and constraint |
| --- | --- |
| Explore the product | Visit `/`, switch between three example decisions in the preview and explore the three workflow steps. Examples do not use the free analysis. |
| Start a decision | Choose **Analyse a decision** for a blank form, or submit the closing question on Landing to prefill `/analyse`. Both paths end at the same form. |
| Supply context | Enter a decision and optionally add background, desired outcome, constraints and concerns. Validation runs on form submission. |
| Review a result | The first valid guest submission opens `/analyse/:id` with the submitted text, populated context fields and five sample analysis sections. |
| Leave or continue | Keep reading to cancel navigation. Discard to leave and invalidate the guest result. Both Back controls return to the originating form. The brand link goes home. |
| Save, ask a follow-up or analyse again | Guests see an account prompt. Its actions report that accounts are unavailable. A second valid submission keeps the new draft intact. |
| Choose appearance | Light, dark and system preferences are available in the public footer and the results header. |

**Product boundary.** The free allowance is simulated per browser profile and origin. A guest result belongs to the active page session. It cannot be reopened by copying its URL. Discard, confirmed reload or closing the tab does not refund the allowance. There is no implemented payment plan, account entitlement policy or server quota.

## 2. Technology Stack

### Installed and configured

Versions below come from [package-lock.json](package-lock.json) and were checked against `npm ls --depth=0`. [package.json](package.json) declares compatible ranges. The project uses JavaScript, JSX, ES modules and npm lockfile version 3.

| Area | Resolved direct dependencies | Use |
| --- | --- | --- |
| Client | `react` and `react-dom` 19.3.1, `react-router` 8.5.5 | Client rendering, hooks, context, lazy components and browser data routing |
| UI | `@base-ui/react` 1.10.0, `shadcn` 4.24.1, `lucide-react` 1.96.0 | Headless primitives, local UI components, icons |
| Styling | `tailwindcss` and `@tailwindcss/vite` 4.3.5, `@tailwindcss/typography` 0.5.20, `tw-animate-css` 1.5.0 | CSS variables, utilities, prose and motion |
| Class composition | `class-variance-authority` 0.7.1, `cn` 0.5.2 | Component variants and class merging |
| Replies | `react-markdown` 10.1.0, `remark-gfm` 4.0.1 | Markdown and GitHub Flavored Markdown in assistant messages |
| Fonts | `@fontsource-variable/geist` 6.0.1 | Installed but no application import found. Global CSS requests Manrope from Google Fonts. |
| Build and lint | `vite` 8.4.6, `@vitejs/plugin-react` 6.4.0, `oxlint` 1.99.0 | Development server, Fast Refresh, production build, local preview and linting |
| Type definitions | `@types/react` 19.3.4, `@types/react-dom` 19.3.0 | Development dependencies. There is no TypeScript build or type-check script. |

The last two rows are `devDependencies`. The handover checks used Node 24.18.0 and npm 11.16.0. The root manifest does not pin Node. The locked router declares Node `>=22.22.0`. Use the verified toolchain when reproducing these results.

### Planned technologies and open choices

The interface anticipates sign-in, sign-up, saving and follow-ups. The repository specifies no backend framework, database, account provider, analysis engine, model provider or API contract. No client code reads application environment variables. There is no committed environment template. Treat those choices as open. The Vercel rewrite is evidence of SPA hosting configuration only. Live deployment status is unverified.

## 3. Architecture

### Source map

```text
index.html                       HTML shell and early theme selection
src/
  main.jsx                       StrictMode, React root and ThemeProvider
  App.jsx                        Router, loader, lazy imports and Suspense
  index.css                      Fonts, Tailwind, tokens and global rules
  pages/                         Landing, Analyse, AnalysisResult, Dashboard, NotFound
  layouts/                       PublicLayout, AnalyseLayout, DashboardLayout
  components/
    landing/                     Hero, interactive preview, walkthrough, closing form
    analyse/                     Decision fields, conversation, header, discard dialog
    auth/                        AuthRequiredModal
    dashboard/                   DecisionCard placeholder
    shared/                      Brand mark, public navigation, footer, theme switcher, GradualBlur
    ui/                          Button, variants, dialog, label and textarea
  context/                       ThemeContext.js and ThemeProvider.jsx
  data/                          decisionExamples.js, demoDecisions.js, mockAnalysis.js
  hooks/                         Placeholder, phrase rotation and conversation scrolling
  lib/                           guestAnalysis.js and utils.js
docs/guest-analysis.md           Guest behaviour, previous verification and retest guide
```

- [vite.config.js](vite.config.js) loads React and Tailwind plugins. Its `@` alias and [jsconfig.json](jsconfig.json) resolve imports to `src/`.
- [components.json](components.json) configures shadcn using the Base Nova style, neutral CSS variables, JavaScript output, Lucide and local aliases. [Oxlint configuration](.oxlintrc.json) enables React and Oxc plugins, checks hook usage and warns on mixed Fast Refresh exports.
- [vercel.json](vercel.json) rewrites `/(.*)` to `/index.html` for browser routes. A future API needs routing that keeps API responses out of the SPA fallback. [Git ignore rules](.gitignore) exclude dependencies, build output and local environment files, with an exception for `.env.example`.

### Routing and layouts

[App.jsx](src/App.jsx) creates one browser router at module scope. `RouterProvider` sits inside a `Suspense` boundary with a loading status. The theme provider wraps the application and survives route changes.

| Path | Page and layout | Current behaviour |
| --- | --- | --- |
| `/` | Lazy `Landing` inside `PublicLayout` | Sticky public navbar, outlet and footer |
| `/analyse` | Lazy `Analyse` inside `AnalyseLayout` | Guest branch uses `PublicLayout`. The authenticated branch selects an unfinished layout. |
| `/analyse/:id` | Lazy `AnalysisResult`, standalone | Loader calls `getGuestAnalysis(params.id)`. A match renders the workspace. Missing state triggers the recovery flow below. |
| `/dashboard` | Eager `Dashboard`, standalone | Publicly reachable placeholder. No route guard or dashboard layout. |
| `*` | Eager `NotFound` | Return link to Landing. Includes the navbar destinations `/login` and `/register` today. |

### State ownership and data flow

| Owner | State and lifetime |
| --- | --- |
| Landing and form components | Local React state for example selection, form values, errors, disclosure and prompts. `FinalCTA` passes a trimmed `decision` in the form entry's router state. |
| [DecisionForm](src/components/analyse/DecisionForm.jsx) | Reads that prefill at mount. Edits are local. Hidden optional fields stay mounted and their values still submit. |
| [Guest analysis module](src/lib/guestAnalysis.js) | One in-memory `{ id, input }` record per loaded module. A random UUID identifies the active result. A separate localStorage key records usage. |
| [AnalysisResult](src/pages/AnalysisResult.jsx) | Loader data supplies input. `AnalysisWorkspace` owns messages, loading state, modal state and viewport refs. The composer owns the unsent message. |
| [ThemeProvider](src/context/ThemeProvider.jsx) | Global `{ theme, setTheme }` via [ThemeContext](src/context/ThemeContext.js). The preference persists independently of the guest allowance. |

**Form contract.** [AdditionalContext](src/components/analyse/AdditionalContext.jsx) supplies the optional controls. `DecisionForm` validates trimmed strings, focuses the first invalid field and trims all five values before calling `startGuestAnalysis`. The form uses custom validation with `noValidate` and individual textarea length limits.

| Field | Requirement after trimming |
| --- | --- |
| `decision` | Required, 15–500 characters |
| `context` | Optional, at most 2,000 characters |
| `outcome`, `constraints`, `concerns` | Optional, at most 1,000 characters each |

**Data sources.** [decisionExamples.js](src/data/decisionExamples.js) supplies five rotating decision placeholders. [demoDecisions.js](src/data/demoDecisions.js) supplies Landing's preview, which uses `alternativePerspectives`. [mockAnalysis.js](src/data/mockAnalysis.js) supplies its `result` to the active workspace. The fixture's sample input, numeric ID, timestamp and messages do not initialise the session.

[AnalysisMessage](src/components/analyse/AnalysisMessage.jsx) expects arrays of strings for `assumptions`, `risks`, `perspectives` and `questions`, plus an `assessment` string. [DecisionMessage](src/components/analyse/DecisionMessage.jsx) shows the actual input and groups nonblank context fields in one optional disclosure. Runtime follow-ups have `id`, `role` (`user` or `assistant`), `content` and an ISO `createdAt` timestamp. The repository contains no API schema for these component data shapes.

### Guest result lifecycle

1. **Start.** If `blindspot-guest-analysis-used` is the string `"true"`, the guest module returns `null`. The form opens [AuthRequiredModal](src/components/auth/AuthRequiredModal.jsx) and retains the draft. Otherwise the module creates an ID with `crypto.randomUUID()`, writes the flag and holds the trimmed input in memory.
2. **Push.** Submission pushes `/analyse/:id` with `{ decisionKey: location.key }`. The normal history is `/ → /analyse → /analyse/:id`. That history entry contains the form key. The submitted payload stays in memory. Only a matching active ID yields a non-null record.
3. **Block or discard.** The mounted guest workspace uses `useBlocker`. [Back to decision](src/components/analyse/AnalysisHeader.jsx) calls `navigate(-1)`. Browser Back targets the same entry. Closing [the discard dialog](src/components/analyse/BackToDecisionModal.jsx) resets the blocker. Confirming clears the active record **before** `blocker.proceed()`. The logo uses a replacing link to `/`, so confirmation follows that separate destination.
4. **Guard Forward.** [Analyse.jsx](src/pages/Analyse.jsx) blocks a history `POP` whose target `decisionKey` equals the current form's key, then resets that blocker. The expired entry may still appear in Forward history. Attempting to visit it leaves the current form and any new draft in place.
5. **Handle document navigation.** `useBeforeUnload` requests a browser warning while an unsaved guest result is active, except when navigation is already proceeding. A persisted `pageshow` clears the active guest record and revalidates the route. This covers back-forward cache restores that resume an old document.
6. **Recover.** With no matching result, `ReturnToDecision` goes back one entry when a `decisionKey` exists and history length exceeds one. Otherwise the page replaces the stale URL with `/analyse`. Direct and copied URLs therefore reach the form. The recovery path does not mount the workspace or its guest warnings.

### Theme and design system

- [index.html](index.html) sets `html.dark` and the native colour scheme before React starts. `ThemeProvider` reads `blindspot-theme`, treats missing or unrecognised values as system, and resolves system mode with `prefers-color-scheme`. Explicit selection writes synchronously. Layout effects apply the root class and resynchronise on `pageshow`, relevant `storage` events, storage clearing and system changes.
- [index.css](src/index.css) defines the light and dark palettes, maps semantic tokens using Tailwind's `@theme inline`, and sets Manrope for body and headings. Public pages use monochrome typography, restrained borders and occasional serif emphasis. Use the existing background, foreground, card, muted, border, focus and destructive tokens.
- [UI components](src/components/ui/) include local Base UI button and dialog wrappers, native labels and textareas. [button-variants.js](src/components/ui/button-variants.js) supplies styles for both buttons and router links. [Shared components](src/components/shared/) provide the brand, theme controls, sticky navbar with GradualBlur and public footer.
- Public content uses a `max-w-7xl` frame. The form uses `max-w-2xl`. The conversation and composer align at `max-w-3xl`. Components combine viewport and container queries. Landing animations also use CSS modules and respect reduced motion.

## 4. Development Progress

### Working frontend

- **Landing.** [HeroSection](src/components/landing/HeroSection.jsx) links to the form. [DashboardPreview](src/components/landing/DashboardPreview.jsx) switches between a sidebar and a Base UI select with the available width. [HowItWorks](src/components/landing/HowItWorks.jsx) uses visibility, layout and animation events for its three steps. Stacked cards follow scroll position. [FinalCTA](src/components/landing/FinalCTA.jsx) preloads the question into the form. The preview and walkthrough are independent of user decisions.
- **Form.** The controlled inputs, error messages, optional field disclosure and first-invalid-field focus are implemented. `useRotatingPhrases` manages the idle landing prompt. `usePlaceholderRotation` manages the empty decision field. Both respond to reduced motion.
- **Results.** The header, independently scrolling conversation and composer occupy three rows of a viewport-sized grid. The decision receives focus without scrolling. There is a skip control, an expandable context bubble and a follow-up log. `visualViewport` adjusts for keyboard resize and pan at normal zoom.
- **Scrolling.** [useConversationScroll](src/hooks/useConversationScroll.js) treats less than 72 px remaining as near the end. Sending follows the user's new message. A reply follows only when the reader was near the end. The centred **Jump to latest** control focuses the conversation and respects reduced motion. Resize observers track the viewport and content. Below 20 rem of workspace height the jump control hides and guests see the login prompt alone.

### Partial or simulated

| Area | What works | What is missing |
| --- | --- | --- |
| Analysis | Real user input, structured display and lifecycle | All decisions display the same college-related fixture. There is no analysis request, validation of service output, retry or initial generation error state. |
| Accounts | Context-specific prompts and keyboard-accessible dialogs | Navbar account links match the catch-all page. Modal buttons set an unavailable notice. No registration, login, logout or session service exists. |
| Follow-ups | [FollowUpForm](src/components/analyse/FollowUpForm.jsx) is read-only for guests. Save and attempted follow-ups prompt for an account. The signed-in branch trims text and rejects blank and in-flight submissions. Enter sends, Shift+Enter inserts a newline and the key handler ignores IME composition. | Authentication is hardcoded false. In simulation the workspace appends a fixed reply after 1.5 seconds. Messages start empty and have no persistence or service integration. |
| Saving and history | Header Save action, dashboard route and sample preview | No save operation, list query or ownership check. `Dashboard` renders an inert **New Decision** button and a placeholder `DecisionCard`. The landing preview is separate. |

## 5. Engineering Decisions

### Changes worth preserving

| Git evidence | Change |
| --- | --- |
| `720b185` · 27 Dec 2026 | React and Tailwind foundation |
| `42203b9`, `5434108`, `d6091a1` · 28 Dec | Landing page, interactive preview, workflow and footer |
| `17660f6`, `f26f956`, `71d5e87`, `614c8ec` | Hero, mobile preview, responsive playback and preview fade fixes |
| `8d164a4`, `826b3c5`, `0f6e0af` | Persistent theme switching, analysis form and SPA rewrite |
| `ab3ac63`, `df998fa`, `66107f5` | Feature folders and layouts, extracted rotation hooks, validation and landing prefill |
| `12fd492` · 30 Dec | Browser data router, guest lifecycle, results workspace and prompts, theme restoration, export separation, code splitting and guest verification notes |

The last commit groups several changes. Use `git diff 66107f5 12fd492 -- src` to examine their combined effect. Intermediate experiments have no separate commit in this history.

### Rationale and trade-offs

The following observations follow from code, comments and regression checks. Alternatives describe implications for future work.

- **Router and history.** The data router supplies loader data, navigation blockers and revalidation. Replacing the form during submission would make browser Back skip it. Replacing a discarded result with a second form entry on Forward can make the next Back appear ineffective. The current key check keeps the original form entry usable.
- **Guest lifetime.** Separating the persistent allowance from the volatile result prevents a URL or stale history payload from reconstructing a result. The cost is loss on reload. Durable access would need a defined account, ownership and retention model.
- **Theme consistency.** A cached page can resume its previous React state and root class. Reading the latest preference on restore prevents stale colours. Startup and runtime resolution live in different files, so changes must cover both.
- **Loading and exports.** Landing, form and results load separately. [AssistantMessage](src/components/analyse/AssistantMessage.jsx) loads Markdown on the first assistant response. `startTransition` keeps the conversation visible during that load. Smaller initial downloads introduce additional requests. Separating the theme context and button variants keeps component exports compatible with Fast Refresh without changing the lint rule.

## 6. Testing and Verification

### Evidence at `12fd492`

No test script, tracked automated suite, browser harness or CI workflow was found. The [manual guest checklist](docs/guest-analysis.md) is in Git. The Playwright checks below ran from temporary scripts outside the repository in isolated Chromium 159 profiles. A fresh checkout provides the manual steps only.

| Evidence | Scope | Outcome |
| --- | --- | --- |
| Rerun for this handover | `npm ls --depth=0`, `npm run lint`, `npm run build` | Direct packages matched the lockfile. Standard lint and production build passed without warnings. |
| Rerun on development and production preview | 18 guest scenarios per build | All passed. Included validation and optional context, shared allowance, guest restrictions, both Back controls, cancel, discard, repeated Forward, new drafts, copied links, refresh, tab close and cached restoration. |
| Rerun on both builds | Theme and history checks | Passed for light, dark, system, live system changes, cross-tab updates, invalid or cleared preferences, refresh, Back and Forward including restored frames. |
| Rerun on production preview | Landing, form, results and routing | Desktop and narrow preview controls, styled links, route downloads, dashboard and catch-all checks passed. Account links and fixture mismatch were separately confirmed as limitations. |
| Simulated during this handover | Signed-in branch in development | Exercised empty, whitespace, trimmed, forced and in-flight submissions. Delaying the first Markdown download retained the conversation, loading indicator and draft. No real account was involved. |
| Simulated during this handover | Denied localStorage in production preview | **Failure reproduced.** Making the storage getter throw `SecurityError` prevented the form from rendering. |
| Previously documented in the guest guide | 320–1920 CSS px, long input, 200% zoom, dialog focus, keyboard navigation, motion preferences, axe and simulated mobile viewport changes | Prior checks reported no axe violations on the results view or the two dialogs in light and dark. The full matrix was not rerun for this handover. |
| Unverified here | Firefox, Safari, physical keyboards on mobile, screen-reader speech, deployed hosting and real service integrations | No compatibility or production-readiness claim for these environments. |

### Bundle baseline

Vite reported **360.82 kB** for the largest JavaScript file (**118.02 kB gzip**). The separate assistant renderer was 163.47 kB. Across all eight JS files the minified total was about 715.8 kB. The browser checks summed the uncompressed files actually requested. A fresh landing visit used about 515.7 kB of JS, a direct form visit used 438.2 kB, and Landing through the guest result and dialog used 552.3 kB cumulatively. Guest flows skipped the assistant renderer.

An earlier development session measured a 710.57 kB single JS bundle before the split. That figure came from an intermediate build with no separate Git revision. The improvement is in the largest file and what each visit needs. Aggregate JS increased slightly. No chunk warning threshold or lint rule was relaxed.

### Retesting priorities

Use a fresh test profile for first use. In an isolated profile, after leaving the result, `localStorage.removeItem("blindspot-guest-analysis-used")` followed by a form reload resets only the simulated allowance. Run checks on the same origin when testing persistence. Development and preview ports have separate storage.

1. Try blank, short, boundary-length and valid decisions. Include whitespace, hidden optional fields and landing prefill. Verify that only the first valid form submission consumes the allowance.
2. Test both Back controls with cancellation and discard. Verify the original form entry, type a new draft, try Forward repeatedly, then go Back once to Landing. Test the home link independently.
3. Try a copied result URL, a second tab, native reload or close cancellation, confirmed unload and cached restoration. A stale entry should never display a sample user's input.
4. Toggle dark → light, go Back and Forward, reload and change system appearance. Check both the first visible frame and selected control. Repeat across tabs.
5. At narrow and wide widths verify keyboard focus, dialogs, optional context, the jump control and reading position. Test delayed replies under an explicit signed-in simulation or a real session when available.

## 7. Known Limitations

| Issue | Consequence and scope |
| --- | --- |
| Fixed analysis | A fence question displayed college advice during verification. The result screen does not label its content as a fixture. Do not represent this as personalised output. |
| Incomplete authentication | `AnalyseLayout` and `AnalysisWorkspace` each hardcode `isAuthenticated = false`. `DashboardLayout` returns nothing and has no outlet. Flipping a flag alone can hide the form. `DecisionForm` always uses the guest start function. |
| Inconsistent account entry | `/login` and `/register` show **Page not found**. Modal actions show unavailable notices. Save has no authenticated implementation. |
| Storage availability | Theme startup and guest usage access localStorage without exception handling. A product decision is needed on guest access when usage cannot be recorded. |
| Client-only enforcement | Clearing site data, using another profile or origin, or racing simultaneous submissions can bypass the simulated allowance. The UUID, route state and client flags provide no server authorisation. There is no server validation or durable ownership check. |
| Data lifetime | The submitted payload stays in memory. The earlier landing prefill can remain in browser history on the form entry. After editing a prefill and discarding, the original prefill reappeared in testing. An ordinary form draft has no durable store. |
| Navigation and browser support | Browsers may suppress unload prompts. History recovery assumes the marked entry follows its originating form. The app uses browser APIs including `crypto.randomUUID`, `matchMedia` and `ResizeObserver`. Test target devices before a release. |
| Delivery and maintenance | Route and Markdown downloads add first-use latency. Google Fonts is an external dependency. There is no custom chunk-load recovery UI. The test scripts and their dependencies are absent from the checkout. |

## 8. Development Roadmap

**Proposed sequence.** The repository contains no approved roadmap or named service provider. This order prioritises the core promise of reviewing the user's own decision. If the product requires an account before any external processing, move the session work ahead of analysis integration.

| Order | Proposed work | Dependencies and exit condition |
| --- | --- | --- |
| 1 | Establish a reproducible baseline | Check in focused regression tests for the existing form, history, theme and guest behaviour. Label sample results while they remain. Decide the storage-denied fallback and cover it. |
| 2 | **Next feature — analysis based on the submitted decision** | Agree on the service boundary, allowed data handling, response shape and guest usage rules. Replace the fixed result in the live flow. See acceptance criteria below. |
| 3 | Account entry and shared session state | Choose identity and session handling. Implement the existing account destinations and modal actions, a working authenticated layout and sign-out. Define how sign-in affects an open guest result before replacing the blockers. |
| 4 | Save and revisit decisions | Requires sessions, durable storage, ownership checks and a retention policy. Replace the inert dashboard and connect Save, list and reopen flows. Keep guest and saved-result access rules distinct. |
| 5 | Service-backed follow-ups | Requires an analysis identifier, an authorised conversation and a reply contract. Replace the timer, handle failures and preserve draft, loading and scroll behaviour. |
| 6 | Release verification | Exercise real service failures and access boundaries, direct-link rewrites, browser compatibility, assistive technology, mobile keyboards and route download sizes. |

### Proposed acceptance criteria for the next feature

- A valid decision and its supplied context produce a review specific to the input. Two unrelated test cases produce relevant results for their respective decisions. No fixture response appears on failure.
- The integration accepts the five existing input fields and validates all five output sections before rendering. Empty optional context stays omitted from the conversation.
- The UI communicates pending, failed and retryable states. Repeated submission while pending does not duplicate work. Tests cover cancellation, malformed output and a delayed response after leaving the page.
- The team documents when an attempt consumes the allowance, including failures and retries. Any rule intended as enforceable is checked by a trusted service. No service credentials ship in the browser bundle.
- Guest discard, direct links, Back and Forward, theme persistence and reading position retain their documented behaviour, or approved changes are explicitly recorded and tested. Lint and build remain clean.

### Decisions still open

- What service produces the review, what data may leave the browser, and what may be retained or logged?
- How should the allowance apply across devices, failed requests, storage restrictions and sign-in?
- Should sign-in preserve, save or discard the current guest result? What identifies an owned decision versus an individual analysis?
- Which environments are deployed, and which browsers, devices and accessibility checks define release support?

## 9. Technical Handover

### Start a session

1. Read this file, [the guest guide](docs/guest-analysis.md) and the code for the affected route. Run `git status --short --branch` and `git log -5 --oneline`. Compare the current tree to the baseline above and preserve existing work.
2. For a fresh checkout, use `npm ci` with the committed lockfile. Run `npm run dev` and open the URL printed by Vite. No application secrets or backend startup are required for the current preview.
3. Run `npm run lint` and `npm run build`. Use `npm run preview` to serve the latest generated `dist/`. Rebuild after changes before retesting preview. Choose the applicable checks from section 6 and record the environment and outcome.

### Where to start editing

| Change | Read together |
| --- | --- |
| Inputs or validation | [FinalCTA](src/components/landing/FinalCTA.jsx), [DecisionForm](src/components/analyse/DecisionForm.jsx), [AdditionalContext](src/components/analyse/AdditionalContext.jsx), [DecisionMessage](src/components/analyse/DecisionMessage.jsx) |
| Analysis or history | [Router](src/App.jsx), [guest record](src/lib/guestAnalysis.js), [form guard](src/pages/Analyse.jsx), [result lifecycle](src/pages/AnalysisResult.jsx), [result header](src/components/analyse/AnalysisHeader.jsx) |
| Account integration | [PublicNavbar](src/components/shared/PublicNavbar.jsx), [account prompt](src/components/auth/AuthRequiredModal.jsx), [AnalyseLayout](src/layouts/AnalyseLayout.jsx), [DashboardLayout](src/layouts/DashboardLayout.jsx), [decision submission](src/components/analyse/DecisionForm.jsx), [results and follow-ups](src/pages/AnalysisResult.jsx) |
| Replies and layout | [Composer](src/components/analyse/FollowUpForm.jsx), [assistant renderer](src/components/analyse/AssistantMessage.jsx), [scroll hook](src/hooks/useConversationScroll.js), [workspace](src/pages/AnalysisResult.jsx) |
| Theme and styling | [Initial script](index.html), [provider](src/context/ThemeProvider.jsx), [switcher](src/components/shared/ThemeSwitcher.jsx), [global CSS](src/index.css), [UI primitives](src/components/ui/) |

### Keep the handover current

**Documentation can affect the build.** Tailwind picked up utility names in a draft of this file and generated extra CSS. Compare the production assets before and after documentation-only changes if an unexpected CSS difference appears.

At each feature boundary, update the baseline and current behaviour, identify uncommitted work separately, and move completed proposals into progress. Append meaningful milestones with commit IDs, reasons supported by evidence and any superseded decisions. Preserve past regressions and the checks that caught them. Record what actually ran, what was simulated and what remains untested. Keep detailed guest scenarios in the guest guide and link to new feature-specific guides as they appear.
