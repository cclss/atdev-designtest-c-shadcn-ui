import { describe, expect, it } from "vitest"

import {
  createMockChecklistItems,
  createMockEmployees,
  createMockHandoverItems,
} from "@/lib/offboarding/mock-data"
import type { ChecklistItemCategory } from "@/lib/offboarding/types"

const REQUIRED_CATEGORIES: ChecklistItemCategory[] = [
  "account-access",
  "equipment",
  "access-card",
  "corporate-card",
  "document-return",
]

describe("createMockEmployees", () => {
  it("returns a non-empty list of employees with unique ids", () => {
    const employees = createMockEmployees()

    expect(employees.length).toBeGreaterThan(0)
    expect(new Set(employees.map((employee) => employee.id)).size).toBe(
      employees.length
    )
  })

  it("returns a fresh array on every call", () => {
    const first = createMockEmployees()
    first.push({
      id: "mutated",
      name: "mutated",
      department: "mutated",
      lastWorkingDay: "2026-01-01",
      status: "in-progress",
      managerApproved: false,
    })

    const second = createMockEmployees()

    expect(second.some((employee) => employee.id === "mutated")).toBe(false)
  })
})

describe("createMockChecklistItems", () => {
  it("covers all 5 required item categories (account, equipment, access card, corporate card, document return)", () => {
    const items = createMockChecklistItems()
    const categories = new Set(items.map((item) => item.category))

    for (const category of REQUIRED_CATEGORIES) {
      expect(categories.has(category)).toBe(true)
    }
  })

  it("only references employee ids that exist in the mock employee list", () => {
    const employeeIds = new Set(
      createMockEmployees().map((employee) => employee.id)
    )
    const items = createMockChecklistItems()

    for (const item of items) {
      expect(employeeIds.has(item.employeeId)).toBe(true)
    }
  })

  it("returns a fresh array on every call", () => {
    const first = createMockChecklistItems()
    first.pop()

    const second = createMockChecklistItems()

    expect(second.length).toBe(createMockChecklistItems().length)
  })
})

describe("createMockHandoverItems", () => {
  it("starts empty", () => {
    expect(createMockHandoverItems()).toEqual([])
  })
})
