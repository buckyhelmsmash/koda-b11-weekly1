import { select, number, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { addToCart } from "../state/cart.js";
import { clearScreen } from "../utils/terminal.js";
import { formatRupiah } from "../utils/format.js";

export async function itemsScreen(data) {
  const { category } = data;
  const items = state.menu.filter((item) => item.category === category);

  clearScreen();
  console.log(`\n--- ${category.toUpperCase()} ---`);
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const itemId = await select({
    message: "Choose an item to add to cart",
    loop: false,
    pageSize: items.length + 3,
    choices: [
      ...items.map((item) => ({
        value: item.id,
        name: `${item.name} - ${formatRupiah(item.price)}`,
      })),
      new Separator(),
      { value: "back", name: "Back to Categories" },
      { value: "main", name: "Back to Main Menu" },
    ],
  });

  if (itemId === "back") {
    return { screen: "categories", data: {} };
  }
  if (itemId === "main") {
    return { screen: "main", data: {} };
  }

  const selectedItem = items.find((item) => item.id === itemId);
  const qty = await number({
    message: `Quantity for ${selectedItem.name}`,
    min: 1,
    step: 1,
    required: true,
  });

  addToCart(selectedItem, qty);

  return {
    screen: "items",
    data: { category },
    message: `[+] Added ${qty}x ${selectedItem.name} to cart.`,
  };
}
