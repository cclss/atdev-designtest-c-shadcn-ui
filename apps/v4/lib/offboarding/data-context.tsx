"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

import {
  withChecklistItemAssignment,
  withChecklistItemStatus,
  withManagerApproval,
  withNewEmployee,
  withNewHandoverItem,
} from "@/lib/offboarding/data-reducers"
import {
  createMockChecklistItems,
  createMockEmployees,
  createMockHandoverItems,
} from "@/lib/offboarding/mock-data"
import type {
  ChecklistItem,
  ChecklistItemStatus,
  Employee,
  HandoverItem,
} from "@/lib/offboarding/types"

type OffboardingDataContextType = {
  employees: Employee[]
  checklistItems: ChecklistItem[]
  handoverItems: HandoverItem[]
  getEmployeeById: (employeeId: string) => Employee | undefined
  getChecklistItemsByEmployee: (employeeId: string) => ChecklistItem[]
  updateChecklistItemStatus: (
    itemId: string,
    status: ChecklistItemStatus
  ) => void
  updateChecklistItemAssignment: (
    itemId: string,
    patch: Partial<Pick<ChecklistItem, "assignee" | "dueDate">>
  ) => void
  setManagerApproval: (employeeId: string, approved: boolean) => void
  addHandoverItem: (input: Omit<HandoverItem, "id" | "createdAt">) => void
  addEmployee: (
    input: Omit<Employee, "id" | "status" | "managerApproved">
  ) => void
}

const OffboardingDataContext = createContext<
  OffboardingDataContextType | undefined
>(undefined)

export function OffboardingDataProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(createMockEmployees)
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(
    createMockChecklistItems
  )
  const [handoverItems, setHandoverItems] = useState<HandoverItem[]>(
    createMockHandoverItems
  )

  function getEmployeeById(employeeId: string) {
    return employees.find((employee) => employee.id === employeeId)
  }

  function getChecklistItemsByEmployee(employeeId: string) {
    return checklistItems.filter((item) => item.employeeId === employeeId)
  }

  function updateChecklistItemStatus(
    itemId: string,
    status: ChecklistItemStatus
  ) {
    setChecklistItems((items) => withChecklistItemStatus(items, itemId, status))
  }

  function updateChecklistItemAssignment(
    itemId: string,
    patch: Partial<Pick<ChecklistItem, "assignee" | "dueDate">>
  ) {
    setChecklistItems((items) =>
      withChecklistItemAssignment(items, itemId, patch)
    )
  }

  function setManagerApproval(employeeId: string, approved: boolean) {
    setEmployees((current) =>
      withManagerApproval(current, employeeId, approved)
    )
  }

  function addHandoverItem(input: Omit<HandoverItem, "id" | "createdAt">) {
    setHandoverItems((current) =>
      withNewHandoverItem(
        current,
        input,
        `handover-${current.length + 1}`,
        new Date().toISOString()
      )
    )
  }

  function addEmployee(
    input: Omit<Employee, "id" | "status" | "managerApproved">
  ) {
    setEmployees((current) =>
      withNewEmployee(current, input, `emp-${current.length + 1}`)
    )
  }

  const value = useMemo<OffboardingDataContextType>(
    () => ({
      employees,
      checklistItems,
      handoverItems,
      getEmployeeById,
      getChecklistItemsByEmployee,
      updateChecklistItemStatus,
      updateChecklistItemAssignment,
      setManagerApproval,
      addHandoverItem,
      addEmployee,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [employees, checklistItems, handoverItems]
  )

  return (
    <OffboardingDataContext.Provider value={value}>
      {children}
    </OffboardingDataContext.Provider>
  )
}

export function useOffboardingData() {
  const context = useContext(OffboardingDataContext)
  if (context === undefined) {
    throw new Error(
      "useOffboardingData must be used within an OffboardingDataProvider"
    )
  }
  return context
}
