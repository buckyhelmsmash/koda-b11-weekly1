const readline = require("readline");

const ichibanSushiMenu = [

  { id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 2, name: "Kani Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 3, name: "Tobiko Sushi", category: "Nigiri & Inari", price: 28600 },
  { id: 4, name: "Corn Mayo Inari", category: "Nigiri & Inari", price: 28600 },
  { id: 5, name: "Chuka Wakame Sushi", category: "Nigiri & Inari", price: 33000 },
  { id: 6, name: "Japanese Salad Inari", category: "Nigiri & Inari", price: 34100 },
  { id: 7, name: "Roasted Salmon Sushi", category: "Nigiri & Inari", price: 38500 },


  { id: 8, name: "Tekka Maki", category: "Sushi Rolls", price: 36300 },
  { id: 9, name: "Fish Cake Roll", category: "Sushi Rolls", price: 38500 },
  { id: 10, name: "Chicken Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 11, name: "Dory Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 12, name: "Spicy Chicken Roll", category: "Sushi Rolls", price: 39600 },
  { id: 13, name: "Tuna Mentai Roll", category: "Sushi Rolls", price: 39600 },
  { id: 14, name: "Katsu Spicy Cheese Roll", category: "Sushi Rolls", price: 39600 },
  { id: 15, name: "Dory Spicy Cheese Roll", category: "Sushi Rolls", price: 39600 },
  { id: 16, name: "Katsu Roll", category: "Sushi Rolls", price: 40700 },
  { id: 17, name: "Spicy Namazu Kani Mayo Roll", category: "Sushi Rolls", price: 41800 },
  { id: 18, name: "Spicy Creamy Namazu Roll", category: "Sushi Rolls", price: 41800 },
  { id: 19, name: "Salmon Skin Roll", category: "Sushi Rolls", price: 47300 },
  { id: 20, name: "Salmon Roll", category: "Sushi Rolls", price: 48400 },
  { id: 21, name: "Top Gun Roll", category: "Sushi Rolls", price: 48400 },
  { id: 22, name: "Beef Teriyaki Fried Roll", category: "Sushi Rolls", price: 49500 },
  { id: 23, name: "California Roll", category: "Sushi Rolls", price: 53900 },
  { id: 24, name: "Beef Volcano Roll", category: "Sushi Rolls", price: 55000 },
  { id: 25, name: "Volcano Roll", category: "Sushi Rolls", price: 56100 },
  { id: 26, name: "Tuna Tartar Roll", category: "Sushi Rolls", price: 56100 },
  { id: 27, name: "Deep Fried Roll", category: "Sushi Rolls", price: 59400 },
  { id: 28, name: "Unagi Dragon Ball Roll", category: "Sushi Rolls", price: 62700 },
  { id: 29, name: "Salmon Kani Mayo Roll", category: "Sushi Rolls", price: 63800 },
  { id: 30, name: "Spicy Creamy Salmon Volcano Roll", category: "Sushi Rolls", price: 64900 },
  { id: 31, name: "Pizza Sushi Sausage Chicken Crunch", category: "Sushi Rolls", price: 67000 },


  { id: 32, name: "Sushi Attack Ichikuma", category: "Platters & Bundles", price: 66000 },
  { id: 33, name: "Sushi Attack Ichimura", category: "Platters & Bundles", price: 66000 },
  { id: 34, name: "Sushi Attack Nimura", category: "Platters & Bundles", price: 66000 },
  { id: 35, name: "Sushi Attack Ganbatte", category: "Platters & Bundles", price: 77000 },
  { id: 36, name: "Sushi Platter Ookiikuma 88K", category: "Platters & Bundles", price: 97000 },
  { id: 37, name: "Sushi Platter Ookiikuma Ebi", category: "Platters & Bundles", price: 99000 },
  { id: 38, name: "Sushi Platter Ookiikuma 99K", category: "Platters & Bundles", price: 109000 },
  { id: 39, name: "Sushi Platter Ookiikuma Salmon", category: "Platters & Bundles", price: 163900 },
  { id: 40, name: "Sushi Cake (Hampers)", category: "Platters & Bundles", price: 275000 },


  { id: 41, name: "Spicy Dry Ramen", category: "Ramen", price: 40700 },
  { id: 42, name: "Chicken Katsu Ramen", category: "Ramen", price: 44000 },
  { id: 43, name: "Chicken Katsu Hotplate Ramen", category: "Ramen", price: 44000 },
  { id: 44, name: "Chicken Teriyaki Ramen", category: "Ramen", price: 44000 },
  { id: 45, name: "Beef Dry Ramen", category: "Ramen", price: 44000 },
  { id: 46, name: "Beef Hotplate Ramen", category: "Ramen", price: 48400 },
  { id: 47, name: "Beef Teriyaki Ramen", category: "Ramen", price: 48400 },
  { id: 48, name: "Spicy Ramen", category: "Ramen", price: 53900 },
  { id: 49, name: "Spicy Beef Ramen With Tori Paitan", category: "Ramen", price: 53900 },
  { id: 50, name: "Chicken Curry Paitan Ramen", category: "Ramen", price: 53900 },
  { id: 51, name: "Beef Paitan Ramen", category: "Ramen", price: 53900 },


  { id: 52, name: "Ichi Mentai Don", category: "Donburi", price: 36300 },
  { id: 53, name: "Karaage Mentai Donburi", category: "Donburi", price: 36300 },
  { id: 54, name: "Omelette Curry Donburi", category: "Donburi", price: 36300 },
  { id: 56, name: "Chicken Teriyaki Donburi", category: "Donburi", price: 38500 },
  { id: 57, name: "Chicken Katsu Donburi", category: "Donburi", price: 38500 },
  { id: 58, name: "Chicken Katsu Toji Donburi", category: "Donburi", price: 38500 },
  { id: 59, name: "Chicken Katsu Curry Donburi", category: "Donburi", price: 42900 },
  { id: 60, name: "Hokkaido Dory Donburi", category: "Donburi", price: 44000 },
  { id: 61, name: "Hokkaido Chicken Donburi", category: "Donburi", price: 44000 },
  { id: 62, name: "Gyu Toji Donburi", category: "Donburi", price: 45100 },
  { id: 63, name: "Namazu Donburi", category: "Donburi", price: 45100 },
  { id: 64, name: "Hokkaido Beef Donburi", category: "Donburi", price: 48400 },


  { id: 65, name: "Chicken Yakiniku Bento", category: "Bento Sets", price: 44000 },
  { id: 66, name: "Chicken Katsu Curry Bento", category: "Bento Sets", price: 48400 },
  { id: 67, name: "Beef Teriyaki Bento", category: "Bento Sets", price: 53900 },
  { id: 68, name: "Salmon Yakiniku Bento", category: "Bento Sets", price: 56100 },


  { id: 69, name: "Skin Gyoza (Ori)", category: "Sides & Appetizers", price: 14300 },
  { id: 70, name: "Miso Soup", category: "Sides & Appetizers", price: 14300 },
  { id: 71, name: "Skin Gyoza (Nori)", category: "Sides & Appetizers", price: 17600 },
  { id: 72, name: "Skin Gyoza (Spicy)", category: "Sides & Appetizers", price: 17600 },
  { id: 73, name: "Gyoza Spicy Soup", category: "Sides & Appetizers", price: 20900 },
  { id: 74, name: "Crispy Spicy Crab Stick", category: "Sides & Appetizers", price: 28600 },
  { id: 75, name: "Agedashi Tofu", category: "Sides & Appetizers", price: 29700 },
  { id: 76, name: "Takoyaki Ori", category: "Sides & Appetizers", price: 30800 },
  { id: 77, name: "Spicy Tori Karaage", category: "Sides & Appetizers", price: 36300 },
  { id: 78, name: "Spicy Gyoza", category: "Sides & Appetizers", price: 36300 },
  { id: 79, name: "Wakame Salad", category: "Sides & Appetizers", price: 37400 },
  { id: 80, name: "Gyoza Fried", category: "Sides & Appetizers", price: 39600 },
  { id: 81, name: "Gyoza Steamed", category: "Sides & Appetizers", price: 39600 },
  { id: 82, name: "Ebi Tempura", category: "Sides & Appetizers", price: 50600 },
  { id: 83, name: "Tempura Moriawase", category: "Sides & Appetizers", price: 51700 },


  { id: 84, name: "Ocha", category: "Beverages", price: 11000 },
  { id: 85, name: "Air Mineral (330 ml)", category: "Beverages", price: 12100 },
  { id: 86, name: "Tehbotol Sosro Kotak", category: "Beverages", price: 13200 },
  { id: 87, name: "Lemon Tea", category: "Beverages", price: 15400 },
  { id: 88, name: "Lemonade", category: "Beverages", price: 15400 },
  { id: 89, name: "Orange Juice", category: "Beverages", price: 15400 },
  { id: 90, name: "Blackcurrant", category: "Beverages", price: 15400 },
  { id: 91, name: "Milo", category: "Beverages", price: 16500 },
];

const categories = [];
ichibanSushiMenu.forEach((item) => {
  if (!categories.includes(item.category)) {
    categories.push(item.category);
  }
});

let cart = [];
let transactions = [];
let message = "";

let screen = "main";
let currentCategory = null;
let pendingItem = null;
let lastTransaction = null;
let orderCount = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function clearScreen() {
  if (process.stdout.isTTY) {
    process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
  }
}

function showMessage() {
  if (message) {
    console.log(`\n${message}`);
    message = "";
  }
}

function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function parseWholeNumber(text) {
  const value = Number(text);
  return Number.isInteger(value) ? value : NaN;
}

function getCategoryItems(category) {
  return ichibanSushiMenu.filter((item) => item.category === category);
}

function getCartTotal() {
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
  });
  return total;
}

