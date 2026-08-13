import { describe, expect, it } from "vitest"

import { authenticate, INVALID_CREDENTIALS_ERROR } from "@/lib/offboarding/auth"

describe("authenticate", () => {
  it("routes admin/1234 to the admin side", () => {
    const result = authenticate("admin", "1234")

    expect(result.ok).toBe(true)
    if (!result.ok) throw new Error("expected ok result")
    expect(result.user.role).toBe("admin")
    expect(result.redirectTo).toBe("/admin")
  })

  it("routes manager/1234 to the admin side", () => {
    const result = authenticate("manager", "1234")

    expect(result.ok).toBe(true)
    if (!result.ok) throw new Error("expected ok result")
    expect(result.user.role).toBe("manager")
    expect(result.redirectTo).toBe("/admin")
  })

  it("routes user/1234 to the employee (퇴사자) side", () => {
    const result = authenticate("user", "1234")

    expect(result.ok).toBe(true)
    if (!result.ok) throw new Error("expected ok result")
    expect(result.user.role).toBe("user")
    expect(result.user.employeeId).toBe("emp-1")
    expect(result.redirectTo).toBe("/employee")
  })

  it("rejects a wrong password for a known username", () => {
    const result = authenticate("admin", "wrong")

    expect(result).toEqual({ ok: false, error: INVALID_CREDENTIALS_ERROR })
  })

  it("rejects an unknown username", () => {
    const result = authenticate("nobody", "1234")

    expect(result).toEqual({ ok: false, error: INVALID_CREDENTIALS_ERROR })
  })

  it("rejects empty input", () => {
    const result = authenticate("", "")

    expect(result.ok).toBe(false)
  })

  it("is case-sensitive on username", () => {
    const result = authenticate("Admin", "1234")

    expect(result.ok).toBe(false)
  })

  it("trims surrounding whitespace from the username", () => {
    const result = authenticate("  admin  ", "1234")

    expect(result.ok).toBe(true)
  })

  it("does not trim the password", () => {
    const result = authenticate("admin", " 1234 ")

    expect(result.ok).toBe(false)
  })
})
