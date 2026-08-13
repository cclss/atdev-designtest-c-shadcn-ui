"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { Button } from "@/registry/new-york-v4/ui/button"

/**
 * Placeholder landing for the admin side (HR / department head).
 * Full management screens are built in later grains — this grain only
 * proves the auth/role foundation: guard, identity, logout.
 */
export default function AdminHomePage() {
  const router = useRouter()
  const { user, logout } = useAuth()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (!isAdminSideRole(user.role)) {
      router.replace("/leaver")
    }
  }, [user, router])

  if (!user || !isAdminSideRole(user.role)) {
    return null
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col items-start justify-center gap-4 p-6">
      <p className="text-sm text-muted-foreground">관리자 쪽 (준비 중)</p>
      <h1 className="text-2xl font-semibold tracking-tight">
        {user.displayName}님, 환영합니다.
      </h1>
      <p className="text-sm text-muted-foreground">
        퇴사 예정자 관리 화면은 다음 단계에서 구현됩니다.
      </p>
      <Button variant="outline" onClick={handleLogout}>
        로그아웃
      </Button>
    </div>
  )
}
