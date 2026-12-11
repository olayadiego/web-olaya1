const STORAGE_KEY = "gather-kitchen-v1";
const ACCOUNTS_STORAGE_KEY = "gather-accounts-v1";
const SESSION_STORAGE_KEY = "gather-session-v1";
const CURRENCY_STORAGE_KEY = "gather-shopping-currency-v1";
const RECIPE_BATCH_SIZE = 4;
const CURRENCIES = {
  CZK: { unitsPerEuro: 25, locale: "cs-CZ", label: "CZK (Kč)", digits: 0 },
  EUR: { unitsPerEuro: 1, locale: "en-IE", label: "EUR (€)", digits: 2 },
  USD: { unitsPerEuro: 1.08, locale: "en-US", label: "USD ($)", digits: 2 }
};
const CATEGORIES = ["Fridge", "Freezer", "Dry Pantry", "Produce"];
const CATEGORY_ICONS = {
  Fridge: "🥛",
  Freezer: "❄️",
  "Dry Pantry": "🫙",
  Produce: "🥬"
};
const RECIPES = [
  {
    title: "Garden Veggie Omelette", mealType: "breakfast", emoji: "🍳", time: "15 min", difficulty: "Easy",
    description: "A fluffy omelette that makes leftover vegetables feel special.",
    ingredients: ["eggs", "spinach", "tomatoes", "cheddar", "olive oil"],
    steps: ["Whisk the eggs until smooth.", "Warm the olive oil in a non-stick pan and cook the spinach and tomatoes until just soft.", "Pour in the eggs, add the cheddar, and cook gently until set. Fold and serve."],
    extras: [["spring onions", 0.89], ["fresh herbs", 1.25]]
  },
  {
    title: "Banana Breakfast Pancakes", mealType: "breakfast", emoji: "🥞", time: "20 min", difficulty: "Easy",
    description: "Golden, naturally sweet pancakes for a slow morning.",
    ingredients: ["bananas", "eggs", "flour", "milk", "butter"],
    steps: ["Mash the bananas, then whisk with the eggs and milk.", "Fold in the flour to make a thick batter.", "Melt a little butter in a pan, cook small pancakes until bubbles appear, then flip and cook until golden."],
    extras: [["dark chocolate", 1.4], ["maple syrup", 1.85]]
  },
  {
    title: "Avocado & Egg Toast", mealType: "breakfast", emoji: "🥑", time: "10 min", difficulty: "Easy",
    description: "Crunchy toast topped with creamy avocado and a soft egg.",
    ingredients: ["avocado", "eggs", "bread", "lemon"],
    steps: ["Toast the bread until crisp.", "Mash the avocado with a squeeze of lemon.", "Cook the eggs to your liking, spread the avocado over the toast, and add the eggs on top."],
    extras: [["chili flakes", 0.55], ["cherry tomatoes", 1.2]]
  },
  {
    title: "Berry Yogurt Parfait", mealType: "breakfast", emoji: "🫐", time: "5 min", difficulty: "Easy",
    description: "Layers of creamy yogurt, fruit, and crunchy oats.",
    ingredients: ["yogurt", "oats", "berries", "honey"],
    steps: ["Spoon a layer of yogurt into a glass or bowl.", "Add berries and oats, then repeat the layers.", "Drizzle with honey just before serving."],
    extras: [["coconut flakes", 1.3], ["pumpkin seeds", 1.65]]
  },
  {
    title: "Apple Cinnamon Overnight Oats", mealType: "breakfast", emoji: "🍎", time: "5 min + chill", difficulty: "Easy",
    description: "A make-ahead breakfast with crisp apple and cozy cinnamon.",
    ingredients: ["oats", "apple", "milk", "cinnamon"],
    steps: ["Dice the apple into small pieces.", "Stir the oats, apple, milk, and cinnamon together in a covered jar.", "Refrigerate overnight and stir before serving."],
    extras: [["walnuts", 1.7], ["raisins", 0.8]]
  },
  {
    title: "Spinach Scrambled Eggs", mealType: "breakfast", emoji: "🍳", time: "12 min", difficulty: "Easy",
    description: "Soft scrambled eggs folded with fresh spinach and toast.",
    ingredients: ["eggs", "spinach", "bread", "cheddar", "butter"],
    steps: ["Toast the bread and whisk the eggs in a bowl.", "Melt butter in a pan and cook the spinach until wilted.", "Add the eggs and cheddar; stir gently over low heat until softly set, then serve with toast."],
    extras: [["chives", 0.8], ["feta", 1.5]]
  },
  {
    title: "Roasted Veggie Bowls", mealType: "lunch", emoji: "🥕", time: "35 min", difficulty: "Easy",
    description: "Colorful roasted vegetables with chickpeas and cool yogurt.",
    ingredients: ["potatoes", "carrots", "chickpeas", "yogurt", "olive oil"],
    steps: ["Heat the oven to 220°C / 425°F and cut the potatoes and carrots into bite-size pieces.", "Toss the vegetables with olive oil and roast until tender; add the chickpeas for the final 10 minutes.", "Serve warm with a spoonful of yogurt."],
    extras: [["fresh parsley", 0.9], ["sunflower seeds", 1.2]]
  },
  {
    title: "Black Bean Quesadillas", mealType: "lunch", emoji: "🫓", time: "20 min", difficulty: "Easy",
    description: "Crisp, cheesy tortillas filled with hearty black beans.",
    ingredients: ["black beans", "tortillas", "cheddar", "tomatoes"],
    steps: ["Mash the black beans lightly and chop the tomatoes.", "Add beans, tomatoes, and cheddar to one half of each tortilla, then fold.", "Toast in a dry pan on both sides until crisp and the cheese has melted. Slice to serve."],
    extras: [["sweetcorn", 0.9], ["sour cream", 1.25]]
  },
  {
    title: "Crunchy Tuna Garden Salad", mealType: "lunch", emoji: "🥗", time: "15 min", difficulty: "Easy",
    description: "A fresh, protein-packed salad with a zippy lemon dressing.",
    ingredients: ["tuna", "lettuce", "cucumber", "lemon"],
    steps: ["Wash and tear the lettuce, then slice the cucumber.", "Drain the tuna and flake it into a bowl with the vegetables.", "Squeeze lemon over the salad, toss gently, and serve."],
    extras: [["sweetcorn", 0.9], ["croutons", 1.4]]
  },
  {
    title: "Tomato Chickpea Soup", mealType: "lunch", emoji: "🍲", time: "25 min", difficulty: "Easy",
    description: "A hearty tomato soup with chickpeas and garlic.",
    ingredients: ["tomatoes", "chickpeas", "onion", "garlic", "vegetable stock", "olive oil"],
    steps: ["Warm olive oil in a pot and cook the chopped onion and garlic until fragrant.", "Add tomatoes, chickpeas, and vegetable stock; bring to a gentle simmer.", "Cook for 15 minutes, lightly mash some chickpeas to thicken, and serve warm."],
    extras: [["fresh parsley", 0.9], ["crusty bread", 1.5]]
  },
  {
    title: "Spinach Cheddar Wraps", mealType: "lunch", emoji: "🌯", time: "15 min", difficulty: "Easy",
    description: "A quick warm wrap with spinach, cheddar, and a cool yogurt sauce.",
    ingredients: ["spinach", "cheddar", "tortillas", "yogurt"],
    steps: ["Warm the tortillas in a dry pan.", "Add spinach and cheddar, fold the tortillas, and toast until the cheese melts.", "Serve with yogurt spooned over the top or alongside for dipping."],
    extras: [["sweetcorn", 0.9], ["cucumber", 0.85]]
  },
  {
    title: "Quick Veggie Fried Rice", mealType: "lunch", emoji: "🍚", time: "18 min", difficulty: "Easy",
    description: "A flexible skillet meal made with rice, eggs, and vegetables.",
    ingredients: ["rice", "eggs", "carrots", "peas", "soy sauce", "vegetable oil"],
    steps: ["Dice the carrots and beat the eggs.", "Heat vegetable oil in a large pan; cook the carrots and peas until tender, then push them aside and scramble the eggs.", "Add the rice and soy sauce, toss until hot, and serve."],
    extras: [["spring onions", 0.89], ["sesame seeds", 1.2]]
  },
  {
    title: "Creamy Tomato Pasta", mealType: "dinner", emoji: "🍝", time: "20 min", difficulty: "Easy",
    description: "A cozy weeknight pasta with a bright, simple tomato sauce.",
    ingredients: ["pasta", "tomatoes", "garlic", "parmesan", "olive oil"],
    steps: ["Cook the pasta until tender, then drain.", "Warm olive oil in a pan and cook the chopped garlic briefly; add chopped tomatoes and simmer until saucy.", "Toss the pasta through the sauce and finish with grated parmesan."],
    extras: [["fresh basil", 0.75], ["chili flakes", 0.55]]
  },
  {
    title: "Chickpea Coconut Curry", mealType: "dinner", emoji: "🥘", time: "30 min", difficulty: "Easy",
    description: "A warming, creamy curry made for a relaxed evening in.",
    ingredients: ["chickpeas", "coconut milk", "rice", "onion", "curry powder", "olive oil"],
    steps: ["Cook the rice according to its package directions.", "Soften the chopped onion in olive oil, then stir in the curry powder.", "Add chickpeas and coconut milk; simmer for 15 minutes and serve over the rice."],
    extras: [["fresh coriander", 0.85], ["lime", 0.45]]
  },
  {
    title: "Lemon Chicken Traybake", mealType: "dinner", emoji: "🍗", time: "40 min", difficulty: "Easy",
    description: "A hands-off dinner of tender chicken, potatoes, and lemon.",
    ingredients: ["chicken", "potatoes", "lemon", "broccoli", "olive oil"],
    steps: ["Heat the oven to 200°C / 400°F and cut the potatoes into small chunks.", "Arrange the chicken, potatoes, and broccoli on a tray; drizzle with olive oil and lemon juice.", "Roast until the potatoes are tender and the chicken reaches 74°C / 165°F in the thickest part. Rest briefly before serving."],
    extras: [["fresh thyme", 1.1], ["red onion", 0.65]]
  },
  {
    title: "Mushroom Parmesan Risotto", mealType: "dinner", emoji: "🍚", time: "35 min", difficulty: "A little stirring",
    description: "A comforting, creamy risotto with earthy mushrooms.",
    ingredients: ["rice", "mushrooms", "onion", "parmesan", "vegetable stock", "olive oil"],
    steps: ["Warm the vegetable stock in a small pot and keep it hot.", "Cook the chopped onion and mushrooms in olive oil; stir in the rice.", "Add hot stock a ladle at a time, stirring until absorbed before adding more. Finish with parmesan when the rice is creamy and tender."],
    extras: [["fresh sage", 1.15], ["lemon", 0.45]]
  },
  {
    title: "Creamy Spinach Pasta", mealType: "dinner", emoji: "🍝", time: "22 min", difficulty: "Easy",
    description: "A quick creamy pasta that makes a bag of spinach go further.",
    ingredients: ["pasta", "spinach", "milk", "parmesan", "garlic", "butter"],
    steps: ["Cook the pasta until tender and drain.", "Melt butter in a pan, cook the garlic briefly, then add spinach and stir until wilted.", "Pour in the milk, stir in parmesan until smooth, and toss with the pasta."],
    extras: [["chili flakes", 0.55], ["lemon", 0.45]]
  },
  {
    title: "Simple Fish with Potatoes", mealType: "dinner", emoji: "🐟", time: "30 min", difficulty: "Easy",
    description: "A light tray-bake of white fish, potatoes, and bright lemon.",
    ingredients: ["white fish", "potatoes", "lemon", "broccoli", "olive oil"],
    steps: ["Heat the oven to 210°C / 410°F. Cut the potatoes into small wedges, toss with olive oil, and roast for 15 minutes.", "Add the broccoli and fish to the tray and squeeze lemon over everything.", "Bake until the potatoes are tender and the fish flakes easily, about 12–15 minutes."],
    extras: [["fresh dill", 1.25], ["peas", 0.8]]
  }
];

