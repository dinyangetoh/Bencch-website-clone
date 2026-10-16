import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const reference = "https://diverse-favorites-791671.framer.app";
export const destination = (path: string) =>
  ["about", "contact-01"].includes(path) ? `${reference}/${path}` : `/${path}`;
