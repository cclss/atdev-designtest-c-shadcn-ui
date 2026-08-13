"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { AdminNav } from "@/app/(offboarding)/admin/components/admin-nav"
import { NewEmployeeForm } from "@/app/(offboarding)/admin/new/components/new-employee-form"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"

export default function AdminNewEmployeePage() {
  const router = useRouter()
  const { user, logout } = useAuth()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (!isAdminSideRole(user.role)) {
      router.replace("/employee")
    }
  }, [user, router])

  if (!user || !isAdminSideRole(user.role)) {
    return <RouteGuardFallback />
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-4xl flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            관리자 쪽 · {user.displayName}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            신규 퇴사자 등록
          </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <AdminNav />

      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>퇴사자 정보 입력</CardTitle>
          <CardDescription>
            등록하면 목록에 즉시 반영됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <NewEmployeeForm />
        </CardContent>
      </Card>
    </div>
  )
}