const $ = (selector) => document.querySelector(selector);
const pantryList = $("#pantry-list");
const shoppingList = $("#shopping-list");
const recipeList = $("#recipe-list");
const expiringList = $("#expiring-list");
let toastTimer;
let recipeFocus = "";
let recipeMealFilter = "all";
let readyOnly = false;
let displayedRecipeTitles = [];
let pantrySearch = "";
let categoryFilter = "All";

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function dateOffset(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function sampleData() {
  return {
    pantry: [
      { id: createId(), name: "Eggs", quantity: 6, category: "Fridge", expiry: dateOffset(2) },
      { id: createId(), name: "Baby spinach", quantity: 1, category: "Fridge", expiry: dateOffset(1) },
      { id: createId(), name: "Milk", quantity: 1, category: "Fridge", expiry: dateOffset(3) },
      { id: createId(), name: "Cherry tomatoes", quantity: 1, category: "Produce", expiry: dateOffset(4) },
      { id: createId(), name: "Avocado", quantity: 2, category: "Produce", expiry: dateOffset(2) },
      { id: createId(), name: "Cheddar", quantity: 1, category: "Fridge", expiry: dateOffset(8) },
      { id: createId(), name: "Greek yogurt", quantity: 1, category: "Fridge", expiry: dateOffset(6) },
      { id: createId(), name: "Lemons", quantity: 3, category: "Produce", expiry: dateOffset(10) },
      { id: createId(), name: "Chicken breast", quantity: 2, category: "Freezer", expiry: dateOffset(28) },
      { id: createId(), name: "Carrots", quantity: 4, category: "Produce", expiry: dateOffset(9) },
      { id: createId(), name: "Rice", quantity: 1, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Pasta", quantity: 1, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Chickpeas", quantity: 2, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Rolled oats", quantity: 1, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Bananas", quantity: 3, category: "Produce", expiry: dateOffset(3) },
      { id: createId(), name: "Potatoes", quantity: 5, category: "Dry Pantry", expiry: dateOffset(18) },
      { id: createId(), name: "Bread", quantity: 1, category: "Dry Pantry", expiry: dateOffset(5) },
      { id: createId(), name: "Parmesan", quantity: 1, category: "Fridge", expiry: dateOffset(20) },
      { id: createId(), name: "Olive oil", quantity: 1, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Flour", quantity: 1, category: "Dry Pantry", expiry: "" },
      { id: createId(), name: "Butter", quantity: 1, category: "Fridge", expiry: dateOffset(14) },
      { id: createId(), name: "Tortillas", quantity: 1, category: "Dry Pantry", expiry: dateOffset(20) },
      { id: createId(), name: "Broccoli", quantity: 1, category: "Produce", expiry: dateOffset(7) },
      { id: createId(), name: "Garlic", quantity: 1, category: "Dry Pantry", expiry: "" }
    ],
    shopping: [
      { id: createId(), name: "Cucumber", price: 0.85, bought: false },
      { id: createId(), name: "Fresh basil", price: 1.25, bought: false },
      { id: createId(), name: "Oat milk", price: 1.65, bought: false }
    ]
  };
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return sampleData();
    const data = JSON.parse(saved);
    if (!data || !Array.isArray(data.pantry) || !Array.isArray(data.shopping)) {
      throw new Error("Saved kitchen data is not in the expected format.");
    }
    return data;
  } catch (error) {
    showToast("Saved data could not be read. Starting with sample pantry items.");
    return sampleData();
  }
}

let state = loadData();

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    showToast("Your changes could not be saved in this browser.");
  }
}

