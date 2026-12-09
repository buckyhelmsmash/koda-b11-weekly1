const readline = require("readline");

const ichibanSushiMenu = [
  { id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 2, name: "Kani Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 3, name: "Tobiko Sushi", category: "Nigiri & Inari", price: 28600 },
  { id: 4, name: "Corn Mayo Inari", category: "Nigiri & Inari", price: 28600 },
  {
    id: 5,
    name: "Chuka Wakame Sushi",
    category: "Nigiri & Inari",
    price: 33000,
  },
  {
    id: 6,
    name: "Japanese Salad Inari",
    category: "Nigiri & Inari",
    price: 34100,
  },
  {
    id: 7,
    name: "Roasted Salmon Sushi",
    category: "Nigiri & Inari",
    price: 38500,
  },

  { id: 8, name: "Tekka Maki", category: "Sushi Rolls", price: 36300 },
  { id: 9, name: "Fish Cake Roll", category: "Sushi Rolls", price: 38500 },
  {
    id: 10,
    name: "Chicken Mentai Roll",
    category: "Sushi Rolls",
    price: 38500,
  },
  { id: 11, name: "Dory Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 12, name: "Spicy Chicken Roll", category: "Sushi Rolls", price: 39600 },
  { id: 13, name: "Tuna Mentai Roll", category: "Sushi Rolls", price: 39600 },
  {
    id: 14,
    name: "Katsu Spicy Cheese Roll",
    category: "Sushi Rolls",
    price: 39600,
  },
  {
    id: 15,
    name: "Dory Spicy Cheese Roll",
    category: "Sushi Rolls",
    price: 39600,
  },
  { id: 16, name: "Katsu Roll", category: "Sushi Rolls", price: 40700 },
  {
    id: 17,
    name: "Spicy Namazu Kani Mayo Roll",
    category: "Sushi Rolls",
    price: 41800,
  },
  {
    id: 18,
    name: "Spicy Creamy Namazu Roll",
    category: "Sushi Rolls",
    price: 41800,
  },
  { id: 19, name: "Salmon Skin Roll", category: "Sushi Rolls", price: 47300 },
  { id: 20, name: "Salmon Roll", category: "Sushi Rolls", price: 48400 },
  { id: 21, name: "Top Gun Roll", category: "Sushi Rolls", price: 48400 },
  {
    id: 22,
    name: "Beef Teriyaki Fried Roll",
    category: "Sushi Rolls",
    price: 49500,
  },
  { id: 23, name: "California Roll", category: "Sushi Rolls", price: 53900 },
  { id: 24, name: "Beef Volcano Roll", category: "Sushi Rolls", price: 55000 },
  { id: 25, name: "Volcano Roll", category: "Sushi Rolls", price: 56100 },
  { id: 26, name: "Tuna Tartar Roll", category: "Sushi Rolls", price: 56100 },
  { id: 27, name: "Deep Fried Roll", category: "Sushi Rolls", price: 59400 },
  {
    id: 28,
    name: "Unagi Dragon Ball Roll",
    category: "Sushi Rolls",
    price: 62700,
  },
  {
    id: 29,
    name: "Salmon Kani Mayo Roll",
    category: "Sushi Rolls",
    price: 63800,
  },
  {
    id: 30,
    name: "Spicy Creamy Salmon Volcano Roll",
    category: "Sushi Rolls",
    price: 64900,
  },
  {
    id: 31,
    name: "Pizza Sushi Sausage Chicken Crunch",
    category: "Sushi Rolls",
    price: 67000,
  },

  {
    id: 32,
    name: "Sushi Attack Ichikuma",
    category: "Platters & Bundles",
    price: 66000,
  },
  {
    id: 33,
    name: "Sushi Attack Ichimura",
    category: "Platters & Bundles",
    price: 66000,
  },
  {
    id: 34,
    name: "Sushi Attack Nimura",
    category: "Platters & Bundles",
    price: 66000,
  },
  {
    id: 35,
    name: "Sushi Attack Ganbatte",
    category: "Platters & Bundles",
    price: 77000,
  },
  {
    id: 36,
    name: "Sushi Platter Ookiikuma 88K",
    category: "Platters & Bundles",
    price: 97000,
  },
  {
    id: 37,
    name: "Sushi Platter Ookiikuma Ebi",
    category: "Platters & Bundles",
    price: 99000,
  },
  {
    id: 38,
    name: "Sushi Platter Ookiikuma 99K",
    category: "Platters & Bundles",
    price: 109000,
  },
  {
    id: 39,
    name: "Sushi Platter Ookiikuma Salmon",
    category: "Platters & Bundles",
    price: 163900,
  },
  {
    id: 40,
    name: "Sushi Cake (Hampers)",
    category: "Platters & Bundles",
    price: 275000,
  },

  { id: 41, name: "Spicy Dry Ramen", category: "Ramen", price: 40700 },
  { id: 42, name: "Chicken Katsu Ramen", category: "Ramen", price: 44000 },
  {
    id: 43,
    name: "Chicken Katsu Hotplate Ramen",
    category: "Ramen",
    price: 44000,
  },
  { id: 44, name: "Chicken Teriyaki Ramen", category: "Ramen", price: 44000 },
  { id: 45, name: "Beef Dry Ramen", category: "Ramen", price: 44000 },
  { id: 46, name: "Beef Hotplate Ramen", category: "Ramen", price: 48400 },
  { id: 47, name: "Beef Teriyaki Ramen", category: "Ramen", price: 48400 },
  { id: 48, name: "Spicy Ramen", category: "Ramen", price: 53900 },
  {
    id: 49,
    name: "Spicy Beef Ramen With Tori Paitan",
    category: "Ramen",
    price: 53900,
  },
  {
    id: 50,
    name: "Chicken Curry Paitan Ramen",
    category: "Ramen",
    price: 53900,
  },
  { id: 51, name: "Beef Paitan Ramen", category: "Ramen", price: 53900 },

  { id: 52, name: "Ichi Mentai Don", category: "Donburi", price: 36300 },
  { id: 53, name: "Karaage Mentai Donburi", category: "Donburi", price: 36300 },
  { id: 54, name: "Omelette Curry Donburi", category: "Donburi", price: 36300 },
  {
    id: 56,
    name: "Chicken Teriyaki Donburi",
    category: "Donburi",
    price: 38500,
  },
  { id: 57, name: "Chicken Katsu Donburi", category: "Donburi", price: 38500 },
  {
    id: 58,
    name: "Chicken Katsu Toji Donburi",
    category: "Donburi",
    price: 38500,
  },
  {
    id: 59,
    name: "Chicken Katsu Curry Donburi",
    category: "Donburi",
    price: 42900,
  },
  { id: 60, name: "Hokkaido Dory Donburi", category: "Donburi", price: 44000 },
  {
    id: 61,
    name: "Hokkaido Chicken Donburi",
    category: "Donburi",
    price: 44000,
  },
  { id: 62, name: "Gyu Toji Donburi", category: "Donburi", price: 45100 },
  { id: 63, name: "Namazu Donburi", category: "Donburi", price: 45100 },
  { id: 64, name: "Hokkaido Beef Donburi", category: "Donburi", price: 48400 },

  {
    id: 65,
    name: "Chicken Yakiniku Bento",
    category: "Bento Sets",
    price: 44000,
  },
  {
    id: 66,
    name: "Chicken Katsu Curry Bento",
    category: "Bento Sets",
    price: 48400,
  },
  { id: 67, name: "Beef Teriyaki Bento", category: "Bento Sets", price: 53900 },
  {
    id: 68,
    name: "Salmon Yakiniku Bento",
    category: "Bento Sets",
    price: 56100,
  },

  {
    id: 69,
    name: "Skin Gyoza (Ori)",
    category: "Sides & Appetizers",
    price: 14300,
  },
  { id: 70, name: "Miso Soup", category: "Sides & Appetizers", price: 14300 },
  {
    id: 71,
    name: "Skin Gyoza (Nori)",
    category: "Sides & Appetizers",
    price: 17600,
  },
  {
    id: 72,
    name: "Skin Gyoza (Spicy)",
    category: "Sides & Appetizers",
    price: 17600,
  },
  {
    id: 73,
    name: "Gyoza Spicy Soup",
    category: "Sides & Appetizers",
    price: 20900,
  },
  {
    id: 74,
    name: "Crispy Spicy Crab Stick",
    category: "Sides & Appetizers",
    price: 28600,
  },
  {
    id: 75,
    name: "Agedashi Tofu",
    category: "Sides & Appetizers",
    price: 29700,
  },
  {
    id: 76,
    name: "Takoyaki Ori",
    category: "Sides & Appetizers",
    price: 30800,
  },
  {
    id: 77,
    name: "Spicy Tori Karaage",
    category: "Sides & Appetizers",
    price: 36300,
  },
  { id: 78, name: "Spicy Gyoza", category: "Sides & Appetizers", price: 36300 },
  {
    id: 79,
    name: "Wakame Salad",
    category: "Sides & Appetizers",
    price: 37400,
  },
  { id: 80, name: "Gyoza Fried", category: "Sides & Appetizers", price: 39600 },
  {
    id: 81,
    name: "Gyoza Steamed",
    category: "Sides & Appetizers",
    price: 39600,
  },
  { id: 82, name: "Ebi Tempura", category: "Sides & Appetizers", price: 50600 },
  {
    id: 83,
    name: "Tempura Moriawase",
    category: "Sides & Appetizers",
    price: 51700,
  },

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
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const my = {
  trim(text) {
    if (typeof text !== "string") {
      throw new TypeError("my.trim expects a string");
    }
    let start = 0;
    let end = text.length - 1;
    while (start <= end && text[start] === " ") {
      start += 1;
    }
    while (end >= start && text[end] === " ") {
      end -= 1;
    }
    let result = "";
    for (let i = start; i <= end; i++) {
      result += text[i];
    }
    return result;
  },

  each(list, callback) {
    for (let i = 0; i < list.length; i++) {
      callback(list[i], i);
    }
  },

  printGacha(lines, attempt) {
    if (attempt < 4 && Math.random() >= 0.2) {
      throw new Error("Printer ink is empty.");
    }
    for (let i = 0; i < lines.length; i++) {
      console.log(lines[i]);
    }
  },

  sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  async showLoading(durationMs) {
    if (!process.stdout.isTTY) {
      await this.sleep(durationMs);
      return;
    }

    const width = 20;
    const step = 50;
    for (let elapsed = 0; elapsed <= durationMs; elapsed += step) {
      const filled = Math.round((elapsed / durationMs) * width);
      const bar = "#".repeat(filled) + "-".repeat(width - filled);
      process.stdout.write(`\rPrinting receipt [${bar}]`);
      await this.sleep(step);
    }
    process.stdout.write("\x1b[K");
  },
};

const app = {
  cart: [],
  transactions: [],
  message: "",
  backToMain: false,

  ask(question) {
    return new Promise((resolve) => {
      rl.question(question, (answer) => resolve(my.trim(answer)));
    });
  },

  clearScreen() {
    if (process.stdout.isTTY) {
      process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
    }
  },

  showMessage() {
    if (this.message) {
      console.log(`\n${this.message}`);
      this.message = "";
    }
  },

  formatRupiah(amount) {
    return `Rp ${amount.toLocaleString("id-ID")}`;
  },

  isValidCartItem(item) {
    return (
      typeof item === "object" &&
      typeof item.id === "number" &&
      typeof item.name === "string" &&
      typeof item.price === "number" &&
      typeof item.qty === "number"
    );
  },

  getCartTotal() {
    let total = 0;
    for (let i = 0; i < this.cart.length; i++) {
      total += this.cart[i].price * this.cart[i].qty;
    }
    return total;
  },

  showNavigation(...options) {
    console.log("----------------------------------------");
    options.forEach((option) => console.log(option));
  },

  async start() {
    while (true) {
      this.clearScreen();
      console.log("\n========================================");
      console.log("       🍣 ICHIBAN SUSHI CLI 🍣          ");
      console.log("========================================");
      console.log("1. Menu List per Category");
      console.log("2. View Cart & Checkout");
      console.log("3. Transaction History");
      console.log("0. Exit");
      console.log("----------------------------------------");
      this.showMessage();

      const choice = await this.ask("Select option: ");

      switch (choice) {
        case "1":
          await this.showCategories();
          break;
        case "2":
          await this.showCart();
          break;
        case "3":
          await this.showTransactionHistory();
          break;
        case "0":
          console.log("\nArigatou gozaimasu! Goodbye!");
          rl.close();
          return;
        default:
          this.message = "[!] Invalid option. Please choose 0-3.";
      }
    }
  },

  async showCategories() {
    while (true) {
      this.clearScreen();
      console.log("\n--- MENU CATEGORIES ---");
      my.each(categories, (cat, index) => {
        console.log(`${index + 1}. ${cat}`);
      });
      this.showNavigation("B. Back", "M. Back to Main Menu");
      this.showMessage();

      const input = await this.ask("\nChoose category number: ");
      const command = input.toUpperCase();
      if (command === "B" || command === "M") return;

      const catIndex = parseInt(input, 10) - 1;
      if (catIndex >= 0 && catIndex < categories.length) {
        await this.showItemsByCategory(categories[catIndex]);
        if (this.backToMain) {
          this.backToMain = false;
          return;
        }
      } else {
        this.message = "[!] Invalid category number.";
      }
    }
  },

  async showItemsByCategory(category) {
    const items = ichibanSushiMenu.filter((item) => item.category === category);

    while (true) {
      this.clearScreen();
      console.log(`\n--- ${category.toUpperCase()} ---`);
      items.forEach((item) => {
        const { name, price } = item;
        console.log(`[ID: ${item.id}] ${name} - ${this.formatRupiah(price)}`);
      });
      console.log("\nEnter item ID to add to cart");
      this.showNavigation("B. Back to Categories", "M. Back to Main Menu");
      this.showMessage();

      const input = await this.ask("> ");
      const command = input.toUpperCase();
      if (command === "B") return;
      if (command === "M") {
        this.backToMain = true;
        return;
      }

      const itemId = parseInt(input, 10);
      const selectedItem = items.find((item) => item.id === itemId);

      if (!selectedItem) {
        this.message = "[!] Item ID not found in this category.";
        continue;
      }

      const qtyInput = await this.ask(
        `Quantity for ${selectedItem.name} (C to cancel): `,
      );

      if (qtyInput.toUpperCase() === "C") {
        this.message = "[-] Add to cart cancelled.";
        continue;
      }

      const qty = parseInt(qtyInput, 10);

      if (isNaN(qty) || qty <= 0) {
        this.message = "[!] Quantity must be a positive number.";
        continue;
      }

      this.addToCart(selectedItem, qty);
    }
  },

  addToCart(item, qty) {
    const existing = this.cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: qty,
      });
    }
    this.message = `[+] Added ${qty}x ${item.name} to cart.`;
  },

  async showCart() {
    while (true) {
      this.clearScreen();
      console.log("\n--- YOUR CART ---");
      if (this.cart.length === 0) {
        console.log("Your cart is currently empty.");
        await this.ask("\nPress Enter to go back...");
        return;
      }

      let grandTotal = 0;
      this.cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        grandTotal += subtotal;
        console.log(
          `${index + 1}. ${item.name} (${item.qty}x @ ${this.formatRupiah(item.price)}) = ${this.formatRupiah(subtotal)}`,
        );
      });

      const [firstItem] = this.cart;
      if (firstItem) {
        console.log(`First item: ${firstItem.name} (${firstItem.qty}x)`);
      }

      console.log("----------------------------------------");
      console.log(`TOTAL: ${this.formatRupiah(this.getCartTotal())}`);
      this.showMessage();
      console.log("\n1. Checkout");
      console.log("2. Remove Item");
      console.log("3. Clear Cart");
      this.showNavigation("B. Back", "M. Back to Main Menu");

      const choice = await this.ask("> ");

      if (choice.toUpperCase() === "B" || choice.toUpperCase() === "M") return;

      if (choice === "1") {
        const paid = await this.checkout(this.getCartTotal());
        if (paid) return;
      } else if (choice === "2") {
        const idxInput = await this.ask("Enter item number to remove: ");
        const idx = parseInt(idxInput, 10) - 1;
        if (idx >= 0 && idx < this.cart.length) {
          const removed = this.cart.splice(idx, 1)[0];
          this.message = `[-] Removed ${removed.name} from cart.`;
        } else {
          this.message = "[!] Invalid item number.";
        }
      } else if (choice === "3") {
        this.cart = [];
        this.message = "[-] Cart cleared.";
        return;
      } else {
        this.message = "[!] Invalid option.";
      }
    }
  },

  validateCart() {
    for (let i = 0; i < this.cart.length; i++) {
      if (!this.isValidCartItem(this.cart[i])) {
        return Promise.reject(
          new Error(`Item at position ${i + 1} is not valid.`),
        );
      }
    }
    return Promise.resolve();
  },

  async printReceipt(transaction) {
    const lines = [
      "\n========================================",
      "          PAYMENT SUCCESSFUL!           ",
      `Order ID : ${transaction.id}`,
      `Customer : ${transaction.customer}`,
      `Total    : ${this.formatRupiah(transaction.total)}`,
      "========================================",
    ];

    let printed = false;
    let attempt = 0;
    while (!printed) {
      attempt += 1;
      this.clearScreen();
      await my.showLoading(100 + attempt * 200);
      try {
        my.printGacha(lines, attempt);
        printed = true;
      } catch (error) {
        console.log("\n========================================");
        console.log("          RECEIPT NOT PRINTED          ");
        console.log(`Order ID : ${transaction.id}`);
        console.log(`Attempt ${attempt} failed. The printer ink is empty.`);
        console.log("========================================");
        await this.ask("\nPress Enter to try again...");
      }
    }
  },

  async checkout(total) {
    return this.ask("Enter customer name (C to cancel): ")
      .then((customerName) => {
        if (customerName.toUpperCase() === "C") {
          this.message = "[-] Checkout cancelled.";
          return false;
        }

        return this.validateCart().then(async () => {
          const transaction = {
            id: `TRX-${Date.now().toString().slice(-5)}`,
            customer: customerName || "Guest",
            date: new Date().toLocaleString("id-ID"),
            items: [...this.cart],
            total: total,
          };

          this.transactions.push(transaction);
          this.cart = [];

          this.clearScreen();
          await this.printReceipt(transaction);

          return this.ask("\nPress Enter to continue...").then(() => true);
        });
      })
      .catch((error) => {
        if (error instanceof Error) {
          this.message = `[!] Checkout failed: ${error.message}`;
        } else {
          this.message = "[!] Checkout failed.";
        }
        return false;
      });
  },

  async showTransactionHistory() {
    this.clearScreen();
    console.log("\n--- TRANSACTION HISTORY (SESSION) ---");
    if (this.transactions.length === 0) {
      console.log("No transactions recorded yet in this session.");
    } else {
      this.transactions.forEach((trx, index) => {
        console.log(
          `\n#${index + 1} | ${trx.id} | ${trx.date} | Customer: ${trx.customer}`,
        );
        trx.items.forEach((item) => {
          console.log(
            `   - ${item.name} (${item.qty}x) : ${this.formatRupiah(item.price * item.qty)}`,
          );
        });
        console.log(`   Total Paid: ${this.formatRupiah(trx.total)}`);
      });
    }
    this.showNavigation("B. Back", "M. Back to Main Menu");
    let answer = "";
    while (answer !== "B" && answer !== "M") {
      answer = (await this.ask("> ")).toUpperCase();
    }
  },
};

app.start();
