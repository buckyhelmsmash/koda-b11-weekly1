import { input } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { clearScreen } from "../utils/terminal.js";
import { formatRupiah, formatDate } from "../utils/format.js";

export async function historyScreen() {
  clearScreen();
  console.log("\n--- TRANSACTION HISTORY (SESSION) ---");

  if (state.transactions.length === 0) {
    console.log("No transactions recorded yet in this session.");
  } else {
    state.transactions.forEach((trx, index) => {
      console.log(
        `\n#${index + 1} | ${trx.id} | ${formatDate(trx.date)} | Customer: ${trx.customer}`,
      );
      trx.items.forEach((item) => {
        console.log(
          `   - ${item.name} (${item.qty}x) : ${formatRupiah(item.price * item.qty)}`,
        );
      });
      console.log(`   Total Paid: ${formatRupiah(trx.total)}`);
    });
  }

  await input({ message: "Press Enter to go back" });
  return { screen: "main", data: {} };
}
