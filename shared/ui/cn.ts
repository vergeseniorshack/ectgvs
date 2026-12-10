// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Compose Tailwind classes with the later utility winning, as shadcn does. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
