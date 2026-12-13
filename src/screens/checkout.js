import { input } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { getCartTotal, validateCart, clearCart } from "../state/cart.js";
import { saveTransaction } from "../state/transaction.js";
import { clearScreen } from "../utils/terminal.js";
import { formatRupiah } from "../utils/format.js";
import { printReceipt } from "./receipt.js";

export async function checkoutScreen() {
  const answer = await input({
    message: "Enter customer name (C to cancel)",
  });

  if (answer && answer.toUpperCase() === "C") {
    return { screen: "cart", data: {}, message: "[-] Checkout cancelled." };
  }

  let paid = false;
  let failureMessage = "";

  await validateCart()
    .then(async () => {
      const transaction = saveTransaction(answer, getCartTotal());
      clearCart();

      const lines = [
        "========================================",
        "          PAYMENT SUCCESSFUL!           ",
        `Order ID : ${transaction.id}`,
        `Customer : ${transaction.customer}`,
        `Total    : ${formatRupiah(transaction.total)}`,
        "========================================",
      ];

      await printReceipt(lines);
      paid = true;
    })
    .catch((error) => {
      failureMessage = `[!] Checkout failed: ${error.message}`;
    });

  if (!paid) {
    return { screen: "cart", data: {}, message: failureMessage };
  }

  return { screen: "main", data: {} };
}
