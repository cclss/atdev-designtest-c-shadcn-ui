import { describe, expect, it } from "vitest"

import { validateHandoverForm } from "@/app/(offboarding)/employee/handover/lib/validate"

const VALID_INPUT = {
  description: "노트북",
  recipient: "이서연",
  note: "충전기 포함",
}

describe("validateHandoverForm", () => {
  it("returns no errors for valid input", () => {
    expect(validateHandoverForm(VALID_INPUT)).toEqual({})
  })

  it("requires description", () => {
    const errors = validateHandoverForm({ ...VALID_INPUT, description: "  " })
    expect(errors.description).toBeTruthy()
  })

  it("requires recipient", () => {
    const errors = validateHandoverForm({ ...VALID_INPUT, recipient: "" })
    expect(errors.recipient).toBeTruthy()
  })

  it("does not require note", () => {
    const errors = validateHandoverForm({ ...VALID_INPUT, note: "" })
    expect(errors).toEqual({})
  })
})
