// Turns one row of the supplier's price list into a catalog item.
export function parseItem(row) {
  return {
    sku: row.sku,
    name: row.name,
    price: parsePrice(row.price, row.sku),
  };
}

export function parsePrice(text, sku) {
  // Accept thousands separators such as "1,299.00", but only when correctly grouped.
  const grouped = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(text);
  const price = Number(grouped ? text.replaceAll(",", "") : text);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error(`${sku}: the price "${text}" is not a valid number`);
  }
  return price;
}
