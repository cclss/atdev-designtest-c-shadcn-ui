import { describe, expect, it } from "vitest"

import { validateNewEmployeeForm } from "@/app/(offboarding)/admin/new/lib/validate"

describe("validateNewEmployeeForm", () => {
  it("returns no errors when all fields are filled in", () => {
    const errors = validateNewEmployeeForm({
      name: "홍길동",
      department: "개발팀",
      lastWorkingDay: "2026-09-30",
    })

    expect(errors).toEqual({})
  })

  it("flags each blank or whitespace-only field individually", () => {
    const errors = validateNewEmployeeForm({
      name: "",
      department: "  ",
      lastWorkingDay: "2026-09-30",
    })

    expect(errors.name).toBeDefined()
    expect(errors.department).toBeDefined()
    expect(errors.lastWorkingDay).toBeUndefined()
  })

  it("flags only lastWorkingDay when it is the sole blank field", () => {
    const errors = validateNewEmployeeForm({
      name: "홍길동",
      department: "개발팀",
      lastWorkingDay: "   ",
    })

    expect(errors).toEqual({
      lastWorkingDay: "마지막 근무일을 입력하세요.",
    })
  })

  it("flags all three fields when every field is blank", () => {
    const errors = validateNewEmployeeForm({
      name: "",
      department: "",
      lastWorkingDay: "",
    })

    expect(Object.keys(errors).sort()).toEqual([
      "department",
      "lastWorkingDay",
      "name",
    ])
  })
})
