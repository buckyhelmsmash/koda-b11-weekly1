import { state } from "../state/index.js";

export function getCartTotal() {
  let total = 0;
  for (let i = 0; i < state.cart.length; i++) {
    total += state.cart[i].price * state.cart[i].qty;
  }
  return total;
}

export function isValidCartItem(item) {
  return (
    typeof item === "object" &&
    typeof item.id === "number" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.qty === "number"
  );
}

export function validateCart() {
  for (let i = 0; i < state.cart.length; i++) {
    if (!isValidCartItem(state.cart[i])) {
      return Promise.reject(
        new Error(`Item at position ${i + 1} is not valid.`),
      );
    }
  }
  return Promise.resolve();
}

export function addToCart(item, qty) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: qty,
    });
  }
}

export function clearCart() {
  state.cart = [];
}

export function removeCartItemAt(index) {
  return state.cart.splice(index, 1)[0];
}
