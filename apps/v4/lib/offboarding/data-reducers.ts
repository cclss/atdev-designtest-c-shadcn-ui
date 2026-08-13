import type {
  ChecklistItem,
  ChecklistItemStatus,
  Employee,
  HandoverItem,
} from "@/lib/offboarding/types"

/**
 * Pure state-transition helpers used by OffboardingDataProvider.
 * Kept framework-free so they can be unit tested without React.
 */

export function withChecklistItemStatus(
  items: ChecklistItem[],
  itemId: string,
  status: ChecklistItemStatus
): ChecklistItem[] {
  return items.map((item) =>
    item.id === itemId ? { ...item, status } : item
  )
}

export function withChecklistItemAssignment(
  items: ChecklistItem[],
  itemId: string,
  patch: Partial<Pick<ChecklistItem, "assignee" | "dueDate">>
): ChecklistItem[] {
  return items.map((item) =>
    item.id === itemId ? { ...item, ...patch } : item
  )
}

export function withManagerApproval(
  employees: Employee[],
  employeeId: string,
  approved: boolean
): Employee[] {
  return employees.map((employee) =>
    employee.id === employeeId
      ? { ...employee, managerApproved: approved }
      : employee
  )
}

export function withNewHandoverItem(
  items: HandoverItem[],
  input: Omit<HandoverItem, "id" | "createdAt">,
  id: string,
  createdAt: string
): HandoverItem[] {
  return [...items, { ...input, id, createdAt }]
}

export function withNewEmployee(
  employees: Employee[],
  input: Omit<Employee, "id" | "status" | "managerApproved">,
  id: string
): Employee[] {
  return [
    ...employees,
    { ...input, id, status: "in-progress", managerApproved: false },
  ]
}
