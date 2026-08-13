"use client"

import { useEffect, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { AdminNav } from "@/app/(offboarding)/admin/components/admin-nav"
import {
  getDelayedChecklistItems,
  getMonthlyLeaverCount,
  getTodayIso,
  getUpcomingDeadlineChecklistItems,
  UPCOMING_DEADLINE_WINDOW_DAYS,
} from "@/app/(offboarding)/admin/dashboard/lib/selectors"
import { StatTile } from "@/app/(offboarding)/admin/dashboard/components/stat-tile"
import { CHECKLIST_CATEGORY_LABELS } from "@/app/(offboarding)/admin/lib/selectors"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import type { ChecklistItem } from "@/lib/offboarding/types"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"

/**
 * 전체 현황 대시보드: 이달 퇴사자 수 / 지연 항목 / 마감 임박 항목을
 * 목 데이터에서 계산해 보여준다. 지연·마감임박 항목은 해당 퇴사자
 * 상세로 바로 이동할 수 있는 링크 목록으로도 표시한다.
 */
export default function AdminDashboardPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { employees, checklistItems, getEmployeeById } = useOffboardingData()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (!isAdminSideRole(user.role)) {
      router.replace("/employee")
    }
  }, [user, router])

  const todayIso = useMemo(() => getTodayIso(), [])
  const monthlyLeaverCount = useMemo(
    () => getMonthlyLeaverCount(employees, todayIso),
    [employees, todayIso]
  )
  const delayedItems = useMemo(
    () => getDelayedChecklistItems(checklistItems, todayIso),
    [checklistItems, todayIso]
  )
  const upcomingItems = useMemo(
    () => getUpcomingDeadlineChecklistItems(checklistItems, todayIso),
    [checklistItems, todayIso]
  )

  if (!user || !isAdminSideRole(user.role)) {
    return <RouteGuardFallback />
  }

  function handleLogout() {
    logout()
    router.push("/login")
  }

  function itemLabel(item: ChecklistItem) {
    const employee = getEmployeeById(item.employeeId)
    return `${employee?.name ?? "알 수 없음"} · ${CHECKLIST_CATEGORY_LABELS[item.category]} — ${item.title}`
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-4xl flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            관리자 쪽 · {user.displayName}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            전체 현황 대시보드
          </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <AdminNav />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile label="이달 퇴사자 수" value={monthlyLeaverCount} href="/admin" />
        <StatTile label="지연 항목" value={delayedItems.length} tone="destructive" />
        <StatTile label="마감 임박 항목" value={upcomingItems.length} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">지연 항목</CardTitle>
        </CardHeader>
        <CardContent>
          {delayedItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              지연된 항목이 없습니다.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {delayedItems.map((item) => (
                <li key={item.id} className="text-sm">
                  <Link
                    href={`/admin/${item.employeeId}`}
                    className="hover:underline"
                  >
                    {itemLabel(item)} (기한 {item.dueDate})
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            마감 임박 항목 (오늘부터 {UPCOMING_DEADLINE_WINDOW_DAYS}일 이내)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              마감이 임박한 항목이 없습니다.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {upcomingItems.map((item) => (
                <li key={item.id} className="text-sm">
                  <Link
                    href={`/admin/${item.employeeId}`}
                    className="hover:underline"
                  >
                    {itemLabel(item)} (기한 {item.dueDate})
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