function printCategoryItems() {
  console.log(`\n--- ${currentCategory.toUpperCase()} ---`);
  getCategoryItems(currentCategory).forEach((item) => {
    console.log(`[ID: ${item.id}] ${item.name} - ${formatRupiah(item.price)}`);
  });
}

function drawMain() {
  console.log("\n========================================");
  console.log("       🍣 ICHIBAN SUSHI CLI 🍣          ");
  console.log("========================================");
  console.log("1. Menu List per Category");
  console.log("2. View Cart & Checkout");
  console.log("3. Transaction History");
  console.log("0. Exit");
  console.log("----------------------------------------");
  showMessage();
  process.stdout.write("Select option: ");
}

function drawCategories() {
  console.log("\n--- MENU CATEGORIES ---");
  categories.forEach((cat, index) => {
    console.log(`${index + 1}. ${cat}`);
  });
  console.log("0. Back to Main Menu");
  showMessage();
  process.stdout.write("\nChoose category number: ");
}

function drawItems() {
  printCategoryItems();
  console.log("\nEnter item ID to add to cart (or 0 to go back):");
  showMessage();
  process.stdout.write("> ");
}

function drawQuantity() {
  printCategoryItems();
  showMessage();
  process.stdout.write(`Quantity for ${pendingItem.name}: `);
}

