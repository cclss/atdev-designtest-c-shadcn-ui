import { OFFBOARDING_ACCOUNTS, roleHomePath } from "@/lib/offboarding/accounts"
import type { AuthUser } from "@/lib/offboarding/types"

export type LoginResult =
  | { ok: true; user: AuthUser; redirectTo: string }
  | { ok: false; error: string }

export const INVALID_CREDENTIALS_ERROR =
  "아이디 또는 비밀번호가 올바르지 않습니다."

/**
 * Mock authentication: only the 3 fixed accounts pass. No hashing, no
 * external identity provider — this is intentional per spec ("엄격한 인증
 * 검증은 하지 않는다").
 */
export function authenticate(username: string, password: string): LoginResult {
  const account = OFFBOARDING_ACCOUNTS.find(
    (candidate) =>
      candidate.username === username.trim() && candidate.password === password
  )

  if (!account) {
    return { ok: false, error: INVALID_CREDENTIALS_ERROR }
  }

  const user: AuthUser = {
    username: account.username,
    role: account.role,
    displayName: account.displayName,
    employeeId: account.employeeId,
  }

  return { ok: true, user, redirectTo: roleHomePath(account.role) }
}
