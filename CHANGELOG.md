# Decision log — Character Catalog (Task 2)

## 2026-12-15 — Reviewing the router mode

- **Did:** Reviewed the current router structure; no implementation code changed.
- **Options considered:** React Router data mode (`createBrowserRouter`) or declarative mode (`BrowserRouter` + `Routes`), comparing app size, loading/error handling, and testability; reading: `docs/router.md` → Getting Started and data routers.
- **Decision & justification:** Data mode — “the ability to use a loader is important to me”.
- **Concepts explained:** `createBrowserRouter` defines the route table; the root `Outlet` renders its matched child route.
- **TODO:** Keep the list visible while rendering details in a nested outlet; add About and 404 routes.

## 2026-12-15 — Choosing the router library

- **Did:** Selected TanStack Router; no implementation code changed.
- **Options considered:** React Router or TanStack Router, comparing nested route/params/search APIs, data loading, learning cost, and fit with later state/query choices; reading: `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** TanStack Router — “TanStack Router is more complex, but caching tipped the scales”.
- **Concepts explained:** The earlier React Router data-mode choice was conditional on using React Router, so it no longer applies.
- **TODO:** The current router implementation still uses React Router and must be reconciled with this selection before continuing; decide the URL schema for pagination and details.

## 2026-12-16 — Choosing the URL schema

- **Did:** Chose path parameters for the page and character id, with search in the query string; no implementation code changed.
- **Options considered:** Page/search in query with character id in the path, or page and character id in path parameters with search in the query; compared direct links, back/forward behavior, and URL clarity; reading: `docs/router.md` → URL values / Hooks and the TanStack Router docs linked from `docs/TASK.md`.
- **Decision & justification:** “Path parameters link a page more clearly to its path, while search is a dynamic parameter, so it belongs in the query”.
- **Concepts explained:** Path parameters identify route segments; query parameters represent additional URL state such as search.
- **TODO:** Choose code-based or file-based TanStack route configuration, then migrate the current React Router imports, routes, loaders, and provider.

## 2026-12-16 — Choosing TanStack route organization

- **Did:** Chose TanStack file-based routing; no implementation code changed.
- **Options considered:** Code-based route tree in a central configuration or file-based routing with generated route tree; compared centralized explicit configuration with convention-based files and route-tree generation; reading: official TanStack Router docs → Routing → Code-Based Routing / File-Based Routing.
- **Decision & justification:** “File-based routing is recommended in the documentation, and it is convenient that the configuration is assembled automatically”.
- **Concepts explained:** File-based routing derives the route tree from route files and uses generated route-tree metadata for typed routing.
- **TODO:** Migrate the current React Router imports, loaders, routes, and provider to TanStack file-based routing; then verify the URL state and nested master-detail behavior.

## 2026-12-16 — Choosing theme variants

- **Did:** Chose light and dark themes with a header toggle; no implementation code changed.
- **Options considered:** A dark cosmic palette or a light science-fiction palette, considering readability and contrast; reading: `docs/TASK.md` and the MDN color contrast guide.
- **Decision & justification:** Both variants — “dark and light modes”.
- **Concepts explained:** Neither palette nor toggle behavior has been implemented yet.
- **TODO:** Decide initial theme and persistence, then work on the theme in small steps.

## 2026-12-16 — Choosing theme persistence

- **Did:** Chose the initial theme and persistence behavior; no implementation code changed.
- **Options considered:** Browser/system preference, light, or dark initially; remember the choice or reset after reload. Reading: MDN `prefers-color-scheme` and `localStorage`.
- **Decision & justification:** Start with the browser theme and save switches to `localStorage` using a `useLocalStorage` hook — “convenience”.
- **Concepts explained:** `prefers-color-scheme` exposes a browser color-scheme preference; `localStorage` persists a saved value across reloads.
- **TODO:** Plan and implement the theme and toggle in small steps, including behavior when storage is unavailable or contains an invalid value.

## 2026-12-16 — Planning theme initialization

- **Did:** Sketched theme initialization; no implementation code changed.
- **Options considered:** Read a saved preference or initialize from the browser color scheme, with a fallback if neither is available.
- **Decision & justification:** Use saved `localStorage` value when present; otherwise read `matchMedia('(prefers-color-scheme: dark)')`, save the resulting theme, and fall back to light if both approaches fail.
- **Concepts explained:** A persisted selection takes precedence over the initial browser preference.
- **TODO:** Define handling for invalid stored values and surface storage errors; implement the hook and verify reload behavior.

## 2026-12-16 — Adding the theme toggle

- **Did:** Connected the student's storage hook to a checkbox in the header; the AI implemented this small requested step.
- **Options considered:** Light and dark themes with a header toggle; browser preference as the initial value and `localStorage` persistence.
- **Decision & justification:** Both themes, with browser preference and saved selection — “convenience”.
- **Concepts explained:** The checkbox is controlled by React state; its change handler toggles the stored theme.
- **TODO:** Apply light and dark color palettes to the app and check reload behavior.

## 2026-12-16 — Styling the theme switch

- **Did:** Styled the existing checkbox as a switch and exposed its switch role.
- **Options considered:** A checkbox or switch-style control for the theme toggle.
- **Decision & justification:** Switch — the student requested a switch instead of a checkbox.
- **Concepts explained:** The switch keeps a native checkbox underneath for keyboard interaction.
- **TODO:** Apply light and dark color palettes to the app.

## 2026-12-16 — Choosing how to apply theme colors

- **Did:** Chose CSS variable sets selected by a `data-theme` attribute on the root element; no implementation code changed.
- **Options considered:** Passing shared state through the common layout or using React Context, considering how many components need the theme and the complexity of passing it; reading: React documentation on sharing state and context.
- **Decision & justification:** “I would add data-theme={theme} to the root element” and use theme-dependent CSS variables — “it is simpler because no additional code or context is needed”.
- **Concepts explained:** CSS selectors can select a variable set according to the theme attribute.
- **TODO:** Connect the header toggle to the root element's theme and define both color palettes.

## 2026-12-16 — Planning shared theme state

- **Did:** Chose shared theme state, added theme CSS variables and context, and adapted the student's provider draft.
- **Options considered:** Props through the common layout or React Context, with CSS variables selected by `data-theme`.
- **Decision & justification:** React Context — the student described one theme state in `ThemeProvider`, available to `Header` through `useTheme`, without separate header state.
- **Concepts explained:** React hooks must be called during rendering; a toggle invokes the setter returned by the hook rather than calling the hook itself.
- **TODO:** Refine component-specific theme styling.

## 2026-12-16 — Connecting the theme

- **Did:** Connected the root and header to one theme provider, applied `data-theme`, and used the theme colors on the application container.
- **Options considered:** Shared context with `data-theme` and CSS variables, as planned by the student.
- **Decision & justification:** One shared theme state in `ThemeProvider`, available through `useTheme`.
- **Concepts explained:** `useTheme` reports a missing provider; CSS variables cascade from the themed container to its children.
- **TODO:** Refine component-specific styling and verify the visual result.

## 2026-12-16 — Choosing catalog presentation

- **Did:** Chose a card grid and styled the catalog; initially proposed an overlay for character details.
- **Options considered:** A grid or vertical list for the catalog, and stacked or overlay details on narrow screens, considering readability, visible item count, and mobile usability; reading: MDN CSS Grid and responsive design.
- **Decision & justification:** Grid and overlay — “the details panel always slides over the catalog, regardless of screen size”.
- **Concepts explained:** CSS Grid can arrange cards responsively.
- **TODO:** Reconcile the overlay with the task's requirement to show details beside the list, then style the catalog in small steps.

## 2026-12-16 — Choosing details layout

- **Did:** Chose details beside the catalog on wide screens and over it on narrow screens.
- **Options considered:** A side panel on wide screens with a mobile overlay, or an overlay on all screens; compared against the task's requirement to show details beside the list.
- **Decision & justification:** Side panel on wide screens — “for the assignment, I had to set aside my own preferences in favor of its requirements”.
- **Concepts explained:** An always-overlaid panel could be assessed as conflicting with the requirement to show details beside the list.
- **TODO:** Style the catalog grid, then the responsive details layout.

## 2026-12-16 — Choosing the scroll area

- **Did:** Made the catalog scroll independently and bounded the details panel, with its own overflow handling.
- **Options considered:** Scroll the whole page or only the catalog, considering whether the details panel stays in place and retains a bounded size.
- **Decision & justification:** Catalog scrolling — “the details will always stay in one place instead of growing uncontrollably with the catalog”.
- **Concepts explained:** A scrollable area needs a constrained height; the details panel also needs overflow handling for long content.
- **TODO:** Verify the layout visually and add the details close control in a later step.

**2026-12-16 — Note:** Student requested several styling and detail changes at once; declined doing them all in one step and continued coaching.

## 2026-12-16 — Choosing scrollbar styling

- **Did:** Applied thin, theme-colored scrollbars to the catalog and details.
- **Options considered:** Standard `scrollbar-width` and `scrollbar-color`, with or without additional WebKit rules; compared browser support, accessibility, and CSS complexity. Reading: MDN CSS scrollbars styling.
- **Decision & justification:** Standard properties — “a simple solution is enough for me”.
- **Concepts explained:** Scrollbar styling depends on browser and operating-system support.
- **TODO:** Verify appearance in the target browsers; revisit the other requested changes separately.

## 2026-12-16 — Choosing details animation

- **Did:** Added CSS keyframes for the details panel's entrance.
- **Options considered:** Keyframes on appearance or a state-controlled transition, comparing complexity, behavior when switching characters, and a future closing animation; reading: MDN CSS animations and transitions.
- **Decision & justification:** Keyframes — “simplicity”.
- **Concepts explained:** Route removal unmounts the panel, so a closing animation needs separate handling; the existing reduced-motion rule shortens animations.
- **TODO:** Verify the animation visually; consider closing behavior when the close control is implemented.

## 2026-12-16 — Choosing how to close details

- **Did:** Added a close button that navigates explicitly to the catalog home route.
- **Options considered:** Navigate to `/` or return to the previous browser history entry, considering direct links and back/forward navigation; reading: TanStack Router navigation guide.
- **Decision & justification:** Catalog home — “the previous browser route could be another card”.
- **Concepts explained:** History back and navigation to a specific route can lead to different destinations.
- **TODO:** Preserve the selected catalog page and search when those URL states are implemented.

## 2026-12-16 — Choosing details exit behavior

- **Did:** Added a close arrow outside the panel and delayed catalog navigation until its exit animation completes.
- **Options considered:** Navigate after the animation or immediately while retaining the panel; compared complexity, URL consistency, and reduced-motion behavior. Reading: MDN `animationend` and React conditional rendering.
- **Decision & justification:** Navigate after the animation — “it is better to change the route after the animation so the page state matches the route”.
- **Concepts explained:** A route's component must remain mounted until its exit animation completes.
- **TODO:** Verify the animation visually, including reduced-motion behavior.

## 2026-12-16 — Choosing heading typography

- **Did:** Added the locally hosted Creepster font and license, styled headings with theme-aware colors, and increased letter spacing at the student's request.
- **Options considered:** Creepster, Bangers, or another display font; the application title, all headings, or all text; local hosting or Google Fonts, considering readability, contrast, offline use, and external requests. Reading: Google Fonts.
- **Decision & justification:** Creepster on headings, hosted locally — “let's start with this and change it if necessary”.
- **Concepts explained:** Locally hosted fonts avoid a visitor request to an external font service.
- **TODO:** Verify heading readability visually, including fallback for characters not covered by the font.

## 2026-12-16 — Choosing character information

- **Did:** Added status, species, optional type, last location, and first episode to catalog cards; details remain to be expanded.
- **Options considered:** Status, gender, type, origin, location, episode information, and ID, considering card density and detail completeness; reading: `src/shared/api/models.ts` and the Rick and Morty API character schema.
- **Decision & justification:** Cards show status, type when present, location, species, and first-seen episode; details include available fields except ID — “to avoid overloading the catalog card while showing as much information as possible in the details”.
- **Concepts explained:** The character DTO contains episode URLs, not episode names.
- **TODO:** Expand the details panel and reconcile partial GraphQL errors with the chosen episode-failure behavior.

## 2026-12-16 — Choosing GraphQL for character data

- **Did:** Chose the Rick and Morty GraphQL API for characters, locations, and episodes; no implementation code changed.
- **Options considered:** Individual or batched REST episode requests, or the student's GraphQL proposal, considering request count, loading, failures, and displayed episode information; reading: Rick and Morty API documentation.
- **Decision & justification:** GraphQL with episode details; hide an unavailable episode field — “to present the information as accurately as possible to the user”.
- **Concepts explained:** GraphQL can request related fields within a character query; GraphQL responses can include both data and errors.
- **TODO:** Decide the GraphQL transport and error reporting, then plan migration and presentation in small steps.

**2026-12-16 — Note:** Student requested a GraphQL migration and expanded character presentation together; deferred a one-step implementation and continued coaching.

## 2026-12-16 — Choosing GraphQL transport

- **Did:** Chose the built-in `fetch` API for GraphQL; no implementation code changed.
- **Options considered:** Native `fetch`, a lightweight GraphQL client, or Apollo Client, comparing dependencies, types, error handling, caching, and integration with TanStack Router; reading: GraphQL over HTTP and Apollo Client documentation.
- **Decision & justification:** `fetch` — “let's not overcomplicate it; we'll keep the regular fetch”.
- **Concepts explained:** A GraphQL response can contain `errors` even when its HTTP status is 200.
- **TODO:** Design and verify the catalog query, then migrate the API and presentation incrementally; log episode-loading errors instead of failing silently.

## 2026-12-16 — Choosing card status order

- **Did:** Kept species before status on catalog cards and aligned the card test with that order.
- **Options considered:** Status before species or species before status.
- **Decision & justification:** Species first, as selected by the student; no separate justification was requested.
- **Concepts explained:** Card text includes the status as well as a visual indicator, so color is not the only signal.
- **TODO:** Review visual contrast and handle partial GraphQL errors separately.

## 2026-12-16 — Choosing details depth

- **Did:** Added all non-ID location fields and residents, character type and creation time, and episode names with codes to the details panel.
- **Options considered:** Location names only, a summary, or full nested data; episode names, a summary, or all episode fields, considering panel readability and detail completeness.
- **Decision & justification:** Full locations and episode names/codes — “I didn't want to overload the episodes; it is better to have more details about the location”.
- **Concepts explained:** Locations contain nested residents, while episodes have additional fields that can be omitted from the display.
- **TODO:** Verify the details panel visually and revisit partial GraphQL error handling.

**2026-12-16 — Note:** Student requested removing residents, collapsible episodes, and a loading state together; continued one step at a time.

## 2026-12-16 — Choosing episode disclosure

- **Did:** Made episodes collapsible and initially closed; tested opening and closing.
- **Options considered:** Native `details`/`summary` or a button with React state, comparing keyboard operation, initial state, and code size; reading: MDN `details`.
- **Decision & justification:** Native `details`/`summary`, initially collapsed — “uncomplicated logic”.
- **Concepts explained:** `details` and `summary` provide a native disclosure control.
- **TODO:** Remove residents and plan the loading state separately.

## 2026-12-16 — Removing location residents

- **Did:** Removed residents from the panel, GraphQL query, and response types; updated tests.
- **Options considered:** Hide residents only in the panel or also remove them from the GraphQL query, considering network data and other uses; reading: `src/shared/api/charactersApi.ts`.
- **Decision & justification:** Remove from the panel and query — “to speed up loading”.
- **Concepts explained:** Fields excluded from a GraphQL query are not returned in its response.
- **TODO:** Plan and implement the loading state separately.

## 2026-12-16 — Choosing details loading

- **Did:** Moved detail fetching into the panel, added a loading indicator and visible error, and aborts obsolete requests.
- **Options considered:** Route `loader` with `pendingComponent` or fetching and managing loading state in the component, comparing state ownership, animation, closing, and errors; reading: TanStack Router Data Loading.
- **Decision & justification:** Initially chose `loader` with `pendingComponent`; then chose component-managed fetching — “it is simpler to implement and prevents repeated animations”.
- **Concepts explained:** A pending component can be displayed while a route loader runs, but changing from pending to loaded content can remount the panel.
- **TODO:** Verify visually; on a direct link, the parent catalog loader still runs before the panel can appear.

## 2026-12-16 — Organizing extracted components

- **Did:** Completed the started details extraction into content, location, and episode components with separate CSS modules.
- **Options considered:** Individual CSS modules or one shared content module, comparing duplication and component independence; reading: CSS Modules documentation.
- **Decision & justification:** Extract suitable components throughout the app, with a separate CSS module for each — “to make components and files smaller and easier to maintain”.
- **Concepts explained:** CSS Modules scope class names to their module.
- **TODO:** Decide whether further extraction is worthwhile elsewhere in the app.

## 2026-12-16 — Separating catalog card information

- **Did:** Extracted card information and its styles into `CharacterInfo`, keeping the card link and presentation unchanged.
- **Options considered:** Extract the theme switch, separate card information, or stop; compared code size and coupling with additional files.
- **Decision & justification:** Separate the character card details — “the details can be a separate section so they can be changed independently”.
- **Concepts explained:** Separating a component can isolate changes to its presentation.
- **TODO:** Verify the card visually.

## 2026-12-16 — Positioning the theme switch

- **Did:** Positioned the switch on the right while keeping the heading centered.
- **Options considered:** A centered heading with the switch on the right, or a left-aligned heading with the switch on the right, considering wide and narrow screens; reading: MDN Flexbox.
- **Decision & justification:** Centered heading and switch on the right — “it seems like this will look better”.
- **Concepts explained:** The heading and switch can be positioned independently within the header.
- **TODO:** Verify the layout visually on wide and narrow screens.

**2026-12-16 — Note:** Student requested URL-synced pagination, search, and a reusable loader together; started by revisiting the URL design.

## 2026-12-16 — Revising the catalog URL schema

- **Did:** Changed the planned URL schema; no implementation code changed.
- **Options considered:** Page and character ID in path parameters with search in query, or page and search in query with the character ID in the path; compared link clarity, bookmarks, and back/forward navigation. Reading: TanStack Router Search Params.
- **Decision & justification:** Page and `query` in query parameters, character ID in the path — “to separate parameters related to the catalog from those related to character details”.
- **Concepts explained:** Search parameters can hold catalog state independently of the character path.
- **TODO:** Define invalid URL handling, then implement pagination, search, and reusable loading in small steps.

## 2026-12-16 — Handling invalid pagination

- **Did:** Added errors for malformed page values and pages outside the search results.
- **Options considered:** Replace invalid page values with `page=1` or show an error, comparing link behavior and visibility of the problem. Reading: TanStack Router Search Params.
- **Decision & justification:** Show an error — “more predictable behavior if the page does not exist”.
- **Concepts explained:** The task requires the current page in the URL, including `page=1` by default.
- **TODO:** Verify invalid-page messages visually and in E2E.

## 2026-12-16 — Choosing catalog data loading

- **Did:** Connected validated URL page and query values to the catalog loader through `loaderDeps`.
- **Options considered:** Route loader with `loaderDeps` or component-managed fetching when URL parameters change, considering loading, errors, stale responses, and the details panel. Reading: TanStack Router Data Loading.
- **Decision & justification:** Route loader with `loaderDeps` — “I want to see how loaderDeps works”.
- **Concepts explained:** `loaderDeps` identifies search values on which a route loader depends.
- **TODO:** Add search and pagination controls.

## 2026-12-16 — Choosing search timing

- **Did:** Added search with a 300 ms debounce and page reset.
- **Options considered:** Apply on each keystroke, after a pause, or on form submission, comparing request volume, responsiveness, and browser history. Reading: TanStack Router Navigation and MDN forms.
- **Decision & justification:** Apply after a pause — “to avoid too many requests and make the interface pleasant without requiring a submit”.
- **Concepts explained:** Applying a changed search must reset the page to `1`.
- **TODO:** Verify search as part of the student-written E2E journey.

## 2026-12-16 — Choosing search delay and history

- **Did:** Applied the selected debounce and replaced the current history entry when search changes.
- **Options considered:** A short debounce interval and either pushing or replacing applied searches in browser history, comparing back-button precision and history size.
- **Decision & justification:** Wait 300 ms and replace the current history entry — “history is not needed” and “I don't want to overcomplicate it”.
- **Concepts explained:** Replacing an entry does not add another search step to browser history.
- **TODO:** Verify search timing and navigation visually.

## 2026-12-16 — Handling empty search results

- **Did:** Added a no-results message for an empty first page.
- **Options considered:** Show a no-results message or an error, comparing how each describes the outcome of a valid search.
- **Decision & justification:** Show “Nothing found” — “user-friendly”.
- **Concepts explained:** A successful search with no matches is distinct from an invalid page.
- **TODO:** Verify the empty state through the search control.

## 2026-12-16 — Choosing where to filter characters

- **Did:** Added page and name parameters to the API request, with nullable pagination totals for empty results.
- **Options considered:** Filter in the API or download all characters and filter locally, comparing transfer size, requests, and server pagination. Reading: Rick and Morty API GraphQL documentation.
- **Decision & justification:** Filter in the API — “loading everything initially could take a very long time and is unnecessary”.
- **Concepts explained:** The GraphQL character query supports a name filter.
- **TODO:** Verify API-backed filtering in E2E.

## 2026-12-16 — Keeping catalog and details independent

- **Did:** Chose how catalog navigation interacts with details; no implementation code changed.
- **Options considered:** Keep details open or close them when page/search changes, and preserve or reset catalog parameters on opening/closing details, comparing continuity and URL consistency.
- **Decision & justification:** Keep details open and preserve page/search — “I want the catalog and details sections to remain independent of each other”.
- **Concepts explained:** Catalog search parameters and the selected character path can coexist in one URL.
- **TODO:** Preserve catalog parameters across detail navigation and retain the details panel during catalog updates.

## 2026-12-16 — Choosing catalog loading boundaries

- **Did:** Deferred catalog data and added a catalog-local loading indicator and error boundary while keeping details visible.
- **Options considered:** Await data in the parent route loader or return a deferred promise and use `Await` inside the catalog, comparing detail-panel continuity, URL timing, and error handling. Reading: TanStack Router Deferred Data Loading.
- **Decision & justification:** Deferred promise with `Await` inside the catalog — “this makes the loading state easier to handle”.
- **Concepts explained:** `Await` can suspend part of a page rather than the entire route.
- **TODO:** Verify loading visually during page and search changes.

## 2026-12-16 — Adding the default page to the URL

- **Did:** Added a redirect for missing `page` and preserved catalog parameters when opening or closing details.
- **Options considered:** Redirect before rendering or replace the URL after the first render, comparing transient URL state, history, and preservation of details. Reading: TanStack Router Navigation.
- **Decision & justification:** Redirect before rendering — “it is simpler to change the route immediately and keep the logic in one place”.
- **Concepts explained:** A default in validated state alone does not necessarily put the page number in the address bar.
- **TODO:** Verify redirects and navigation in E2E.

## 2026-12-16 — Choosing pagination controls

- **Did:** Added numbered page controls and previous/next buttons synchronized with the URL.
- **Options considered:** Previous/next with the current page, page numbers, or both, comparing compactness with direct navigation.
- **Decision & justification:** Page numbers and previous/next — “this is convenient to use”.
- **Concepts explained:** Numbered controls allow direct navigation to a page.
- **TODO:** Verify pagination visually and in the student-written E2E scenario.

## 2026-12-16 — Choosing the page-number window

- **Did:** Implemented a five-page window with first/last pages and ellipses; tested range boundaries.
- **Options considered:** Show every page number or a window around the current page with first/last and ellipses, comparing direct access and narrow-screen space.
- **Decision & justification:** A five-page window with first and last pages — “to keep it symmetrical and allow skipping a page when paginating”.
- **Concepts explained:** Ellipses indicate omitted page numbers.
- **TODO:** Verify the window visually on narrow screens.

## 2026-12-16 — Choosing search test levels

- **Did:** Added focused RTL tests for search timing, URL updates, and history behavior.
- **Options considered:** Vitest/RTL with mocked API, Playwright, or both, comparing timer verification, test speed, and realistic interaction. Reading: `docs/README.md` → Vitest, RTL, and Playwright.
- **Decision & justification:** Both levels — “individual components are better tested with RTL, while Playwright can cover a complete E2E scenario”.
- **Concepts explained:** Component tests and E2E tests exercise different layers.
- **TODO:** Add focused RTL tests and plan the student-written E2E scenario.

## 2026-12-16 — Choosing a reusable loading indicator

- **Did:** Extracted the existing character loading indicator into a shared component.
- **Options considered:** A shared component with contextual text or separate indicators, comparing CSS duplication and independent styling. Reading: React — Your First Component.
- **Decision & justification:** Shared component — “to avoid duplicating code”.
- **Concepts explained:** A component can reuse the animation while accepting different loading text.
- **TODO:** Use the shared indicator for catalog loading.

## 2026-12-16 — Sharing character status and gender

- **Did:** Extracted a shared species, status, and gender display for catalog cards and details; verified with focused tests and a build.
- **Options considered:** Unicode symbols or inline SVG, considering device rendering, code size, and accessibility; distinct icons or text for other gender values. Reading: MDN SVG accessibility.
- **Decision & justification:** Unicode symbols and text for male and female; text without an icon for other values — “to make it visually clearer”.
- **Concepts explained:** A decorative icon can be hidden from screen readers when its meaning is also present in text.
- **TODO:** Check the display visually in the browser.

**2026-12-16 — Note:** Translated the student's Russian decision statements into English at their request.

## 2026-12-16 — Retrying catalog requests

- **Did:** Added an immediate catalog retry using route invalidation, preserving the URL and open details.
- **Options considered:** Allow an immediate manual retry or require a pause, considering convenience and request frequency. Reading: TanStack Router data-loading guide.
- **Decision & justification:** Allow an immediate retry — the student does not know the API limit or whether a delay would help.
- **Concepts explained:** `Failed to fetch` alone does not establish that the API rate limit was exceeded.
- **TODO:** Check retry behavior visually against the API.

## 2026-12-16 — Unifying button hover styles

- **Did:** Applied a shared hover style to enabled buttons and removed the separate close-button hover.
- **Options considered:** Fix the global rule or add hover rules in individual components, considering effects on other buttons and their states. Reading: MDN CSS specificity.
- **Decision & justification:** Fix the global rule for all affected buttons — “I want a common behavior for all buttons”.
- **Concepts explained:** When selectors have equal specificity, the later matching rule wins.
- **TODO:** Verify hover visually in both themes.

## 2026-12-16 — Updating pagination tests

- **Did:** Updated pagination tests for the student's accessible button names and checked that the current page is disabled.
- **Options considered:** The previously chosen RTL component tests and E2E tests; the student requested fixing the existing tests.
- **Decision & justification:** Continue with the student's earlier choice of RTL for individual components.
- **Concepts explained:** Tests can locate icon buttons by their accessible names.
- **TODO:** Verify pagination visually in the browser.

## 2026-12-17 — Choosing module exports

- **Did:** Chose the public-export approach for the first module, `CharacterCatalogCard`.
- **Options considered:** Export only externally used components or both card variants; named exports or a default for a single public export. Reading: TypeScript modules and re-exports.
- **Decision & justification:** Export only the external API, default for one export and named for several — “to shorten imports and expose only external interfaces from modules”.
- **Concepts explained:** A module entry point defines which internals its consumers can import.
- **TODO:** Resolve which card component the catalog should use, then update the first module.

## 2026-12-17 — Selecting card exports

- **Did:** Exported both card variants, updated their consumers, and verified catalog navigation with tests.
- **Options considered:** Use the linked card in the catalog and export both variants, or retain the plain card and export only it.
- **Decision & justification:** Export both and use the linked card in the catalog — “catalog cards should have a link, while on the author page I want to use the same card without a link”.
- **Concepts explained:** A module's public API can expose both a reusable presentation component and its navigation wrapper.
- **TODO:** Check formatting when Oxfmt can run; its native binding was blocked by the application control policy.

## 2026-12-17 — Designing About links

- **Did:** Chose the links section's appearance and destinations.
- **Options considered:** A list of links or separate linked cards, comparing readability, keyboard accessibility, and placement alongside the author card. Reading: MDN anchor element.
- **Decision & justification:** A footer-like section with two icon links — “minimalistic and suits the overall appearance”.
- **Concepts explained:** Icon-only links need accessible names that describe their destinations; anchors use `href` for navigation and `aria-label` for an accessible name.
- **TODO:** Create `ContactLinks` with the student's labels, style it, and connect it to the About page.

## 2026-12-17 — Naming contact links

- **Did:** Sketched the `ContactLinks` wrapper and accessible link names.
- **Options considered:** Links identified by icon alone or by accessible labels. Reading: MDN anchor element.
- **Decision & justification:** `ContactLinks` with “Author's github” and “React course” as accessible names; follows the student's chosen icon-only footer design.
- **Concepts explained:** An icon-only anchor needs an accessible name independent of the icon.
- **TODO:** Add markup and styling.

## 2026-12-17 — Filling contact link data

- **Did:** Filled link destinations, accessible names, and transparent GitHub and React SVG URLs in the existing scaffold.
- **Options considered:** Linked logo images or locally stored assets; the student asked for image links and chose GitHub and React logos.
- **Decision & justification:** Remote image links — requested for the two icon links; the student's design goal is a minimal footer.
- **Concepts explained:** External images require a network connection; a link's image can supply its accessible name.
- **TODO:** Connect and style the widget separately; verify icon contrast in both themes.

## 2026-12-17 — Adapting the GitHub icon to dark mode

- **Did:** Applied a dark-theme CSS filter to the GitHub icon without changing the React icon.
- **Options considered:** Switch image URLs with the application theme or apply a CSS filter only to the GitHub icon, comparing network dependency, color control, and effects on other icons. Reading: MDN CSS filter.
- **Decision & justification:** CSS filter for the GitHub icon — “no second image is needed”.
- **Concepts explained:** A CSS filter can change an image's appearance without changing its source.
- **TODO:** Verify visually in both themes; Oxfmt remains blocked by the application control policy.

## 2026-12-17 — Extracting debounce behavior

- **Did:** Extracted a debounced callback hook, preserved URL synchronization, and restored the search field's accessible name for existing tests.
- **Options considered:** A debounced value or a debounced callback with cancellation, comparing timer ownership, history navigation, and cleanup. Reading: React custom hooks and effect cleanup.
- **Decision & justification:** A debounced callback with cancellation — “the hook will only return ways to interact, and the element will decide how to use them”.
- **Concepts explained:** Timer cleanup prevents a delayed callback from firing after unmount.
- **TODO:** Verify search visually; Oxfmt remains blocked by the application control policy.

## 2026-12-17 — Extracting the theme toggle

- **Did:** Extracted `ThemeToggle` into shared UI with its styles and retained its placement in the header.
- **Options considered:** Read `useTheme` inside the toggle or pass state and a handler through props, comparing context coupling, reuse, and testing. Reading: React context and props.
- **Decision & justification:** Use `useTheme` inside the toggle — “to avoid passing props unnecessarily”.
- **Concepts explained:** A context consumer can access state without intermediate prop forwarding.
- **TODO:** Verify the header layout visually; focused theme tests and the build pass.

**2026-12-17 — Note:** The student requested a project-wide barrel-export refactor in one step; continued with a module-by-module plan.

## 2026-12-16 — Restoring accessible pagination names

- **Did:** Restored the next button's accessible name and updated the tests to find both controls by name.
- **Options considered:** Find buttons by their accessible names or by their visible arrow symbols.
- **Decision & justification:** Accessible names — requested by the student; this follows the existing accessibility approach.
- **Concepts explained:** `aria-label` determines the accessible name used by a role-based query.
- **TODO:** Verify pagination visually in the browser.

## 2026-12-17 — Updating tests for the revised UI

- **Did:** Updated the search control query to use its `searchbox` role, started the catalog-card test at an explicit page URL, mounted the header test with the active TanStack Router, and removed the starter smoke test for the unused placeholder `App`.
- **Options considered:** Continue the existing RTL strategy for UI behavior or move these checks to E2E; considered the test scope and the placeholder component's mismatch with the active router. Reading: `docs/README.md` → Vitest, RTL, and Playwright.
- **Decision & justification:** Continue with RTL for component behavior, consistent with the previously chosen testing strategy.
- **Concepts explained:** Role-based queries reflect an input's semantic type; TanStack Router links require a router provider; an explicit page URL keeps a card test focused on the catalog rather than the default-page redirect.
- **TODO:** None; all 42 unit tests pass, and lint, targeted formatting, and build checks pass.

## 2026-12-17 — Investigating slow tests

- **Did:** Compared test runs on the mounted Windows filesystem and a temporary copy on the Linux filesystem.
- **Options considered:** Investigate the integration test's wait, isolate the card, or compare filesystems; considered what the test covers and where startup time is spent. Reading: `docs/README.md` → Vitest and RTL.
- **Decision & justification:** Compare filesystems — “I currently run in a Linux environment”.
- **Concepts explained:** Linux processes can access files on a mounted Windows filesystem; Testing Library's async query timeout is separate from Vitest startup time.
- **TODO:** Decide whether to use the Linux filesystem for development and verify repeated runs there.

## 2026-12-17 — Choosing E2E network strategy and spec structure

- **Did:** Reviewed the existing Playwright setup (`playwright.config.ts` builds and previews the app on port 4173; only a smoke spec exists). No E2E code written yet.
- **Options considered:** Mocked network (`page.route`) or the real API; inline selectors, page-object, or helpers. Criteria: determinism, speed, coverage realism, maintenance cost. Reading: `docs/README.md` → Playwright (Mock APIs, Locators, Page object models).
- **Decision & justification:** Mocked network with a page-object — “мок сделает тест более предсказуемым и независящим от api, который мы не контролируем; page-object упрощает дальнейшую поддержку и возможность расширения покрытия”.
- **Concepts explained:** Web-first assertions and auto-waiting; role-based locators; the production build as the E2E target.
- **TODO:** Student writes specs for pagination, open/close details, search, and 404; fix the outdated smoke spec heading.

## 2026-12-17 — Dropping the page-object for E2E

- **Did:** Revised the E2E structure decision; no code written yet.
- **Options considered:** Keep the page-object, inline locators, or plain helper functions. Criteria: duplication of locators across four scenarios, ease of changing a selector, and the class-component penalty concern. Clarified that the penalty applies to React class components, not to test-support classes.
- **Decision & justification:** Drop the page-object — the student is concerned about the “Class components: -50 each” penalty. Mocked network is unchanged. Use helper functions in `e2e/helpers/` instead of inline locators — “можно переиспользовать код”.
- **Concepts explained:** The class-component rule concerns React components; a page-object is not one.
- **TODO:** Student writes the helpers (network mock, open character, search) and the four specs.

## 2026-12-17 — Returning to page-objects with a three-layer structure

- **Did:** Discussed how the existing helpers (`navigation.ts`, `UrlValidation.ts`, `mockApi.ts`) map onto layers; no code written by the assistant.
- **Options considered:** Keep helper functions or use page-objects layered as components → pages → services (actions, validations), with the network mock kept separate. Criteria: maintenance when the UI changes, ease of extending coverage, layer responsibilities (components own locators, pages compose them, services hold actions and `expect`s). Reading: Playwright → Page object models.
- **Decision & justification:** Three-layer page-objects — “проще поддерживать при изменении приложения и при расширении покрытия и приложения”. The student also noted they received permission to use page objects.
- **Concepts explained:** Layer boundaries and one-way dependencies (service → page → component); the class-component penalty applies to React components, not test support classes.
- **TODO:** Student writes the components, pages and services, then migrates the existing helpers and the smoke spec.

**2026-12-17 — Note:** Student asked the assistant to transfer the remaining helpers at once; continued coaching one slice at a time.

## 2026-12-17 — Choosing the search E2E network strategy

- **Did:** Reviewed the updated E2E scenarios and ran them headlessly.
- **Options considered:** A mocked API or the real API for search; considered determinism and testing against the real service.
- **Decision & justification:** Use the real API for search — the student chose not to mock it; their reason has not yet been provided.
- **Concepts explained:** A real API makes this test dependent on network and service availability.
- **TODO:** Clarify the student's reason and strengthen the search and pagination assertions.

## 2026-12-19 — Softening the light palette

- **Did:** Chose a more muted light palette while retaining green and turquoise accents.
- **Options considered:** Adjust only background/surface, soften those alongside bright text and borders, or move to a muted palette with green-turquoise accents; compared eye comfort and preserving the existing style. Reading: `src/shared/styles/variables.css`.
- **Decision & justification:** Muted light palette with green-turquoise accents — “чтобы не так глаза выедала, но сохрани стилистику”.
- **Concepts explained:** Theme-specific CSS variables let existing components inherit palette changes consistently.
- **TODO:** None.