saveData();

function loadCurrency() {
  try {
    const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (savedCurrency && CURRENCIES[savedCurrency]) return savedCurrency;
    if (!savedCurrency) localStorage.setItem(CURRENCY_STORAGE_KEY, "CZK");
    return "CZK";
  } catch (error) {
    showToast("Your currency preference could not be loaded. Using CZK.");
    return "CZK";
  }
}

let currency = loadCurrency();

function saveCurrency() {
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch (error) {
    showToast("Your currency preference could not be saved in this browser.");
  }
}

function formatCurrency(euroValue) {
  const settings = CURRENCIES[currency];
  return new Intl.NumberFormat(settings.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: settings.digits,
    maximumFractionDigits: settings.digits
  }).format((Number(euroValue) || 0) * settings.unitsPerEuro);
}

function isValidDateInput(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
}

function validateForm(form) {
  const fields = Array.from(form.querySelectorAll("input, select, textarea"));
  fields.forEach((field) => {
    field.setCustomValidity("");
    const value = String(field.value || "");
    const trimmedValue = value.trim();
    let message = "";

    if (field.validity.badInput) {
      message = field.type === "date" ? "Please enter a valid date." : "Please enter a valid number.";
    } else if (field.required && !trimmedValue) {
      message = "Please fill out this field.";
    } else if (field.type === "email" && trimmedValue && field.validity.typeMismatch) {
      message = "Please enter a valid email address.";
    } else if (field.type === "date" && trimmedValue && !isValidDateInput(value)) {
      message = "Please enter a valid date.";
    } else if (field.type === "number" && trimmedValue && !Number.isFinite(Number(value))) {
      message = "Please enter a valid number.";
    } else if (field.validity.rangeUnderflow) {
      message = field.name === "quantity" ? "Please enter a quantity of 1 or more." : "Please enter a price of 0 or more.";
    } else if (field.validity.rangeOverflow) {
      message = "Please enter a value within the allowed range.";
    } else if (field.validity.stepMismatch) {
      message = field.name === "quantity" ? "Please enter a whole-number quantity." : "Please enter a valid price.";
    } else if (field.validity.tooShort) {
      message = `Please enter at least ${field.minLength} characters.`;
    } else if (field.validity.tooLong) {
      message = `Please enter no more than ${field.maxLength} characters.`;
    } else if (!field.validity.valid) {
      message = "Please enter a valid value.";
    }

    field.setCustomValidity(message);
  });

  const firstInvalidField = fields.find((field) => !field.validity.valid);
  if (!firstInvalidField) return true;
  firstInvalidField.reportValidity();
  return false;
}

function sampleAccount() {
  return {
    id: "gather-sample-account",
    username: "Kitchen Guest",
    email: "guest@gather.app",
    password: "gather123"
  };
}

function loadAccountState() {
  try {
    const savedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (savedAccounts === null) {
      const initialAccounts = [sampleAccount()];
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(initialAccounts));
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ accountId: initialAccounts[0].id }));
      return { accounts: initialAccounts, activeAccountId: initialAccounts[0].id };
    }

    const parsedAccounts = JSON.parse(savedAccounts);
    if (!Array.isArray(parsedAccounts)) throw new Error("Saved accounts are not in the expected format.");
    const validAccounts = parsedAccounts.filter((account) =>
      account && typeof account.id === "string" && typeof account.username === "string" &&
      typeof account.email === "string" && typeof account.password === "string"
    );
    const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
    const session = savedSession ? JSON.parse(savedSession) : null;
    const activeAccount = validAccounts.find((account) => account.id === session?.accountId);
    return { accounts: validAccounts, activeAccountId: activeAccount ? activeAccount.id : null };
  } catch (error) {
    showToast("Accounts could not be loaded. The sample account is available for this visit.");
    const fallbackAccount = sampleAccount();
    return { accounts: [fallbackAccount], activeAccountId: fallbackAccount.id };
  }
}

