import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function truncate(str: string, maxLength: number): string {
  if (!str) return ""
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + "…"
}

export function formatRelativeDate(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = diffMs / (1000 * 60 * 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffHours < 24 && now.getDate() === date.getDate()) {
    return "Today"
  } else if (diffDays === 1 || (diffHours < 48 && now.getDate() - date.getDate() === 1)) {
    return "Yesterday"
  } else if (diffDays < 7) {
    return "Previous 7 Days"
  } else if (diffDays < 30) {
    return "Previous 30 Days"
  } else {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  }
}

