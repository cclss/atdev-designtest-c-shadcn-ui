import type { Role } from "@/lib/offboarding/types"

export type Account = {
  username: string
  password: string
  role: Role
  displayName: string
  employeeId?: string
}

/**
 * The only 3 accounts recognized by this mock login.
 * No real authentication — an exact username/password match against this
 * list is the entire "auth" mechanism, by design (see spec).
 */
export const OFFBOARDING_ACCOUNTS: Account[] = [
  {
    username: "admin",
    password: "1234",
    role: "admin",
    displayName: "인사담당자",
  },
  {
    username: "manager",
    password: "1234",
    role: "manager",
    displayName: "부서장",
  },
  {
    username: "user",
    password: "1234",
    role: "user",
    displayName: "퇴사자",
    employeeId: "emp-1",
  },
]

const ADMIN_SIDE_ROLES: Role[] = ["admin", "manager"]

export function isAdminSideRole(role: Role): boolean {
  return ADMIN_SIDE_ROLES.includes(role)
}

/** Where a given role should land after login. */
export function roleHomePath(role: Role): string {
  return isAdminSideRole(role) ? "/admin" : "/employee"
}
