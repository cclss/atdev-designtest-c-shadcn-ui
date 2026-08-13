/**
 * Shared domain types for the offboarding mock app.
 *
 * "admin" and "manager" both land on the admin side (HR / department head).
 * "user" lands on the leaver (퇴사자) side.
 */
export type Role = "admin" | "manager" | "user"

export type AuthUser = {
  username: string
  role: Role
  displayName: string
  /** Links a "user" (퇴사자) account to their mock employee record, if any. */
  employeeId?: string
}

export type ChecklistItemCategory =
  | "account-access"
  | "equipment"
  | "access-card"
  | "corporate-card"
  | "document-return"

export type ChecklistItemStatus = "pending" | "completed"

export type ChecklistItem = {
  id: string
  employeeId: string
  category: ChecklistItemCategory
  title: string
  assignee: string
  dueDate: string
  status: ChecklistItemStatus
}

export type EmployeeStatus = "in-progress" | "completed" | "delayed"

export type Employee = {
  id: string
  name: string
  department: string
  lastWorkingDay: string
  status: EmployeeStatus
  managerApproved: boolean
}

export type HandoverItem = {
  id: string
  employeeId: string
  description: string
  recipient: string
  /** Optional free-text note (e.g. handover instructions). */
  note?: string
  createdAt: string
}
