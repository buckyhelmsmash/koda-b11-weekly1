import { input, number, select, Separator } from "@inquirer/prompts";
import cliSpinners from "cli-spinners";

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

  async showLoading(
    message = "Processing...",
    durationMs,
    spinnerName = "fish",
  ) {
    const spinner = cliSpinners[spinnerName];
    const endAt = Date.now() + durationMs;

    if (!process.stdout.isTTY) {
      await this.sleep(durationMs);
      return;
    }

    let frame = 0;
    while (Date.now() < endAt) {
      const mark = spinner.frames[frame % spinner.frames.length];
      process.stdout.write(`\r${mark} ${message}`);
      frame += 1;
      await this.sleep(spinner.interval);
    }
    process.stdout.write("\r\x1b[K");
  },
};

const app = {
  cart: [],
  transactions: [],
  message: "",
  backToMain: false,
  menu: [],
  categories: [],

  buildCategories() {
    this.categories = [];
    this.menu.forEach((item) => {
      if (!this.categories.includes(item.category)) {
        this.categories.push(item.category);
      }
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

  printHeader() {
    console.log("\n========================================");
    console.log("       🍣 ICHIBAN SUSHI CLI 🍣          ");
    console.log("========================================");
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
    this.clearScreen();

    try {
      const [menu] = await Promise.all([
        this.fetchMenu(),
        my.showLoading("Loading Menu", 1500),
      ]);
      this.menu = menu;
      this.buildCategories();
    } catch (error) {
      process.stdout.write("\x1b[K\n");
      console.log("[!] Could not load the menu");
      console.log(error.message);
      await my.sleep(1500);
      return;
    }
    this.clearScreen();
    console.log("[+] Menu loaded successfully.");
    await my.sleep(500);
    await my.showLoading("Staring Ichiban Sushi Menu Order App", 1500);
    await my.sleep(500);

    let running = true;
    while (running) {
      this.clearScreen();
      this.printHeader();
      this.showMessage();

      const choice = await select({
        message: "Select option",
        choices: [
          { value: "menu", name: "Menu List per Category" },
          { value: "cart", name: "View Cart & Checkout" },
          { value: "history", name: "Transaction History" },
          { value: "exit", name: "Exit" },
        ],
      });

      if (choice === "exit") {
        console.log("\nArigatou gozaimasu! Goodbye!");
        running = false;
      } else if (choice === "menu") {
        await this.showCategories();
      } else if (choice === "cart") {
        await this.showCart();
      } else if (choice === "history") {
        await this.showTransactionHistory();
      }
    }
  },

  async showCategories() {
    let running = true;
    while (running) {
      this.clearScreen();
      this.printHeader();
      this.showMessage();

      const category = await select({
        message: "Choose a category",
        loop: false,
        pageSize: this.categories.length + 2,
        choices: [
          ...this.categories.map((cat) => ({ value: cat, name: cat })),
          new Separator(),
          { value: "__back__", name: "Back to Main Menu" },
        ],
      });

      if (category === "__back__") {
        running = false;
      } else {
        await this.showItemsByCategory(category);
        if (this.backToMain) {
          this.backToMain = false;
          running = false;
        }
      }
    }
  },

  async showItemsByCategory(category) {
    const items = this.menu.filter((item) => item.category === category);
    let running = true;

    while (running) {
      this.clearScreen();
      console.log(`\n--- ${category.toUpperCase()} ---`);
      this.showMessage();

      const itemId = await select({
        message: "Choose an item to add to cart",
        loop: false,
        pageSize: items.length + 3,
        choices: [
          ...items.map((item) => ({
            value: item.id,
            name: `${item.name} - ${this.formatRupiah(item.price)}`,
          })),
          new Separator(),
          { value: null, name: "Back to Categories" },
          { value: -1, name: "Back to Main Menu" },
        ],
      });

      if (itemId === null) {
        running = false;
      } else if (itemId === -1) {
        this.backToMain = true;
        running = false;
      } else {
        await this.askQuantityAndAdd(itemId, items);
      }
    }
  },

  async askQuantityAndAdd(itemId, items) {
    const selectedItem = items.find((item) => item.id === itemId);
    if (!selectedItem) {
      return;
    }

    const qty = await number({
      message: `Quantity for ${selectedItem.name}`,
      min: 1,
      step: 1,
      required: true,
    });

    this.addToCart(selectedItem, qty);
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
    let running = true;
    while (running) {
      this.clearScreen();
      console.log("\n--- YOUR CART ---");
      if (this.cart.length === 0) {
        console.log("Your cart is currently empty.");
        await input({ message: "Press Enter to go back" });
        return;
      }

      this.cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        console.log(
          `${index + 1}. ${item.name} (${item.qty}x @ ${this.formatRupiah(item.price)}) = ${this.formatRupiah(subtotal)}`,
        );
      });

      console.log("----------------------------------------");
      console.log(`TOTAL: ${this.formatRupiah(this.getCartTotal())}`);
      this.showMessage();

      const choice = await select({
        message: "Cart actions",
        choices: [
          { value: "checkout", name: "Checkout" },
          { value: "remove", name: "Remove Item" },
          { value: "clear", name: "Clear Cart" },
          new Separator(),
          { value: "back", name: "Back to Main Menu" },
        ],
      });

      if (choice === "back") {
        running = false;
      } else if (choice === "checkout") {
        const paid = await this.checkout(this.getCartTotal());
        if (paid) running = false;
      } else if (choice === "remove") {
        await this.removeItemFromCart();
      } else if (choice === "clear") {
        this.cart = [];
        this.message = "[-] Cart cleared.";
        running = false;
      }
    }
  },

  async removeItemFromCart() {
    if (this.cart.length === 0) {
      return;
    }

    const choice = await select({
      message: "Choose an item to remove",
      choices: [
        ...this.cart.map((item, index) => ({
          value: index,
          name: `${index + 1}. ${item.name} (${item.qty}x)`,
        })),
        new Separator(),
        { value: -1, name: "Cancel" },
      ],
    });

    if (choice === -1) {
      this.message = "[-] Remove cancelled.";
      return;
    }

    const removed = this.cart.splice(choice, 1)[0];
    this.message = `[-] Removed ${removed.name} from cart.`;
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

  async printReceipt(lines) {
    let printed = false;
    let attempt = 0;

    while (!printed) {
      attempt += 1;
      this.clearScreen();
      await my.showLoading("Printing receipt", 100 + attempt * 200, "dots");

      try {
        my.printGacha(lines, attempt);
        printed = true;
      } catch (error) {
        console.log("========================================");
        console.log("          RECEIPT NOT PRINTED           ");
        console.log(`Attempt ${attempt} failed. The printer ink is empty.`);
        console.log("========================================");
        await input({ message: "Press Enter to retry" });
      }
    }

    await input({ message: "Press Enter to continue" });
  },

  async checkout(total) {
    let customerName = "";

    try {
      customerName = await input({
        message: "Enter customer name (C to cancel)",
      });
    } catch (error) {
      return false;
    }

    if (customerName && customerName.toUpperCase() === "C") {
      this.message = "[-] Checkout cancelled.";
      return false;
    }

    let paid = false;

    await this.validateCart()
      .then(async () => {
        const transaction = {
          id: `TRX-${Date.now().toString().slice(-5)}`,
          customer: customerName || "Guest",
          date: new Date().toLocaleString("id-ID"),
          items: [...this.cart],
          total: total,
        };

        this.transactions.push(transaction);
        this.cart = [];

        const lines = [
          "========================================",
          "          PAYMENT SUCCESSFUL!           ",
          `Order ID : ${transaction.id}`,
          `Customer : ${transaction.customer}`,
          `Total    : ${this.formatRupiah(transaction.total)}`,
          "========================================",
        ];

        await this.printReceipt(lines);
        paid = true;
      })
      .catch((error) => {
        this.message = `[!] Checkout failed: ${error.message}`;
      });

    return paid;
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

    await input({ message: "Press Enter to go back" });
  },
};

app.start();