const accountState = loadAccountState();
let accounts = accountState.accounts;
let activeAccountId = accountState.activeAccountId;

function saveAccounts(nextAccounts) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(nextAccounts));
    accounts = nextAccounts;
    return true;
  } catch (error) {
    showToast("Your account could not be saved in this browser.");
    return false;
  }
}

function setActiveAccount(account) {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ accountId: account.id }));
    activeAccountId = account.id;
    return true;
  } catch (error) {
    showToast("Your session could not be saved in this browser.");
    return false;
  }
}

function clearActiveAccount() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    activeAccountId = null;
    return true;
  } catch (error) {
    showToast("Your session could not be ended in this browser.");
    return false;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function normalized(value) {
  return String(value).toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").trim().replace(/\s+/g, " ");
}

function singular(value) {
  if (value.endsWith("ies") && value.length > 4) return `${value.slice(0, -3)}y`;
  if (value.endsWith("s") && !value.endsWith("ss") && value.length > 3) return value.slice(0, -1);
  return value;
}

function matchesFood(itemName, ingredient) {
  const item = normalized(itemName);
  const target = normalized(ingredient);
  const itemForms = [item, singular(item)];
  const targetForms = [target, singular(target)];
  return itemForms.some((food) => targetForms.some((wanted) =>
    food === wanted || food.startsWith(`${wanted} `) || food.includes(` ${wanted}`) || wanted.startsWith(`${food} `)
  ));
}

function dateDifference(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split("-").map(Number);
  const expiry = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((expiry.getTime() - today.getTime()) / 86400000);
}

function expiryLabel(expiry) {
  const days = dateDifference(expiry);
  if (days === null) return { text: "No expiry date", className: "no-date" };
  if (days < 0) return { text: "Expired", className: "expired" };
  if (days === 0) return { text: "Use today", className: "soon" };
  if (days === 1) return { text: "1 day left", className: "soon" };
  if (days <= 4) return { text: `${days} days left`, className: "soon" };
  if (days <= 7) return { text: `${days} days left`, className: "" };
  return { text: formatDate(expiry), className: "" };
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(new Date(year, month - 1, day));
}

function expiryBadge(expiry) {
  const label = expiryLabel(expiry);
  return `<span class="expiry-badge ${label.className}"><span class="expiry-dot"></span>${escapeHTML(label.text)}</span>`;
}

function pantryMatches(recipe) {
  return recipe.ingredients.map((ingredient) => ({
    ingredient,
    item: state.pantry.find((food) => food.quantity > 0 && matchesFood(food.name, ingredient))
  }));
}

function expiringPantry() {
  return state.pantry.filter((item) => {
    const days = dateDifference(item.expiry);
    return days !== null && days >= 0 && days <= 4;
  });
}

function renderCounts() {
  const expiring = expiringPantry().length;
  $("#pantry-count").textContent = state.pantry.length;
  $("#shopping-count").textContent = state.shopping.filter((item) => !item.bought).length;
  $("#expiring-count").textContent = expiring;
  $("#pantry-stat").textContent = state.pantry.reduce((total, item) => total + Number(item.quantity || 0), 0);
  $("#shopping-stat").textContent = state.shopping.filter((item) => !item.bought).length;
  $("#expiring-stat").textContent = expiring;
}

function renderPantrySummary() {
  $("#pantry-summary").innerHTML = CATEGORIES.map((category) => {
    const count = state.pantry.filter((item) => item.category === category).length;
    const cssCategory = category.toLowerCase().replace(" ", "-");
    return `<span class="summary-chip"><span class="chip-dot ${cssCategory}"></span><strong>${count}</strong> ${escapeHTML(category)}</span>`;
  }).join("");
}

function renderPantry() {
  const items = state.pantry.filter((item) => {
    const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
    const matchesSearch = normalized(item.name).includes(normalized(pantrySearch));
    return matchesCategory && matchesSearch;
  });
  $("#visible-count").textContent = `(${items.length})`;
  if (items.length === 0) {
    const isFiltered = pantrySearch || categoryFilter !== "All";
    pantryList.innerHTML = `<div class="empty-state"><strong>${isFiltered ? "No matching food found" : "Your pantry is ready for its first item"}</strong>${isFiltered ? "Try a different search or category." : "Add something you have at home to get started."}</div>`;
    return;
  }
  pantryList.innerHTML = items.map((item) => `
    <article class="food-card">
      <span class="food-icon" aria-hidden="true">${CATEGORY_ICONS[item.category] || "🥣"}</span>
      <div class="food-info">
        <h3 class="food-name">${escapeHTML(item.name)}</h3>
        <div class="food-meta"><span>${escapeHTML(item.category)}</span><span class="meta-dot">·</span><span>${Number(item.quantity)} ${Number(item.quantity) === 1 ? "item" : "items"}</span></div>
      </div>
      ${expiryBadge(item.expiry)}
      <div class="food-actions">
        <div class="quantity-control" aria-label="Change ${escapeHTML(item.name)} quantity">
          <button type="button" data-action="decrease" data-id="${escapeHTML(item.id)}" aria-label="Decrease ${escapeHTML(item.name)} quantity">−</button>
          <span>${Number(item.quantity)}</span>
          <button type="button" data-action="increase" data-id="${escapeHTML(item.id)}" aria-label="Increase ${escapeHTML(item.name)} quantity">+</button>
        </div>
        <button class="icon-button" type="button" data-action="shop" data-id="${escapeHTML(item.id)}" title="Add to shopping list" aria-label="Add ${escapeHTML(item.name)} to shopping list">↗</button>
        <button class="icon-button" type="button" data-action="remove" data-id="${escapeHTML(item.id)}" title="Remove from pantry" aria-label="Remove ${escapeHTML(item.name)} from pantry">×</button>
      </div>
    </article>`).join("");
}

function renderShopping() {
  const boughtCount = state.shopping.filter((item) => item.bought).length;
  $("#shopping-items-count").textContent = `(${state.shopping.length})`;
  $("#shopping-currency").value = currency;
  $("#shopping-price-label").textContent = `Estimated price · ${CURRENCIES[currency].label}`;
  $("#shopping-total").textContent = formatCurrency(
    state.shopping.filter((item) => !item.bought).reduce((total, item) => total + Number(item.price || 0), 0)
  );
  $("#shopping-actions").hidden = boughtCount === 0;
  $("#bought-count").textContent = `${boughtCount} ${boughtCount === 1 ? "item" : "items"} selected`;
  if (state.shopping.length === 0) {
    shoppingList.innerHTML = `<div class="empty-state"><strong>Your shopping list is clear</strong>Add a product or send something from your pantry here.</div>`;
    return;
  }
  shoppingList.innerHTML = state.shopping.map((item) => `
    <div class="shopping-row ${item.bought ? "is-bought" : ""}">
      <input class="shopping-check" type="checkbox" data-action="toggle-bought" data-id="${escapeHTML(item.id)}" aria-label="Mark ${escapeHTML(item.name)} as bought" ${item.bought ? "checked" : ""}>
      <span class="shopping-item-name">${escapeHTML(item.name)}</span>
      <span class="shopping-price-label">${formatCurrency(item.price)}</span>
      <button class="icon-button shopping-delete" type="button" data-action="delete-shopping" data-id="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name)} from shopping list">×</button>
    </div>`).join("");
}

function recipeUrgency(recipe) {
  return pantryMatches(recipe).reduce((score, match) => {
    if (!match.item) return score;
    const days = dateDifference(match.item.expiry);
    return days !== null && days >= 0 && days <= 4 ? score + (5 - days) : score;
  }, 0);
}

function recipeAvailableCount(recipe) {
  return pantryMatches(recipe).filter((match) => match.item).length;
}

function recipeMissingCount(recipe) {
  return pantryMatches(recipe).filter((match) => !match.item).length;
}

function isRecipeReady(recipe) {
  return recipeMissingCount(recipe) === 0;
}

function getRecipeCandidates() {
  return RECIPES.filter((recipe) =>
    (recipeMealFilter === "all" || recipe.mealType === recipeMealFilter) &&
    (!recipeFocus || recipe.ingredients.some((ingredient) => matchesFood(recipeFocus, ingredient))) &&
    (!readyOnly || isRecipeReady(recipe))
  ).sort(compareRecipePriority);
}

function compareRecipePriority(first, second) {
  const readyDifference = Number(isRecipeReady(second)) - Number(isRecipeReady(first));
  if (readyDifference) return readyDifference;
  const urgencyDifference = recipeUrgency(second) - recipeUrgency(first);
  if (urgencyDifference) return urgencyDifference;
  return recipeAvailableCount(second) - recipeAvailableCount(first);
}

function weightedRecipeShuffle(candidates) {
  const remaining = candidates.map((recipe, index) => ({
    recipe,
    weight: 1 + (isRecipeReady(recipe) ? 20 : 0) + recipeAvailableCount(recipe) * 1.5 + recipeUrgency(recipe) * 2 + (candidates.length - index) / candidates.length
  }));
  const shuffled = [];

  while (remaining.length) {
    const totalWeight = remaining.reduce((total, entry) => total + entry.weight, 0);
    let target = Math.random() * totalWeight;
    let selectedIndex = remaining.length - 1;
    for (let index = 0; index < remaining.length; index += 1) {
      target -= remaining[index].weight;
      if (target < 0) {
        selectedIndex = index;
        break;
      }
    }
    shuffled.push(remaining.splice(selectedIndex, 1)[0].recipe);
  }

  return shuffled;
}

function recipeBatchSignature(recipes) {
  return recipes.map((recipe) => recipe.title).sort().join("|");
}

function chooseRandomRecipeBatch(candidates, previousTitles) {
  const batchSize = Math.min(RECIPE_BATCH_SIZE, candidates.length);
  if (batchSize === 0) return [];
  if (candidates.length <= batchSize) return candidates.slice();

  const previousSignature = previousTitles.slice().sort().join("|");
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const batch = weightedRecipeShuffle(candidates).slice(0, batchSize);
    if (recipeBatchSignature(batch) !== previousSignature) return batch.sort(compareRecipePriority);
  }

  const previousSet = new Set(previousTitles);
  const fallbackBatch = candidates.filter((recipe) => previousSet.has(recipe.title)).slice(0, batchSize);
  while (fallbackBatch.length < batchSize) {
    const remaining = candidates.filter((recipe) => !fallbackBatch.some((selected) => selected.title === recipe.title));
    fallbackBatch.push(remaining[Math.floor(Math.random() * remaining.length)]);
  }
  const alternatives = candidates.filter((recipe) => !previousSet.has(recipe.title));
  if (alternatives.length && fallbackBatch.length) {
    const replacementIndex = Math.floor(Math.random() * fallbackBatch.length);
    fallbackBatch[replacementIndex] = alternatives[Math.floor(Math.random() * alternatives.length)];
  }
  return fallbackBatch.sort(compareRecipePriority);
}

