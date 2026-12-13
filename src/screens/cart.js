import { select, input, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { getCartTotal, clearCart, removeCartItemAt } from "../state/cart.js";
import { clearScreen } from "../utils/terminal.js";
import { formatRupiah } from "../utils/format.js";

export async function cartScreen(data) {
  clearScreen();
  console.log("\n--- YOUR CART ---");

  if (state.cart.length === 0) {
    console.log("Your cart is currently empty.");
    await input({ message: "Press Enter to go back" });
    return { screen: "main", data: {} };
  }

  state.cart.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    console.log(
      `${index + 1}. ${item.name} (${item.qty}x @ ${formatRupiah(item.price)}) = ${formatRupiah(subtotal)}`,
    );
  });

  console.log("----------------------------------------");
  console.log(`TOTAL: ${formatRupiah(getCartTotal())}`);
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const choice = await select({
    message: "Cart actions",
    choices: [
      { value: "checkout", name: "Checkout" },
      { value: "remove", name: "Remove Item" },
      { value: "clear", name: "Clear Cart" },
      new Separator(),
      { value: "main", name: "Back to Main Menu" },
    ],
  });

  if (choice === "clear") {
    clearCart();
    return { screen: "main", data: {}, message: "[-] Cart cleared." };
  }

  return { screen: choice, data: {} };
}

export async function removeScreen() {
  const choice = await select({
    message: "Choose an item to remove",
    choices: [
      ...state.cart.map((item, index) => ({
        value: index,
        name: `${index + 1}. ${item.name} (${item.qty}x)`,
      })),
      new Separator(),
      { value: -1, name: "Cancel" },
    ],
  });

  if (choice === -1) {
    return { screen: "cart", data: {}, message: "[-] Remove cancelled." };
  }

  const removed = removeCartItemAt(choice);
  return {
    screen: "cart",
    data: {},
    message: `[-] Removed ${removed.name} from cart.`,
  };
}
