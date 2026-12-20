// Turns one row of the supplier's price list into a catalog item.
export function parseItem(row) {
  return {
    sku: row.sku,
    name: row.name,
    price: parsePrice(row.price, row.sku),
  };
}

export function parsePrice(text, sku) {
  const price = Number(text);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error(`${sku}: the price "${text}" is not a valid number`);
  }
  return price;
}
