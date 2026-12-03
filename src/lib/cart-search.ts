export type CartSearchAction = "open" | "added";

export function parseCartSearch(value: unknown): CartSearchAction | undefined {
  return value === "open" || value === "added" ? value : undefined;
}

export function parseCartView(value: unknown): "cart" | undefined {
  return value === "cart" ? "cart" : undefined;
}

export function parseOrderPlaced(value: unknown): "1" | undefined {
  return value === "1" || value === "true" ? "1" : undefined;
}