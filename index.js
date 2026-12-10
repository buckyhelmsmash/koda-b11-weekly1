const readline = require("readline");

let ichibanSushiMenu = [];

const categories = [];

function buildCategories() {
  categories.length = 0;
  ichibanSushiMenu.forEach((item) => {
    if (!categories.includes(item.category)) {
      categories.push(item.category);
    }
  });
}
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

  async fetchMenu() {
    const response = await fetch(
      "https://raw.githubusercontent.com/buckyhelmsmash/koda-b11-weekly1/6d9ce04a65778e9d5833e94ce86236c9bf512a8b/menu.json",
    );
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const body = await response.json();
    return body.data;
  },

  async start() {
    try {
      ichibanSushiMenu = await this.fetchMenu();
      buildCategories();
    } catch (error) {
      console.log("[!] Could not load the menu");
      console.log(error.message);
      rl.close();
      return;
    }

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
