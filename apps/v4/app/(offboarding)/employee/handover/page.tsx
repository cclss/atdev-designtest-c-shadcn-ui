"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { EmployeeNav } from "@/app/(offboarding)/employee/components/employee-nav"
import { HandoverForm } from "@/app/(offboarding)/employee/handover/components/handover-form"
import { HandoverList } from "@/app/(offboarding)/employee/handover/components/handover-list"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"

/**
 * 인수인계 등록: 무엇을(항목) 누구에게(대상자) 넘기는지 입력받고, 등록된
 * 항목은 같은 화면 하단 목록에 즉시(새로고침 없이) 반영된다.
 */
export default function EmployeeHandoverPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { handoverItems } = useOffboardingData()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (isAdminSideRole(user.role)) {
      router.replace("/admin")
    }
  }, [user, router])

  if (!user || isAdminSideRole(user.role)) {
    return <RouteGuardFallback />
  }

  const employeeId = user.employeeId

  function handleLogout() {
    logout()
    router.push("/login")
  }

  const myHandoverItems = employeeId
    ? handoverItems.filter((item) => item.employeeId === employeeId)
    : []

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            퇴사자 쪽 · {user.displayName}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            인수인계 등록
          </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <EmployeeNav />

      {!employeeId ? (
        <p className="text-sm text-muted-foreground">
          연결된 퇴사자 정보를 찾을 수 없습니다.
        </p>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>인수인계 정보 입력</CardTitle>
              <CardDescription>
                등록하면 아래 목록에 즉시 반영됩니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <HandoverForm employeeId={employeeId} />
            </CardContent>
          </Card>

          <HandoverList items={myHandoverItems} />
        </>
      )}
    </div>
  )
}