function drawCart() {
  console.log("\n--- YOUR CART ---");
  if (cart.length === 0) {
    console.log("Your cart is currently empty.");
    process.stdout.write("\nPress Enter to go back... ");
    return;
  }
  cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    console.log(
      `${index + 1}. ${item.name} (${item.qty}x @ ${formatRupiah(item.price)}) = ${formatRupiah(subtotal)}`
    );
  });
  console.log("----------------------------------------");
  console.log(`TOTAL: ${formatRupiah(getCartTotal())}`);
  showMessage();
  console.log("\n1. Checkout");
  console.log("2. Remove Item");
  console.log("3. Clear Cart");
  console.log("0. Back to Main Menu");
  process.stdout.write("> ");
}

function drawRemove() {
  console.log("\n--- YOUR CART ---");
  cart.forEach((item, index) => {
    console.log(`${index + 1}. ${item.name} (${item.qty}x)`);
  });
  showMessage();
  process.stdout.write("Enter item number to remove (0 to cancel): ");
}

function drawCustomer() {
  console.log("\n--- YOUR CART ---");
  console.log(`TOTAL: ${formatRupiah(getCartTotal())}`);
  process.stdout.write("Enter customer name: ");
}

function drawHistory() {
  console.log("\n--- TRANSACTION HISTORY (SESSION) ---");
  if (transactions.length === 0) {
    console.log("No transactions recorded yet in this session.");
  } else {
    transactions.forEach((trx, index) => {
      console.log(`\n#${index + 1} | ${trx.id} | ${trx.date} | Customer: ${trx.customer}`);
      trx.items.forEach((item) => {
        console.log(`   - ${item.name} (${item.qty}x) : ${formatRupiah(item.price * item.qty)}`);
      });
      console.log(`   Total Paid: ${formatRupiah(trx.total)}`);
    });
  }
  process.stdout.write("\nPress Enter to go back... ");
}