function mealTypeLabel(mealType) {
  return mealType.charAt(0).toLocaleUpperCase() + mealType.slice(1);
}

function openRecipeDialog(recipeTitle) {
  const recipe = RECIPES.find((entry) => entry.title === recipeTitle);
  if (!recipe) return;

  const matches = pantryMatches(recipe);
  $("#recipe-dialog-emoji").textContent = recipe.emoji;
  $("#recipe-dialog-meal").textContent = mealTypeLabel(recipe.mealType);
  $("#recipe-dialog-title").textContent = recipe.title;
  $("#recipe-dialog-time").textContent = `${recipe.time} · ${recipe.difficulty}`;
  $("#recipe-dialog-description").textContent = recipe.description;
  $("#recipe-dialog-ingredients").innerHTML = matches.map(({ ingredient, item }) => `
    <li class="recipe-detail-ingredient ${item ? "is-available" : "is-missing"}">
      <span class="recipe-detail-status" aria-hidden="true">${item ? "✓" : "–"}</span>
      <span class="recipe-detail-ingredient-copy">
        <strong>${escapeHTML(ingredient)}</strong>
        <small>${item ? `In your pantry · ${escapeHTML(item.name)}` : "Missing from your pantry"}</small>
      </span>
      ${item ? "" : `<button class="missing-add detail-missing-add" type="button" data-action="dialog-add-missing" data-name="${escapeHTML(ingredient)}">Add to shopping list</button>`}
    </li>`).join("");
  $("#recipe-dialog-steps").innerHTML = recipe.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("");
  $("#recipe-dialog").showModal();
  $("#close-recipe-dialog").focus();
}

