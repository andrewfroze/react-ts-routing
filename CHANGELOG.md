# Decision log — Character Catalog (Task 2)

## 2026-12-15 — Reviewing the router mode

- **Did:** Reviewed the current router structure; no implementation code changed.
- **Options considered:** React Router data mode (`createBrowserRouter`) or declarative mode (`BrowserRouter` + `Routes`), comparing app size, loading/error handling, and testability; reading: `docs/router.md` → Getting Started and data routers.
- **Decision & justification:** Data mode — “мне важна возможность использовать loader”.
- **Concepts explained:** `createBrowserRouter` defines the route table; the root `Outlet` renders its matched child route.
- **TODO:** Keep the list visible while rendering details in a nested outlet; add About and 404 routes.

## 2026-12-15 — Choosing the router library

- **Did:** Selected TanStack Router; no implementation code changed.
- **Options considered:** React Router or TanStack Router, comparing nested route/params/search APIs, data loading, learning cost, and fit with later state/query choices; reading: `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** TanStack Router — “TanStack Router сложнее, но склонило наличие кэширования”.
- **Concepts explained:** The earlier React Router data-mode choice was conditional on using React Router, so it no longer applies.
- **TODO:** The current router implementation still uses React Router and must be reconciled with this selection before continuing; decide the URL schema for pagination and details.

## 2026-12-16 — Choosing the URL schema

- **Did:** Chose path parameters for the page and character id, with search in the query string; no implementation code changed.
- **Options considered:** Page/search in query with character id in the path, or page and character id in path parameters with search in the query; compared direct links, back/forward behavior, and URL clarity; reading: `docs/router.md` → URL values / Hooks and the TanStack Router docs linked from `docs/TASK.md`.
- **Decision & justification:** “path параметры четче связывают страницу с путем, а поиск - это динамический параметр, поэтому его в query”.
- **Concepts explained:** Path parameters identify route segments; query parameters represent additional URL state such as search.
- **TODO:** Choose code-based or file-based TanStack route configuration, then migrate the current React Router imports, routes, loaders, and provider.

## 2026-12-16 — Choosing TanStack route organization

- **Did:** Chose TanStack file-based routing; no implementation code changed.
- **Options considered:** Code-based route tree in a central configuration or file-based routing with generated route tree; compared centralized explicit configuration with convention-based files and route-tree generation; reading: official TanStack Router docs → Routing → Code-Based Routing / File-Based Routing.
- **Decision & justification:** “file based реккоммендуется в доккументации и удобно, что конфигурация сама собирается”.
- **Concepts explained:** File-based routing derives the route tree from route files and uses generated route-tree metadata for typed routing.
- **TODO:** Migrate the current React Router imports, loaders, routes, and provider to TanStack file-based routing; then verify the URL state and nested master-detail behavior.

## 2026-12-16 — Choosing theme variants

- **Did:** Chose light and dark themes with a header toggle; no implementation code changed.
- **Options considered:** A dark cosmic palette or a light science-fiction palette, considering readability and contrast; reading: `docs/TASK.md` and the MDN color contrast guide.
- **Decision & justification:** Both variants — “темный и светлый режим”.
- **Concepts explained:** Neither palette nor toggle behavior has been implemented yet.
- **TODO:** Decide initial theme and persistence, then work on the theme in small steps.

## 2026-12-16 — Choosing theme persistence

- **Did:** Chose the initial theme and persistence behavior; no implementation code changed.
- **Options considered:** Browser/system preference, light, or dark initially; remember the choice or reset after reload. Reading: MDN `prefers-color-scheme` and `localStorage`.
- **Decision & justification:** Start with the browser theme and save switches to `localStorage` using a `useLocalStorage` hook — “удобство”.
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
- **Decision & justification:** Both themes, with browser preference and saved selection — “удобство”.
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
- **Decision & justification:** “навесил бы data-theme={theme} на корневой элемент” and use theme-dependent CSS variables — “это проще, потому что не нужен дополнительный код и контекст”.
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
- **Decision & justification:** Grid and overlay — “панель деталей всегда выезжает поверх каталога, независимо от экрана”.
- **Concepts explained:** CSS Grid can arrange cards responsively.
- **TODO:** Reconcile the overlay with the task's requirement to show details beside the list, then style the catalog in small steps.

## 2026-12-16 — Choosing details layout

- **Did:** Chose details beside the catalog on wide screens and over it on narrow screens.
- **Options considered:** A side panel on wide screens with a mobile overlay, or an overlay on all screens; compared against the task's requirement to show details beside the list.
- **Decision & justification:** Side panel on wide screens — “на задание, пришлось отказаться от собственных предпочтений в пользу условия задачи”.
- **Concepts explained:** An always-overlaid panel could be assessed as conflicting with the requirement to show details beside the list.
- **TODO:** Style the catalog grid, then the responsive details layout.

## 2026-12-16 — Choosing the scroll area

- **Did:** Made the catalog scroll independently and bounded the details panel, with its own overflow handling.
- **Options considered:** Scroll the whole page or only the catalog, considering whether the details panel stays in place and retains a bounded size.
- **Decision & justification:** Catalog scrolling — “детали всегда будут на одном месте, а не расширяться безконтрольно по размеру каталога”.
- **Concepts explained:** A scrollable area needs a constrained height; the details panel also needs overflow handling for long content.
- **TODO:** Verify the layout visually and add the details close control in a later step.

**2026-12-16 — Note:** Student requested several styling and detail changes at once; declined doing them all in one step and continued coaching.

## 2026-12-16 — Choosing scrollbar styling

- **Did:** Applied thin, theme-colored scrollbars to the catalog and details.
- **Options considered:** Standard `scrollbar-width` and `scrollbar-color`, with or without additional WebKit rules; compared browser support, accessibility, and CSS complexity. Reading: MDN CSS scrollbars styling.
- **Decision & justification:** Standard properties — “простого решения мне достаточно”.
- **Concepts explained:** Scrollbar styling depends on browser and operating-system support.
- **TODO:** Verify appearance in the target browsers; revisit the other requested changes separately.

## 2026-12-16 — Choosing details animation

- **Did:** Added CSS keyframes for the details panel's entrance.
- **Options considered:** Keyframes on appearance or a state-controlled transition, comparing complexity, behavior when switching characters, and a future closing animation; reading: MDN CSS animations and transitions.
- **Decision & justification:** Keyframes — “простота”.
- **Concepts explained:** Route removal unmounts the panel, so a closing animation needs separate handling; the existing reduced-motion rule shortens animations.
- **TODO:** Verify the animation visually; consider closing behavior when the close control is implemented.

## 2026-12-16 — Choosing how to close details

- **Did:** Added a close button that navigates explicitly to the catalog home route.
- **Options considered:** Navigate to `/` or return to the previous browser history entry, considering direct links and back/forward navigation; reading: TanStack Router navigation guide.
- **Decision & justification:** Catalog home — “предыдущим маршрутом браузера может быть другая карточка”.
- **Concepts explained:** History back and navigation to a specific route can lead to different destinations.
- **TODO:** Preserve the selected catalog page and search when those URL states are implemented.

## 2026-12-16 — Choosing details exit behavior

- **Did:** Added a close arrow outside the panel and delayed catalog navigation until its exit animation completes.
- **Options considered:** Navigate after the animation or immediately while retaining the panel; compared complexity, URL consistency, and reduced-motion behavior. Reading: MDN `animationend` and React conditional rendering.
- **Decision & justification:** Navigate after the animation — “лучше сменить роут после анимации, чтобы состояние страница соответствовало роуту”.
- **Concepts explained:** A route's component must remain mounted until its exit animation completes.
- **TODO:** Verify the animation visually, including reduced-motion behavior.

## 2026-12-16 — Choosing heading typography

- **Did:** Added the locally hosted Creepster font and license, styled headings with theme-aware colors, and increased letter spacing at the student's request.
- **Options considered:** Creepster, Bangers, or another display font; the application title, all headings, or all text; local hosting or Google Fonts, considering readability, contrast, offline use, and external requests. Reading: Google Fonts.
- **Decision & justification:** Creepster on headings, hosted locally — “начнем с этого, если что, то поменяем”.
- **Concepts explained:** Locally hosted fonts avoid a visitor request to an external font service.
- **TODO:** Verify heading readability visually, including fallback for characters not covered by the font.

## 2026-12-16 — Choosing character information

- **Did:** Added status, species, optional type, last location, and first episode to catalog cards; details remain to be expanded.
- **Options considered:** Status, gender, type, origin, location, episode information, and ID, considering card density and detail completeness; reading: `src/shared/api/models.ts` and the Rick and Morty API character schema.
- **Decision & justification:** Cards show status, type when present, location, species, and first-seen episode; details include available fields except ID — “чтобы не перегружать карточку каталога и иметь наиболее полную информацию на деталях”.
- **Concepts explained:** The character DTO contains episode URLs, not episode names.
- **TODO:** Expand the details panel and reconcile partial GraphQL errors with the chosen episode-failure behavior.

## 2026-12-16 — Choosing GraphQL for character data

- **Did:** Chose the Rick and Morty GraphQL API for characters, locations, and episodes; no implementation code changed.
- **Options considered:** Individual or batched REST episode requests, or the student's GraphQL proposal, considering request count, loading, failures, and displayed episode information; reading: Rick and Morty API documentation.
- **Decision & justification:** GraphQL with episode details; hide an unavailable episode field — “чтобы наиболее корректно отобразить информацию для пользователя”.
- **Concepts explained:** GraphQL can request related fields within a character query; GraphQL responses can include both data and errors.
- **TODO:** Decide the GraphQL transport and error reporting, then plan migration and presentation in small steps.

**2026-12-16 — Note:** Student requested a GraphQL migration and expanded character presentation together; deferred a one-step implementation and continued coaching.

## 2026-12-16 — Choosing GraphQL transport

- **Did:** Chose the built-in `fetch` API for GraphQL; no implementation code changed.
- **Options considered:** Native `fetch`, a lightweight GraphQL client, or Apollo Client, comparing dependencies, types, error handling, caching, and integration with TanStack Router; reading: GraphQL over HTTP and Apollo Client documentation.
- **Decision & justification:** `fetch` — “не будем переусложнять, оставим обычный fetch”.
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
- **Decision & justification:** Full locations and episode names/codes — “эпизоды не стал перегружать, по локации лучше иметь больше деталей”.
- **Concepts explained:** Locations contain nested residents, while episodes have additional fields that can be omitted from the display.
- **TODO:** Verify the details panel visually and revisit partial GraphQL error handling.

**2026-12-16 — Note:** Student requested removing residents, collapsible episodes, and a loading state together; continued one step at a time.

## 2026-12-16 — Choosing episode disclosure

- **Did:** Made episodes collapsible and initially closed; tested opening and closing.
- **Options considered:** Native `details`/`summary` or a button with React state, comparing keyboard operation, initial state, and code size; reading: MDN `details`.
- **Decision & justification:** Native `details`/`summary`, initially collapsed — “не перегруженная логика”.
- **Concepts explained:** `details` and `summary` provide a native disclosure control.
- **TODO:** Remove residents and plan the loading state separately.

## 2026-12-16 — Removing location residents

- **Did:** Removed residents from the panel, GraphQL query, and response types; updated tests.
- **Options considered:** Hide residents only in the panel or also remove them from the GraphQL query, considering network data and other uses; reading: `src/shared/api/charactersApi.ts`.
- **Decision & justification:** Remove from the panel and query — “чтобы ускорить загрузку”.
- **Concepts explained:** Fields excluded from a GraphQL query are not returned in its response.
- **TODO:** Plan and implement the loading state separately.

## 2026-12-16 — Choosing details loading

- **Did:** Moved detail fetching into the panel, added a loading indicator and visible error, and aborts obsolete requests.
- **Options considered:** Route `loader` with `pendingComponent` or fetching and managing loading state in the component, comparing state ownership, animation, closing, and errors; reading: TanStack Router Data Loading.
- **Decision & justification:** Initially chose `loader` with `pendingComponent`; then chose component-managed fetching — “проще в реализации и исключает повторные анимации”.
- **Concepts explained:** A pending component can be displayed while a route loader runs, but changing from pending to loaded content can remount the panel.
- **TODO:** Verify visually; on a direct link, the parent catalog loader still runs before the panel can appear.

## 2026-12-16 — Organizing extracted components

- **Did:** Completed the started details extraction into content, location, and episode components with separate CSS modules.
- **Options considered:** Individual CSS modules or one shared content module, comparing duplication and component independence; reading: CSS Modules documentation.
- **Decision & justification:** Extract suitable components throughout the app, with a separate CSS module for each — “чтобы сделать компоненты и файлы меньше и легче поддерживаемыми”.
- **Concepts explained:** CSS Modules scope class names to their module.
- **TODO:** Decide whether further extraction is worthwhile elsewhere in the app.

## 2026-12-16 — Separating catalog card information

- **Did:** Extracted card information and its styles into `CharacterInfo`, keeping the card link and presentation unchanged.
- **Options considered:** Extract the theme switch, separate card information, or stop; compared code size and coupling with additional files.
- **Decision & justification:** Separate the character card details — “детали можно сделать отдельной секцией, чтобы менять независимо”.
- **Concepts explained:** Separating a component can isolate changes to its presentation.
- **TODO:** Verify the card visually.

## 2026-12-16 — Positioning the theme switch

- **Did:** Positioned the switch on the right while keeping the heading centered.
- **Options considered:** A centered heading with the switch on the right, or a left-aligned heading with the switch on the right, considering wide and narrow screens; reading: MDN Flexbox.
- **Decision & justification:** Centered heading and switch on the right — “кажется, что так будет лучше смотреться”.
- **Concepts explained:** The heading and switch can be positioned independently within the header.
- **TODO:** Verify the layout visually on wide and narrow screens.
