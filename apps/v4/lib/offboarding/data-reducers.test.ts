import { describe, expect, it } from "vitest"

import {
  withChecklistItemStatus,
  withManagerApproval,
  withNewEmployee,
  withNewHandoverItem,
} from "@/lib/offboarding/data-reducers"
import { createMockChecklistItems, createMockEmployees } from "@/lib/offboarding/mock-data"

describe("withChecklistItemStatus", () => {
  it("marks only the targeted item as completed", () => {
    const items = createMockChecklistItems()

    const result = withChecklistItemStatus(items, "chk-2", "completed")

    expect(result.find((item) => item.id === "chk-2")?.status).toBe(
      "completed"
    )
    expect(
      result.filter((item) => item.id !== "chk-2" && item.status === "completed")
        .length
    ).toBe(items.filter((item) => item.status === "completed").length)
  })

  it("does not mutate the input array", () => {
    const items = createMockChecklistItems()
    const original = JSON.parse(JSON.stringify(items))

    withChecklistItemStatus(items, "chk-1", "completed")

    expect(items).toEqual(original)
  })

  it("is a no-op when the item id does not exist", () => {
    const items = createMockChecklistItems()

    const result = withChecklistItemStatus(items, "does-not-exist", "completed")

    expect(result).toEqual(items)
  })
})

describe("withManagerApproval", () => {
  it("sets managerApproved only for the targeted employee", () => {
    const employees = createMockEmployees()

    const result = withManagerApproval(employees, "emp-1", true)

    expect(result.find((employee) => employee.id === "emp-1")?.managerApproved).toBe(
      true
    )
    expect(
      result.find((employee) => employee.id === "emp-2")?.managerApproved
    ).toBe(false)
  })
})

describe("withNewHandoverItem", () => {
  it("appends a handover item with the given id and timestamp", () => {
    const result = withNewHandoverItem(
      [],
      { employeeId: "emp-1", description: "프로젝트 문서", recipient: "이서연" },
      "handover-1",
      "2026-08-13T00:00:00.000Z"
    )

    expect(result).toEqual([
      {
        id: "handover-1",
        employeeId: "emp-1",
        description: "프로젝트 문서",
        recipient: "이서연",
        createdAt: "2026-08-13T00:00:00.000Z",
      },
    ])
  })
})

describe("withNewEmployee", () => {
  it("appends a new employee defaulting to in-progress and unapproved", () => {
    const employees = createMockEmployees()

    const result = withNewEmployee(
      employees,
      { name: "최수아", department: "디자인팀", lastWorkingDay: "2026-09-30" },
      "emp-4"
    )

    expect(result.at(-1)).toEqual({
      id: "emp-4",
      name: "최수아",
      department: "디자인팀",
      lastWorkingDay: "2026-09-30",
      status: "in-progress",
      managerApproved: false,
    })
    expect(result.length).toBe(employees.length + 1)
  })
})
