import type { ChecklistItem, ChecklistItemCategory } from "@/lib/offboarding/types"

/**
 * Pure, framework-free helpers for the employee (퇴사자) self-service screens.
 * Kept self-contained from app/(offboarding)/admin/lib to keep the two sides
 * structurally separate (spec: 관리자 쪽과 퇴사자 쪽은 서로 다른 화면 구조로
 * 분리) even though a couple of values mirror admin's — e.g. the fixed
 * category display order/labels are the same 5 recoverable-item types.
 */

/** Fixed display order for the 5 recoverable-item categories. */
export const CHECKLIST_CATEGORY_ORDER: ChecklistItemCategory[] = [
  "account-access",
  "equipment",
  "access-card",
  "corporate-card",
  "document-return",
]

export const CHECKLIST_CATEGORY_LABELS: Record<ChecklistItemCategory, string> = {
  "account-access": "계정 권한",
  equipment: "장비",
  "access-card": "출입증",
  "corporate-card": "법인카드",
  "document-return": "문서 반납",
}

/** Checklist items in the fixed category display order. */
export function sortChecklistItems(items: ChecklistItem[]): ChecklistItem[] {
  return [...items].sort(
    (a, b) =>
      CHECKLIST_CATEGORY_ORDER.indexOf(a.category) -
      CHECKLIST_CATEGORY_ORDER.indexOf(b.category)
  )
}

export type ChecklistProgress = {
  completed: number
  total: number
  percent: number
}

/** Completion ratio for one employee's checklist items. */
export function getChecklistProgress(items: ChecklistItem[]): ChecklistProgress {
  const total = items.length
  const completed = items.filter((item) => item.status === "completed").length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
  return { completed, total, percent }
}

/** Today's date as an ISO "YYYY-MM-DD" string, local time. */
export function getTodayIso(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/**
 * Whole days remaining from todayIso until lastWorkingDayIso. Negative once
 * the last working day has passed. Both inputs are plain "YYYY-MM-DD"
 * strings (no time component) — compared via UTC day counts to avoid
 * timezone off-by-one bugs.
 */
export function getRemainingDays(
  lastWorkingDayIso: string,
  todayIso: string
): number {
  const toUtcDay = (iso: string) => {
    const [year, month, day] = iso.split("-").map(Number)
    return Date.UTC(year, month - 1, day) / 86_400_000
  }
  return toUtcDay(lastWorkingDayIso) - toUtcDay(todayIso)
}
