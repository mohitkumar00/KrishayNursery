import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount?: number, currency = "₹") {
  if (amount === undefined || amount === null) return "Price on Request";
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

const BASE_PATH = (process.env.NEXT_PUBLIC_PAGES_BASE_PATH || "").replace(/\/+$/, "");

/**
 * Prefix local public asset paths with the configured GitHub Pages basePath
 * so unoptimized static-export images resolve correctly under subpaths.
 */
export function getAssetPath(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (!BASE_PATH || normalizedPath.startsWith(`${BASE_PATH}/`) || normalizedPath === BASE_PATH) {
    return normalizedPath;
  }
  return `${BASE_PATH}${normalizedPath}`;
}
