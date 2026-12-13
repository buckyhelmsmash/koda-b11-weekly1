import { state } from "../state/index.js";

export async function loadMenu() {
  const response = await fetch(
    "https://raw.githubusercontent.com/buckyhelmsmash/koda-b11-weekly1/6d9ce04a65778e9d5833e94ce86236c9bf512a8b/menu.json",
  );
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  const body = await response.json();
  state.menu = body.data;
  buildCategories();
}

function buildCategories() {
  state.categories = [];
  state.menu.forEach((item) => {
    if (!state.categories.includes(item.category)) {
      state.categories.push(item.category);
    }
  });
}