function renderRecipes() {
  const candidates = getRecipeCandidates();
  const validDisplayedRecipes = displayedRecipeTitles
    .map((title) => candidates.find((recipe) => recipe.title === title))
    .filter(Boolean);
  if (validDisplayedRecipes.length !== Math.min(RECIPE_BATCH_SIZE, candidates.length)) {
    displayedRecipeTitles = candidates.slice(0, RECIPE_BATCH_SIZE).map((recipe) => recipe.title);
  }
  const shownRecipes = displayedRecipeTitles
    .map((title) => candidates.find((recipe) => recipe.title === title))
    .filter(Boolean);

  $("#recipe-catalog-total").textContent = RECIPES.length;
  $("#recipe-result-count").textContent = candidates.length
    ? `Showing ${shownRecipes.length} of ${candidates.length}`
    : "No recipes to show";
  $("#refresh-recipes").disabled = candidates.length <= RECIPE_BATCH_SIZE;
  document.querySelectorAll(".meal-filter-button").forEach((button) => {
    const active = button.dataset.mealFilter === recipeMealFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  $("#ready-filter").classList.toggle("active", readyOnly);
  $("#ready-filter").setAttribute("aria-pressed", String(readyOnly));
  $("#recipe-callout").hidden = !recipeFocus;
  if (recipeFocus) $("#recipe-callout-text").textContent = `Recipes that make good use of ${recipeFocus}`;
  if (shownRecipes.length === 0) {
    const emptyHint = readyOnly
      ? "Add the missing ingredients or turn off the Ready to cook filter."
      : "Choose another meal type or clear the expiring-item filter.";
    recipeList.innerHTML = `<div class="empty-state"><strong>No recipes match these filters</strong>${emptyHint}</div>`;
    return;
  }
  recipeList.innerHTML = shownRecipes.map((recipe) => {
    const matches = pantryMatches(recipe);
    const availableCount = matches.filter((match) => match.item).length;
    const urgentCount = matches.filter((match) => match.item && dateDifference(match.item.expiry) >= 0 && dateDifference(match.item.expiry) <= 4).length;
    const missing = matches.filter((match) => !match.item);
    const badgeClass = availableCount === matches.length ? "good-match" : availableCount > 0 ? "" : "partial";
    const ingredients = matches.map((match) => {
      const urgent = match.item && dateDifference(match.item.expiry) >= 0 && dateDifference(match.item.expiry) <= 4;
      return `<span class="ingredient-pill ${match.item ? "available" : ""} ${urgent ? "urgent" : ""}">${match.item ? "✓ " : ""}${escapeHTML(match.ingredient)}</span>`;
    }).join("");
    const missingHtml = missing.length ? `<div class="missing-ingredients"><span class="missing-label">To pick up:</span>${missing.map((match) =>
      `<button class="missing-add" type="button" data-action="add-missing" data-name="${escapeHTML(match.ingredient)}">＋ ${escapeHTML(match.ingredient)}</button>`
    ).join("")}</div>` : `<div class="ready-to-cook"><span aria-hidden="true">✓</span>Ready to cook</div>`;
    const extraText = recipe.extras.map(([name, price]) => `${escapeHTML(name)} (${escapeHTML(formatCurrency(price))})`).join(" <span>·</span> ");
    return `<article class="recipe-card" tabindex="0" aria-label="View recipe details for ${escapeHTML(recipe.title)}" data-recipe-title="${escapeHTML(recipe.title)}">
      <div class="recipe-card-top"><span class="recipe-emoji" aria-hidden="true">${recipe.emoji}</span><div class="recipe-heading"><h3>${escapeHTML(recipe.title)}</h3><div class="recipe-details">${escapeHTML(recipe.time)} <span class="meta-dot">·</span> ${escapeHTML(recipe.difficulty)}</div></div><span class="meal-type-tag">${escapeHTML(mealTypeLabel(recipe.mealType))}</span><span class="recipe-match ${badgeClass}">${availableCount}/${matches.length} on hand</span></div>
      <p class="recipe-description">${escapeHTML(recipe.description)}</p>
      <div class="recipe-ingredients"><div class="recipe-ingredients-title">${urgentCount ? `USES ${urgentCount} EXPIRING ${urgentCount === 1 ? "ITEM" : "ITEMS"} · ` : ""}INGREDIENTS</div><div class="ingredient-pills">${ingredients}</div>${missingHtml}</div>
      <div class="recipe-extras"><span class="extra-star" aria-hidden="true">✦</span><span><strong>A little extra, under ${escapeHTML(formatCurrency(2))}:</strong> ${extraText}</span></div>
      <div class="recipe-card-footer"><button class="button button-secondary recipe-view-button" type="button" data-action="view-recipe">View Recipe <span aria-hidden="true">→</span></button></div>
    </article>`;
  }).join("");
}

function renderExpiring() {
  const items = expiringPantry().sort((first, second) => dateDifference(first.expiry) - dateDifference(second.expiry));
  $("#expiring-stat").textContent = items.length;
  if (items.length === 0) {
    expiringList.innerHTML = `<div class="empty-state"><strong>Nothing urgent in your kitchen</strong>Everything is looking fresh for the next four days.</div>`;
    return;
  }
  expiringList.innerHTML = items.map((item) => `
    <article class="expiring-card">
      <span class="food-icon" aria-hidden="true">${CATEGORY_ICONS[item.category] || "🥣"}</span>
      <div class="food-info"><h3 class="food-name">${escapeHTML(item.name)}</h3><div class="food-meta"><span>${escapeHTML(item.category)}</span><span class="meta-dot">·</span><span>${Number(item.quantity)} ${Number(item.quantity) === 1 ? "item" : "items"}</span></div></div>
      ${expiryBadge(item.expiry)}
      <button class="button button-secondary" type="button" data-action="recipes-for" data-name="${escapeHTML(item.name)}">Find recipes <span aria-hidden="true">→</span></button>
    </article>`).join("");
}

function renderAll() {
  renderCounts();
  renderPantrySummary();
  renderPantry();
  renderShopping();
  renderRecipes();
  renderExpiring();
}

function addShoppingItem(name, price = 0) {
  const existing = state.shopping.find((item) => !item.bought && normalized(item.name) === normalized(name));
  if (existing) {
    showToast(`${name} is already on your shopping list.`);
    return;
  }
  state.shopping.push({ id: createId(), name, price: Number(price) || 0, bought: false });
  saveData();
  renderAll();
  showToast(`${name} added to your shopping list.`);
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((view) => {
    const active = view.id === `${viewName}-view`;
    view.classList.toggle("active", active);
    view.hidden = !active;
  });
  document.querySelectorAll(".nav-link").forEach((button) => {
    const active = button.dataset.view === viewName;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function currentAccount() {
  return accounts.find((account) => account.id === activeAccountId) || null;
}

function accountInitials(username) {
  return username.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toLocaleUpperCase() || "U";
}

function renderProfileMenu() {
  const account = currentAccount();
  const profileMenu = $("#profile-menu");
  $("#profile-initials").textContent = account ? accountInitials(account.username) : "?";
  $("#profile-trigger").setAttribute("aria-label", account ? `Open profile menu for ${account.username}` : "Open profile menu");

  if (account) {
    profileMenu.innerHTML = `
      <div class="profile-menu-identity">
        <span class="profile-menu-name">${escapeHTML(account.username)}</span>
        <span class="profile-menu-email">${escapeHTML(account.email)}</span>
      </div>
      <button class="profile-menu-action" type="button" role="menuitem" data-account-action="switch">Switch account</button>
      <button class="profile-menu-action" type="button" role="menuitem" data-account-action="create">Create new account</button>
      <button class="profile-menu-action profile-menu-signout" type="button" role="menuitem" data-account-action="signout">Sign out</button>`;
  } else {
    profileMenu.innerHTML = `
      <button class="profile-menu-action" type="button" role="menuitem" data-account-action="signin">Sign in</button>
      <button class="profile-menu-action" type="button" role="menuitem" data-account-action="create">Create new account</button>`;
  }
}

function setProfileMenuOpen(isOpen) {
  $("#profile-menu").hidden = !isOpen;
  $("#profile-trigger").setAttribute("aria-expanded", String(isOpen));
}

function openAccountDialog(mode, title) {
  setProfileMenuOpen(false);
  const view = mode === "signin" ? "signin" : "create";
  const subtitle = view === "signin"
    ? (title === "Switch account" ? "Enter the details for another account." : "Welcome back to your kitchen.")
    : "Set up an account for your kitchen.";
  setAccountDialogView(view, title, subtitle);
  $("#account-dialog").showModal();
}

function setAccountDialogView(view, title, subtitle) {
  $("#sign-in-form").hidden = view !== "signin";
  $("#create-account-form").hidden = view !== "create";
  $("#reset-password-form").hidden = view !== "reset";
  if (view !== "reset") $("#reset-password-form").reset();
  $("#account-dialog-title").textContent = title;
  $("#account-dialog-subtitle").textContent = subtitle;
  $("#login-feedback").textContent = "";
  $("#create-feedback").textContent = "";
  $("#reset-password-feedback").textContent = "";
  $("#login-feedback").classList.remove("success");
  const focusSelector = view === "signin" ? "#login-identifier" : view === "create" ? "#new-username" : "#reset-identifier";
  window.setTimeout(() => $(focusSelector).focus(), 0);
}

function closeAccountDialog() {
  $("#account-dialog").close();
  $("#login-feedback").textContent = "";
  $("#create-feedback").textContent = "";
  $("#reset-password-form").reset();
  $("#reset-password-feedback").textContent = "";
  $("#login-feedback").classList.remove("success");
}

$("#profile-trigger").addEventListener("click", () => {
  setProfileMenuOpen($("#profile-menu").hidden);
});

$("#profile-menu").addEventListener("click", (event) => {
  const action = event.target.closest("[data-account-action]")?.dataset.accountAction;
  if (action === "switch") openAccountDialog("signin", "Switch account");
  if (action === "signin") openAccountDialog("signin", "Sign in");
  if (action === "create") openAccountDialog("create", "Create new account");
  if (action === "signout") {
    setProfileMenuOpen(false);
    if (!clearActiveAccount()) return;
    renderProfileMenu();
    showToast("You have signed out.");
  }
});

document.addEventListener("click", (event) => {
  if (!$("#profile-wrap").contains(event.target)) setProfileMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("#profile-menu").hidden) {
    setProfileMenuOpen(false);
    $("#profile-trigger").focus();
  }
});

$("#close-account-dialog").addEventListener("click", closeAccountDialog);
$("#account-dialog").addEventListener("click", (event) => {
  if (event.target === $("#account-dialog")) closeAccountDialog();
});

$("#show-create-from-login").addEventListener("click", () => openAccountDialog("create", "Create new account"));
$("#show-sign-in-from-create").addEventListener("click", () => openAccountDialog("signin", "Sign in"));
$("#forgot-password").addEventListener("click", () => {
  setAccountDialogView("reset", "Reset password", "Use the username or email saved with your local account.");
});
$("#show-sign-in-from-reset").addEventListener("click", () => {
  setAccountDialogView("signin", "Sign in", "Enter your updated password to continue.");
});

$("#sign-in-form").addEventListener("submit", (event) => {
  event.preventDefault();
  $("#login-feedback").classList.remove("success");
  $("#login-feedback").textContent = "";
  if (!validateForm(event.currentTarget)) return;
  const identifier = $("#login-identifier").value.trim().toLocaleLowerCase();
  const password = $("#login-password").value;
  const account = accounts.find((candidate) =>
    candidate.email.toLocaleLowerCase() === identifier || candidate.username.toLocaleLowerCase() === identifier
  );
  if (!account || account.password !== password) {
    $("#login-feedback").textContent = "Those sign-in details don't match an account. Try again.";
    return;
  }
  if (!setActiveAccount(account)) return;
  renderProfileMenu();
  closeAccountDialog();
  showToast(`Welcome back, ${account.username}.`);
});

$("#reset-password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const feedback = $("#reset-password-feedback");
  feedback.textContent = "";
  if (!validateForm(event.currentTarget)) return;

  const identifier = $("#reset-identifier").value.trim();
  const normalizedIdentifier = identifier.toLocaleLowerCase();
  const password = $("#reset-password").value;
  const confirmation = $("#reset-password-confirm").value;
  if (password !== confirmation) {
    feedback.textContent = "The passwords do not match. Please try again.";
    return;
  }
  const account = accounts.find((candidate) =>
    candidate.email.toLocaleLowerCase() === normalizedIdentifier ||
    candidate.username.toLocaleLowerCase() === normalizedIdentifier
  );
  if (!account) {
    feedback.textContent = "No account matches that username or email. Check the details and try again.";
    return;
  }

  const updatedAccounts = accounts.map((candidate) =>
    candidate.id === account.id ? { ...candidate, password } : candidate
  );
  if (!saveAccounts(updatedAccounts)) {
    feedback.textContent = "The password could not be updated. Please try again.";
    return;
  }

  setAccountDialogView("signin", "Sign in", "Enter your updated password to continue.");
  $("#login-identifier").value = identifier;
  $("#login-feedback").textContent = "Password updated successfully.";
  $("#login-feedback").classList.add("success");
});

$("#create-account-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm(event.currentTarget)) return;
  const username = $("#new-username").value.trim();
  const email = $("#new-email").value.trim();
  const password = $("#new-password").value;
  const duplicate = accounts.some((account) =>
    account.email.toLocaleLowerCase() === email.toLocaleLowerCase() ||
    account.username.toLocaleLowerCase() === username.toLocaleLowerCase()
  );
  if (duplicate) {
    $("#create-feedback").textContent = "That username or email is already in use.";
    return;
  }

  const account = { id: createId(), username, email, password };
  if (!saveAccounts([...accounts, account]) || !setActiveAccount(account)) {
    $("#create-feedback").textContent = "Your account could not be created. Please try again.";
    return;
  }
  renderProfileMenu();
  closeAccountDialog();
  showToast(`Your account is ready, ${account.username}.`);
});

$("#today-label").textContent = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(new Date());

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll(".meal-filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    recipeMealFilter = button.dataset.mealFilter;
    displayedRecipeTitles = [];
    renderRecipes();
  });
});

