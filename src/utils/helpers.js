export const formatCurrency = (value) =>
  new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(
    value
  );
export function formatDate(date) {
  return date.toString().split(" GMT")[0];
}