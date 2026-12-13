import { select } from "@inquirer/prompts";
import { clearScreen, printHeader } from "../utils/terminal.js";

export async function mainScreen(data) {
  clearScreen();
  printHeader();
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const choice = await select({
    message: "Select option",
    choices: [
      { value: "categories", name: "Menu List per Category" },
      { value: "cart", name: "View Cart & Checkout" },
      { value: "history", name: "Transaction History" },
      { value: "exit", name: "Exit" },
    ],
  });

  if (choice === "exit") {
    console.log("\nArigatou gozaimasu! Goodbye!");
  }

  return { screen: choice, data: {} };
}