$("#ready-filter").addEventListener("click", () => {
  readyOnly = !readyOnly;
  displayedRecipeTitles = [];
  renderRecipes();
});

$("#refresh-recipes").addEventListener("click", () => {
  const candidates = getRecipeCandidates();
  if (candidates.length <= RECIPE_BATCH_SIZE) return;
  displayedRecipeTitles = chooseRandomRecipeBatch(candidates, displayedRecipeTitles).map((recipe) => recipe.title);
  renderRecipes();
});

$("#shopping-currency").addEventListener("change", (event) => {
  const selectedCurrency = event.currentTarget.value;
  if (!CURRENCIES[selectedCurrency]) {
    event.currentTarget.value = currency;
    return;
  }
  currency = selectedCurrency;
  saveCurrency();
  renderAll();
});

$("#pantry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateForm(form)) return;
  const formData = new FormData(form);
  state.pantry.push({
    id: createId(),
    name: String(formData.get("name")).trim(),
    quantity: Math.max(1, Number(formData.get("quantity")) || 1),
    category: CATEGORIES.includes(formData.get("category")) ? formData.get("category") : "Dry Pantry",
    expiry: String(formData.get("expiry") || "")
  });
  displayedRecipeTitles = [];
  saveData();
  renderAll();
  form.reset();
  $("#food-quantity").value = "1";
  showToast("Added to your pantry.");
});

