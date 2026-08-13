import { describe, expect, it } from "vitest"

import {
  filterEmployees,
  getChecklistProgress,
  sortChecklistItems,
} from "@/app/(offboarding)/admin/lib/selectors"
import {
  createMockChecklistItems,
  createMockEmployees,
} from "@/lib/offboarding/mock-data"

describe("getChecklistProgress", () => {
  it("computes completed/total/percent for a mixed list", () => {
    const items = createMockChecklistItems().filter(
      (item) => item.employeeId === "emp-1"
    )

    const progress = getChecklistProgress(items)

    expect(progress.total).toBe(5)
    expect(progress.completed).toBe(0)
    expect(progress.percent).toBe(0)
  })

  it("rounds the percent and handles a fully completed list", () => {
    const items = createMockChecklistItems().filter(
      (item) => item.employeeId === "emp-3"
    )

    const progress = getChecklistProgress(items)

    expect(progress.total).toBe(3)
    expect(progress.completed).toBe(3)
    expect(progress.percent).toBe(100)
  })

  it("returns 0 percent for an empty list", () => {
    expect(getChecklistProgress([])).toEqual({
      completed: 0,
      total: 0,
      percent: 0,
    })
  })
})

describe("sortChecklistItems", () => {
  it("orders items by the fixed category order regardless of input order", () => {
    const items = createMockChecklistItems().filter(
      (item) => item.employeeId === "emp-1"
    )
    const shuffled = [...items].reverse()

    const result = sortChecklistItems(shuffled)

    expect(result.map((item) => item.category)).toEqual([
      "account-access",
      "equipment",
      "access-card",
      "corporate-card",
      "document-return",
    ])
  })

  it("does not mutate the input array", () => {
    const items = createMockChecklistItems()
    const original = [...items]

    sortChecklistItems(items)

    expect(items).toEqual(original)
  })
})

describe("filterEmployees", () => {
  const employees = createMockEmployees()

  it("matches by partial, case-insensitive name", () => {
    const result = filterEmployees(employees, { query: "김민준", status: "all" })

    expect(result.map((employee) => employee.id)).toEqual(["emp-1"])
  })

  it("matches by partial department", () => {
    const result = filterEmployees(employees, { query: "마케팅", status: "all" })

    expect(result.map((employee) => employee.id)).toEqual(["emp-2"])
  })

  it("filters by exact status", () => {
    const result = filterEmployees(employees, { query: "", status: "delayed" })

    expect(result.map((employee) => employee.id)).toEqual(["emp-2"])
  })

  it("combines query and status filters (AND)", () => {
    const result = filterEmployees(employees, {
      query: "김민준",
      status: "delayed",
    })

    expect(result).toEqual([])
  })

  it("returns everyone when query is blank and status is 'all'", () => {
    const result = filterEmployees(employees, { query: "  ", status: "all" })

    expect(result).toEqual(employees)
  })
})
