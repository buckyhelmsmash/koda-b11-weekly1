import my from "./src/utils/my.js";
import { clearScreen } from "./src/utils/terminal.js";
import { loadMenu } from "./src/state/menu.js";
import { mainScreen } from "./src/screens/main.js";
import { categoriesScreen } from "./src/screens/categories.js";
import { itemsScreen } from "./src/screens/items.js";
import { cartScreen, removeScreen } from "./src/screens/cart.js";
import { checkoutScreen } from "./src/screens/checkout.js";
import { historyScreen } from "./src/screens/history.js";

const screens = {
  main: mainScreen,
  categories: categoriesScreen,
  items: itemsScreen,
  cart: cartScreen,
  remove: removeScreen,
  checkout: checkoutScreen,
  history: historyScreen,
};

async function start() {
  clearScreen();

  try {
    await Promise.all([loadMenu(), my.showLoading("Loading Menu", 1500)]);
  } catch (error) {
    process.stdout.write("\x1b[K\n");
    console.log("[!] Could not load the menu");
    console.log(error.message);
    await my.sleep(1500);
    return;
  }

  console.log("[+] Menu loaded successfully.");
  await my.sleep(500);

  let next = {
    screen: "main",
    data: {},
    message: "",
  };

  while (next.screen !== "exit") {
    next = await screens[next.screen]({ ...next.data, message: next.message });
  }
}

start();
