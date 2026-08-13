import type {
  ChecklistItem,
  ChecklistItemCategory,
  Employee,
  EmployeeStatus,
} from "@/lib/offboarding/types"

/**
 * Pure, framework-free helpers for the admin list/detail screens.
 * Kept out of lib/offboarding: this is display/derivation logic specific to
 * the admin UI, not shared domain state (see lib/offboarding/data-context.tsx
 * for the mutable data layer these read from).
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

export const EMPLOYEE_STATUS_LABELS: Record<EmployeeStatus, string> = {
  "in-progress": "진행중",
  delayed: "지연",
  completed: "완료",
}

export const EMPLOYEE_STATUS_FILTER_OPTIONS: Array<{
  value: EmployeeStatus | "all"
  label: string
}> = [
  { value: "all", label: "전체 상태" },
  { value: "in-progress", label: "진행중" },
  { value: "delayed", label: "지연" },
  { value: "completed", label: "완료" },
]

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

/** Checklist items in the fixed category display order. */
export function sortChecklistItems(items: ChecklistItem[]): ChecklistItem[] {
  return [...items].sort(
    (a, b) =>
      CHECKLIST_CATEGORY_ORDER.indexOf(a.category) -
      CHECKLIST_CATEGORY_ORDER.indexOf(b.category)
  )
}

export type EmployeeSearchFilter = {
  query: string
  status: EmployeeStatus | "all"
}

/** Name/department search combined with an exact status filter. */
export function filterEmployees(
  employees: Employee[],
  filter: EmployeeSearchFilter
): Employee[] {
  const query = filter.query.trim().toLowerCase()

  return employees.filter((employee) => {
    const matchesStatus =
      filter.status === "all" || employee.status === filter.status
    const matchesQuery =
      query === "" ||
      employee.name.toLowerCase().includes(query) ||
      employee.department.toLowerCase().includes(query)
    return matchesStatus && matchesQuery
  })
}