$("#shopping-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateForm(event.currentTarget)) return;
  const name = $("#shopping-name").value.trim();
  const enteredPrice = Math.max(0, Number($("#shopping-price").value) || 0);
  const price = enteredPrice / CURRENCIES[currency].unitsPerEuro;
  if (!name) return;
  addShoppingItem(name, price);
  event.currentTarget.reset();
  $("#shopping-price").value = "0";
});

$("#pantry-search").addEventListener("input", (event) => {
  pantrySearch = event.currentTarget.value;
  renderPantry();
});

$("#category-filter").addEventListener("change", (event) => {
  categoryFilter = event.currentTarget.value;
  renderPantry();
});

pantryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const item = state.pantry.find((food) => food.id === button.dataset.id);
  if (!item) return;
  if (button.dataset.action === "increase") item.quantity = Number(item.quantity) + 1;
  if (button.dataset.action === "decrease") item.quantity = Math.max(1, Number(item.quantity) - 1);
  if (button.dataset.action === "shop") {
    addShoppingItem(item.name);
    return;
  }
  if (button.dataset.action === "remove") {
    state.pantry = state.pantry.filter((food) => food.id !== item.id);
    showToast(`${item.name} removed from your pantry.`);
  }
  displayedRecipeTitles = [];
  saveData();
  renderAll();
});

shoppingList.addEventListener("change", (event) => {
  const checkbox = event.target.closest('[data-action="toggle-bought"]');
  if (!checkbox) return;
  const item = state.shopping.find((product) => product.id === checkbox.dataset.id);
  if (!item) return;
  item.bought = checkbox.checked;
  saveData();
  renderAll();
});

shoppingList.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="delete-shopping"]');
  if (!button) return;
  state.shopping = state.shopping.filter((item) => item.id !== button.dataset.id);
  saveData();
  renderAll();
  showToast("Item removed from your shopping list.");
});

$("#move-bought").addEventListener("click", () => {
  const bought = state.shopping.filter((item) => item.bought);
  if (!bought.length) return;
  bought.forEach((product) => {
    const existing = state.pantry.find((item) => normalized(item.name) === normalized(product.name));
    if (existing) existing.quantity = Number(existing.quantity) + 1;
    else state.pantry.push({ id: createId(), name: product.name, quantity: 1, category: "Dry Pantry", expiry: "" });
  });
  state.shopping = state.shopping.filter((item) => !item.bought);
  displayedRecipeTitles = [];
  saveData();
  renderAll();
  showToast(`${bought.length} ${bought.length === 1 ? "item" : "items"} moved to your pantry.`);
});

recipeList.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action?.dataset.action === "add-missing") {
    addShoppingItem(action.dataset.name);
    return;
  }
  const card = event.target.closest(".recipe-card");
  if (card) openRecipeDialog(card.dataset.recipeTitle);
});

recipeList.addEventListener("keydown", (event) => {
  const card = event.target.closest(".recipe-card");
  if (!card || event.target !== card || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  openRecipeDialog(card.dataset.recipeTitle);
});

$("#close-recipe-dialog").addEventListener("click", () => $("#recipe-dialog").close());
$("#close-recipe-dialog-footer").addEventListener("click", () => $("#recipe-dialog").close());
$("#recipe-dialog").addEventListener("click", (event) => {
  if (event.target === $("#recipe-dialog")) $("#recipe-dialog").close();
});
$("#recipe-dialog-ingredients").addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="dialog-add-missing"]');
  if (button) addShoppingItem(button.dataset.name);
});

expiringList.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="recipes-for"]');
  if (!button) return;
  recipeFocus = button.dataset.name;
  displayedRecipeTitles = [];
  switchView("recipes");
  renderRecipes();
});

$("#clear-recipe-focus").addEventListener("click", () => {
  recipeFocus = "";
  displayedRecipeTitles = [];
  renderRecipes();
});

renderProfileMenu();
renderAll();
