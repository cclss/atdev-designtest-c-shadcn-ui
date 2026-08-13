"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

import { EmployeeNav } from "@/app/(offboarding)/employee/components/employee-nav"
import { ItemsTable } from "@/app/(offboarding)/employee/items/components/items-table"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"

/**
 * 내 회수 항목: 담당자/기한은 관리자 쪽에서 지정하므로 읽기 전용으로
 * 보여주고, 처리 여부만 즉시 토글할 수 있다.
 */
export default function EmployeeItemsPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { getChecklistItemsByEmployee, updateChecklistItemStatus } =
    useOffboardingData()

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
  const checklistItems = employeeId ? getChecklistItemsByEmployee(employeeId) : []

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            퇴사자 쪽 · {user.displayName}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            내 회수 항목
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
        <ItemsTable
          items={checklistItems}
          onToggleComplete={(itemId, completed) =>
            updateChecklistItemStatus(itemId, completed ? "completed" : "pending")
          }
        />
      )}
    </div>
  )
}
