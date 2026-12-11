# Pantry — Food & Meal Planner

Pantry is a static, English-language web application for managing household food, tracking expiry dates, planning everyday meals, and keeping a shopping list. The core app requires no backend and saves data in the browser.

## Functional Requirements (FR-01 to FR-10)

- **FR-01 — First-run data and persistence:** On first use, seed useful pantry and shopping-list examples. Save pantry and shopping changes in `localStorage`; on later visits, load saved data without replacing it.
- **FR-02 — Pantry entry management:** Let users add food with a name, positive whole-number quantity, one of **Fridge**, **Freezer**, **Dry Pantry**, or **Produce**, and an optional best-before date. Provide quantity increase/decrease and remove controls.
- **FR-03 — Pantry discovery and shopping handoff:** Let users search pantry names, filter by category, and add a pantry item to the shopping list.
- **FR-04 — Expiry awareness:** Color-code expiry status, including expired and soon-to-expire items. The **Expiring Soon** view lists food expiring today through the next four days and lets users find recipes for each item.
- **FR-05 — Shopping list and estimates:** Add products with estimated prices, mark them as bought, and show a total for items not yet bought.
- **FR-06 — Bought-item transfer:** **Move bought items to pantry** removes checked products from the shopping list and adds them to the pantry, increasing the quantity when a matching item already exists.
- **FR-07 — Shopping currency:** Offer **CZK (Kč)**, **EUR (€)**, and **USD ($)**, default to CZK, and persist the selected currency. Store monetary values as EUR base amounts; convert shopping prices, totals, and recipe extras for display, and interpret new price entries in the selected currency.
- **FR-08 — Recipe recommendations:** Provide 18 everyday recipes evenly split across breakfast, lunch, and dinner. Let users filter by All, Breakfast, Lunch, or Dinner; show four recipes at a time and let **Refresh recipes** randomly choose a priority-aware batch without repeating the exact currently displayed group. Match recipe ingredients to pantry food and prioritize recipes that use available items nearing expiry. Make each recipe card keyboard- and pointer-accessible to open its detail dialog with preparation time, full ingredient availability, and numbered steps.
- **FR-09 — Missing and optional ingredients:** Show missing recipe ingredients with an action to add each to shopping. Suggest one or two optional extras per recipe, each under €2, and display their converted price in the selected currency.
- **FR-10 — Local account flows:** Provide a circular profile menu. When signed in, show the user's name and email with exactly **Switch account** and **Create new account**; when signed out, show **Sign in** and **Create new account**. Login and registration use centered dialogs. Login includes **Username or Email**, **Password**, and the exact link **Don't have an account? Create one**. Registration saves the account and signs it in. Seed the sample account `guest@gather.app` / `gather123` as the initial active session.

## Non-Functional Requirements (NFR-01 to NFR-10)

- **NFR-01 — English interface and validation:** All visible interface copy and form-validation messages are in English. Disable browser-localized form bubbles and use custom English validation for required fields, email, date, quantity, and price errors.
- **NFR-02 — Apple-inspired visual design:** Use a pearl-gray `#F5F5F7` background, pure-white cards with 16–20px corners and subtle borders, system UI typography, charcoal headings, neutral gray secondary text, black primary pill buttons, Apple blue actions, and soft red/amber/green expiry pills.
- **NFR-03 — Fixed top navigation:** Remove the left sidebar. Keep a translucent fixed top bar with a 16px backdrop blur, a monochrome **Pantry** mark on the left, a centered four-section segmented control with a white active pill, and the circular profile control on the right.
- **NFR-04 — Responsive layout:** Keep navigation, forms, lists, cards, and dialogs usable on desktop, tablet, and narrow mobile screens. Allow the segmented navigation to scroll horizontally on small screens.
- **NFR-05 — Static deployment:** Run as a client-side static page with no application server, build step, or required backend. Core styling and behavior must remain usable with system-font fallbacks.
- **NFR-06 — Persistence reliability:** Preserve saved pantry, shopping, account/session, and currency preferences across reloads. First-run sample initialization must not overwrite existing user data.
- **NFR-07 — Accessibility:** Use semantic landmarks, associated form labels, keyboard-operable controls, visible focus states, accessible dialog names, current-section navigation state, and live status feedback.
- **NFR-08 — Currency consistency:** Use indicative fixed rates of **1 EUR = 25 CZK** and **1 EUR = 1.08 USD**. Format CZK without decimals and EUR/USD with two decimals, and disclose that conversions are estimates.
- **NFR-09 — Data handling and security limits:** Escape user-provided text before inserting it into rendered markup, validate form input before changing saved data, and keep application data in the browser. The account flow is a local demo, not secure authentication; passwords are stored in browser storage and must not be reused from sensitive accounts.
- **NFR-10 — Feedback and resilience:** Provide helpful empty states and clear English feedback when data cannot be loaded or saved. Keep pantry, shopping, recipe, and expiry views usable without network access or remote fonts.
