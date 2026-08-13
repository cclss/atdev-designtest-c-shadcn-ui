import type { ChecklistItem, Employee } from "@/lib/offboarding/types"

/**
 * Pure, framework-free helpers for the admin dashboard (/admin/dashboard).
 * All three cards are relative to a `todayIso` reference date, injected by
 * the caller so this stays testable without mocking the system clock.
 *
 * Dates in the mock data (`dueDate`, `lastWorkingDay`) are plain "YYYY-MM-DD"
 * strings with no time component, so every comparison here is done via
 * string slicing/comparison (lexicographic order == chronological order for
 * ISO dates) rather than `Date` objects, to avoid timezone off-by-one bugs.
 */

/** How many days out counts as "마감임박" (upcoming deadline). */
export const UPCOMING_DEADLINE_WINDOW_DAYS = 7

/** Employees whose lastWorkingDay falls in the same year-month as todayIso. */
export function getMonthlyLeaverCount(
  employees: Employee[],
  todayIso: string
): number {
  const yearMonth = todayIso.slice(0, 7)
  return employees.filter(
    (employee) => employee.lastWorkingDay.slice(0, 7) === yearMonth
  ).length
}

/** Pending checklist items whose dueDate has already passed. */
export function getDelayedChecklistItems(
  items: ChecklistItem[],
  todayIso: string
): ChecklistItem[] {
  return items.filter(
    (item) => item.status === "pending" && item.dueDate < todayIso
  )
}

/**
 * Pending checklist items due within UPCOMING_DEADLINE_WINDOW_DAYS from
 * todayIso (inclusive), but not yet overdue.
 */
export function getUpcomingDeadlineChecklistItems(
  items: ChecklistItem[],
  todayIso: string
): ChecklistItem[] {
  const windowEnd = addDaysIso(todayIso, UPCOMING_DEADLINE_WINDOW_DAYS)
  return items.filter(
    (item) =>
      item.status === "pending" &&
      item.dueDate >= todayIso &&
      item.dueDate <= windowEnd
  )
}

/** Today's date as an ISO "YYYY-MM-DD" string, local time. */
export function getTodayIso(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function addDaysIso(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}
