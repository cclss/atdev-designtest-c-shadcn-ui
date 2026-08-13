import { describe, expect, it } from "vitest"

import {
  getDelayedChecklistItems,
  getMonthlyLeaverCount,
  getUpcomingDeadlineChecklistItems,
} from "@/app/(offboarding)/admin/dashboard/lib/selectors"
import {
  createMockChecklistItems,
  createMockEmployees,
} from "@/lib/offboarding/mock-data"

describe("getMonthlyLeaverCount", () => {
  it("counts employees whose lastWorkingDay is in the same year-month as today", () => {
    // emp-1: 2026-08-31, emp-2: 2026-08-20, emp-3: 2026-07-31
    expect(getMonthlyLeaverCount(createMockEmployees(), "2026-08-13")).toBe(2)
  })

  it("returns 0 when no employee's lastWorkingDay matches the month", () => {
    expect(getMonthlyLeaverCount(createMockEmployees(), "2026-12-01")).toBe(0)
  })
})

describe("getDelayedChecklistItems", () => {
  it("returns pending items whose dueDate has already passed", () => {
    const items = createMockChecklistItems()

    // Relative to 2026-08-13, nothing in the mock data is overdue yet.
    expect(getDelayedChecklistItems(items, "2026-08-13")).toHaveLength(0)

    // Relative to 2026-08-19, chk-8 (due 2026-08-18, pending) is overdue;
    // chk-6 (due 2026-08-20 but already completed) must not count.
    const delayed = getDelayedChecklistItems(items, "2026-08-19")
    expect(delayed.map((item) => item.id)).toEqual(["chk-8"])
  })

  it("excludes completed items even when their dueDate has passed", () => {
    const items = createMockChecklistItems()
    // emp-3's items are all due 2026-07-31 and all completed.
    expect(getDelayedChecklistItems(items, "2026-08-13")).not.toContainEqual(
      expect.objectContaining({ employeeId: "emp-3" })
    )
  })
})

describe("getUpcomingDeadlineChecklistItems", () => {
  it("returns pending items due within the window, excluding overdue ones", () => {
    const items = createMockChecklistItems()

    const upcoming = getUpcomingDeadlineChecklistItems(items, "2026-08-13")

    // chk-7 (due 2026-08-20, pending) and chk-8 (due 2026-08-18, pending)
    // fall inside the 7-day window; chk-6 (due 2026-08-20) is completed.
    expect(upcoming.map((item) => item.id).sort()).toEqual(["chk-7", "chk-8"])
  })

  it("excludes items that are already overdue", () => {
    const items = createMockChecklistItems()

    const upcoming = getUpcomingDeadlineChecklistItems(items, "2026-08-19")

    expect(upcoming.some((item) => item.id === "chk-8")).toBe(false)
  })
})
