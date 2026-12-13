import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { clearScreen, printHeader } from "../utils/terminal.js";

export async function categoriesScreen(data) {
  clearScreen();
  printHeader();
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const category = await select({
    message: "Choose a category",
    loop: false,
    pageSize: state.categories.length + 2,
    choices: [
      ...state.categories.map((cat) => ({ value: cat, name: cat })),
      new Separator(),
      { value: null, name: "Back to Main Menu" },
    ],
  });

  if (category === null) {
    return { screen: "main", data: {} };
  }

  return { screen: "items", data: { category } };
}
