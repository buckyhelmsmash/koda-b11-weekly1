import { state } from "../state/index.js";

export function saveTransaction(customerName, total) {
  const transaction = {
    id: `TRX-${Date.now().toString().slice(-5)}`,
    customer: customerName || "Guest",
    date: new Date().toLocaleString("id-ID"),
    items: [...state.cart],
    total: total,
  };

  state.transactions.push(transaction);
  return transaction;
}
