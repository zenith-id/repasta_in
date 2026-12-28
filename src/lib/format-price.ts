export interface SplitPrice {
  label: string | null;
  amount: string;
}

export function splitPrice(price: string): SplitPrice {
  const prefix = "Mulai dari ";
  if (price.startsWith(prefix)) {
    return { label: "Mulai dari", amount: price.slice(prefix.length) };
  }
  return { label: null, amount: price };
}
