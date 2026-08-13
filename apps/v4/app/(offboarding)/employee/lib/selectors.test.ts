import { describe, expect, it } from "vitest"

import {
  getChecklistProgress,
  getRemainingDays,
  sortChecklistItems,
} from "@/app/(offboarding)/employee/lib/selectors"
import { createMockChecklistItems } from "@/lib/offboarding/mock-data"
import type { ChecklistItem } from "@/lib/offboarding/types"

describe("getChecklistProgress", () => {
  it("computes completed/total/percent for emp-1's items (all pending)", () => {
    const items = createMockChecklistItems().filter(
      (item) => item.employeeId === "emp-1"
    )

    expect(getChecklistProgress(items)).toEqual({
      completed: 0,
      total: 5,
      percent: 0,
    })
  })

  it("rounds the percent and handles a mix of statuses", () => {
    const items = createMockChecklistItems().filter(
      (item) => item.employeeId === "emp-2"
    )
    // emp-2: chk-6 completed, chk-7/chk-8 pending -> 1/3 = 33%
    expect(getChecklistProgress(items)).toEqual({
      completed: 1,
      total: 3,
      percent: 33,
    })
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
    const shuffled: ChecklistItem[] = [
      {
        id: "a",
        employeeId: "emp-1",
        category: "document-return",
        title: "",
        assignee: "",
        dueDate: "",
        status: "pending",
      },
      {
        id: "b",
        employeeId: "emp-1",
        category: "account-access",
        title: "",
        assignee: "",
        dueDate: "",
        status: "pending",
      },
      {
        id: "c",
        employeeId: "emp-1",
        category: "equipment",
        title: "",
        assignee: "",
        dueDate: "",
        status: "pending",
      },
    ]

    expect(sortChecklistItems(shuffled).map((item) => item.id)).toEqual([
      "b",
      "c",
      "a",
    ])
  })
})

describe("getRemainingDays", () => {
  it("returns a positive count when the last working day is in the future", () => {
    expect(getRemainingDays("2026-08-31", "2026-08-13")).toBe(18)
  })

  it("returns 0 on the last working day itself", () => {
    expect(getRemainingDays("2026-08-13", "2026-08-13")).toBe(0)
  })

  it("returns a negative count once the last working day has passed", () => {
    expect(getRemainingDays("2026-08-10", "2026-08-13")).toBe(-3)
  })
})
