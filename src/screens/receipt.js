import { input } from "@inquirer/prompts";
import my from "../utils/my.js";
import { clearScreen } from "../utils/terminal.js";

export async function printReceipt(lines) {
  let printed = false;
  let attempt = 0;

  while (!printed) {
    attempt += 1;
    clearScreen();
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
}