function drawReceipt() {
  console.log("\n========================================");
  console.log("          PAYMENT SUCCESSFUL!           ");
  console.log(`Order ID : ${lastTransaction.id}`);
  console.log(`Customer : ${lastTransaction.customer}`);
  console.log(`Total    : ${formatRupiah(lastTransaction.total)}`);
  console.log("========================================");
  process.stdout.write("\nPress Enter to continue... ");
}

function draw() {
  if (screen === null) return;
  clearScreen();
  switch (screen) {
    case "main":
      drawMain();
      break;
    case "categories":
      drawCategories();
      break;
    case "items":
      drawItems();
      break;
    case "quantity":
      drawQuantity();
      break;
    case "cart":
      drawCart();
      break;
    case "remove":
      drawRemove();
      break;
    case "customer":
      drawCustomer();
      break;
    case "history":
      drawHistory();
      break;
    case "receipt":
      drawReceipt();
      break;
  }
}

function addToCart(item, qty) {
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: qty,
    });
  }
  message = `[+] Added ${qty}x ${item.name} to cart.`;
}

function handleMain(answer) {
  switch (answer) {
    case "1":
      screen = "categories";
      break;
    case "2":
      screen = "cart";
      break;
    case "3":
      screen = "history";
      break;
    case "0":
      console.log("\nArigatou gozaimasu! Goodbye!");
      screen = null;
      rl.close();
      break;
    default:
      message = "[!] Invalid option. Please choose 0-3.";
  }
}

function handleCategories(answer) {
  if (answer === "0") {
    screen = "main";
    return;
  }
  const catIndex = parseWholeNumber(answer) - 1;
  if (catIndex >= 0 && catIndex < categories.length) {
    currentCategory = categories[catIndex];
    screen = "items";
  } else {
    message = "[!] Invalid category number.";
  }
}

function handleItems(answer) {
  if (answer === "0") {
    screen = "categories";
    return;
  }
  const selectedItem = getCategoryItems(currentCategory).find(
    (item) => item.id === parseWholeNumber(answer)
  );
  if (!selectedItem) {
    message = "[!] Item ID not found in this category.";
  } else {
    pendingItem = selectedItem;
    screen = "quantity";
  }
}

function handleQuantity(answer) {
  const qty = parseWholeNumber(answer);
  if (isNaN(qty) || qty <= 0) {
    message = "[!] Quantity must be a positive number.";
  } else {
    addToCart(pendingItem, qty);
    screen = "items";
  }
}

function handleCart(answer) {
  if (cart.length === 0) {
    screen = "main";
    return;
  }
  switch (answer) {
    case "0":
      screen = "main";
      break;
    case "1":
      screen = "customer";
      break;
    case "2":
      screen = "remove";
      break;
    case "3":
      cart = [];
      message = "[-] Cart cleared.";
      screen = "main";
      break;
    default:
      message = "[!] Invalid option.";
  }
}

function handleRemove(answer) {
  if (answer === "0") {
    screen = "cart";
    return;
  }
  const idx = parseWholeNumber(answer) - 1;
  if (idx >= 0 && idx < cart.length) {
    const removed = cart.splice(idx, 1)[0];
    message = `[-] Removed ${removed.name} from cart.`;
  } else {
    message = "[!] Invalid item number.";
  }
  screen = "cart";
}

function handleCustomer(answer) {
  orderCount += 1;
  lastTransaction = {
    id: `TRX-${String(orderCount).padStart(3, "0")}`,
    customer: answer || "Guest",
    date: new Date().toLocaleString("id-ID"),
    items: [...cart],
    total: getCartTotal(),
  };
  transactions.push(lastTransaction);
  cart = [];
  screen = "receipt";
}

function handleHistory() {
  screen = "main";
}

function handleReceipt() {
  screen = "main";
}

rl.on("line", (input) => {
  const answer = input.trim();

  switch (screen) {
    case "main":
      handleMain(answer);
      break;
    case "categories":
      handleCategories(answer);
      break;
    case "items":
      handleItems(answer);
      break;
    case "quantity":
      handleQuantity(answer);
      break;
    case "cart":
      handleCart(answer);
      break;
    case "remove":
      handleRemove(answer);
      break;
    case "customer":
      handleCustomer(answer);
      break;
    case "history":
      handleHistory(answer);
      break;
    case "receipt":
      handleReceipt(answer);
      break;
  }

  draw();
});

draw();
