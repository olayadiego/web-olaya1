# Step 2: Software Architecture — Pantry

## UI / UX Design

Pantry is a single-page, static web application. `index.html` provides the semantic page structure and four content views: My Pantry, Shopping List, Suggested Recipes, and Expiring Soon. A fixed, translucent top bar contains the monochrome Pantry mark, a centered segmented navigation control, and the circular profile button. The active section is displayed in the main content area; the other views are hidden.

The visual system is intentionally minimal and Apple-inspired: a pearl-gray page background, white cards with subtle borders and rounded corners, system UI fonts, charcoal text, restrained Apple-blue actions, and soft green, amber, and red expiry pills. The account menu and native `<dialog>` provide profile actions, sign-in, and registration flows. The layout adapts at CSS breakpoints of 980px, 760px, and 560px; on narrow screens, the navigation becomes a horizontally scrollable second row and content grids collapse to one column.

All interface copy and validation feedback are English. Forms opt out of automatic browser validation with `novalidate`; `app.js` sets explicit English messages through the Constraint Validation API and reports the first invalid field. Labels, focus indicators, live status feedback, and dialog names support keyboard and assistive-technology use.

## Data Layer Design

Persistent application state is JSON-serialized into four browser `localStorage` entries:

- **`gather-kitchen-v1`** — `{ "pantry": [...], "shopping": [...] }`. Pantry records have the shape `{ id, name, quantity, category, expiry }`, where `expiry` is an ISO date string or an empty string. Shopping records have the shape `{ id, name, price, bought }`; `price` is a numeric EUR base amount.
- **`gather-accounts-v1`** — an array of `{ id, username, email, password }` account records. A sample account is seeded on first use.
- **`gather-session-v1`** — `{ "accountId": "..." }` for the locally active account, or no active account when the stored session is absent or invalid.
- **`gather-shopping-currency-v1`** — a currency code string: `CZK`, `EUR`, or `USD`. CZK is selected and saved by default.

The static recipe catalog is defined in `app.js`, not persisted. It contains 18 recipes, six per meal type. Each recipe contains a title, presentation metadata, ingredient-name array, preparation steps, and optional extras represented as `[name, euroPrice]` pairs. Pantry categories, category icons, and currency conversion settings are also static JavaScript constants. On first run, sample pantry and shopping records are initialized; existing valid records are loaded rather than replaced. The kitchen data uses one browser-wide storage key and is not partitioned by account.

## API Design

Pantry has no application server, external data API, or backend endpoint. Its “API” is the client-side interface between the static document, browser APIs, and the application state in `app.js`.

- **Storage API:** `localStorage.getItem()` and `setItem()` read and write kitchen data, accounts, session, and currency preferences. JSON parsing and storage failures are handled in the relevant loaders/savers and surfaced with status toasts.
- **DOM and Events APIs:** A small `$` selector helper accesses elements. Startup rendering populates the views, while `click`, `change`, `input`, `submit`, and `keydown` handlers drive navigation and actions. List actions use delegated events and `data-action` attributes. `FormData` reads the pantry form.
- **Constraint Validation API:** Forms use `setCustomValidity()` and `reportValidity()` to provide English validation messages while native automatic submission validation is disabled.
- **Other browser APIs:** `<dialog>.showModal()` and `.close()` manage account and recipe-detail dialogs; `Intl.NumberFormat` formats money, `Intl.DateTimeFormat` formats dates, and `Date` performs expiry calculations.
- **Internal state interface:** The deferred classic script keeps `state`, `accounts`, `activeAccountId`, currency, filters, and recipe focus in memory. Rendering functions (`renderPantry`, `renderShopping`, `renderRecipes`, and `renderExpiring`) read this state; `renderAll()` refreshes the views after mutations. There are no ES-module imports or exports and no build step.

## Application Logic Design

- **Expiry calculation:** Expiry dates are compared with local midnight to calculate whole days remaining. Pantry badges distinguish expired, soon-to-expire, undated, and later-dated food. The Expiring Soon selector includes dates from today through four days ahead and sorts them by nearest expiry.
- **Recipe matching and prioritization:** Ingredient and pantry names are lowercased, normalized for accents and punctuation, and given simple singular/plural variants before matching. An ingredient is available when a matching pantry item has quantity greater than zero. Recipes receive urgency points for each available ingredient expiring within four days (`5 - daysRemaining`); candidates prioritize urgency, then the count of available ingredients. The first four candidates are shown initially; refresh uses weighted random selection based on pantry matches and expiry urgency, while ensuring the next four-recipe set differs from the current set whenever enough candidates exist. Selecting an expiring item filters the catalog to recipes that match it. Selecting a recipe opens a detail dialog with all ingredients classified against current pantry contents and its numbered preparation steps.
- **Currency conversion:** Shopping prices and static extra prices are represented internally in EUR. The fixed indicative factors are 25 CZK and 1.08 USD per EUR. `formatCurrency()` converts the EUR base amount for display with locale-aware formatting (zero decimal places for CZK, two for EUR and USD). User-entered prices are converted from the selected currency back to EUR before they are saved; totals sum unbought EUR amounts before formatting.
- **Shopping-to-pantry workflow:** Checking a shopping record updates its `bought` flag. “Move bought items to pantry” merges each selected product into a pantry record with the same normalized name by increasing its quantity, or creates a new Dry Pantry record when none exists; transferred records are removed from the shopping list.
- **Local authentication state:** The account menu is rendered from the current `activeAccountId`. Sign-in matches a username or email and password against local account records; registration rejects duplicate usernames/emails, saves the new record, and immediately writes its ID as the active session. This is a local prototype only: credentials are stored in browser storage, there is no server-side authentication, and account switching does not isolate kitchen data.
