import { format } from "date-fns";
import { id } from "date-fns/locale";

export function formatDate(date) {
  return format(date, "dd/MM/yyyy HH:mm", { locale: id });
}

export function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
