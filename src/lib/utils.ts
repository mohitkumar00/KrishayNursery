import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount?: number, currency = "₹") {
  if (amount === undefined || amount === null) return "Price on Request";
  return `${currency}${amount.toLocaleString("en-IN")}`;
}
