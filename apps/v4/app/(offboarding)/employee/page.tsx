"use client"

import { useEffect, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { EmployeeNav } from "@/app/(offboarding)/employee/components/employee-nav"
import { StatTile } from "@/app/(offboarding)/admin/dashboard/components/stat-tile"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import {
  CHECKLIST_CATEGORY_LABELS,
  getChecklistProgress,
  getRemainingDays,
  getTodayIso,
  sortChecklistItems,
} from "@/app/(offboarding)/employee/lib/selectors"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"
import { Progress } from "@/registry/new-york-v4/ui/progress"

/**
 * 내 진행 상황: 잔여일과 회수 항목 진행률을 보여준다. 처리해야 할(미완료)
 * 항목은 간단히 요약만 하고, 상세 처리는 /employee/items에서 한다.
 */
export default function EmployeeHomePage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { getEmployeeById, getChecklistItemsByEmployee } = useOffboardingData()

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (isAdminSideRole(user.role)) {
      router.replace("/admin")
    }
  }, [user, router])

  const employeeId = user?.employeeId
  const employee = employeeId ? getEmployeeById(employeeId) : undefined
  const checklistItems = employeeId
    ? getChecklistItemsByEmployee(employeeId)
    : []
  const progress = getChecklistProgress(checklistItems)
  const todayIso = useMemo(() => getTodayIso(), [])
  const remainingDays = employee
    ? getRemainingDays(employee.lastWorkingDay, todayIso)
    : null
  const pendingItems = sortChecklistItems(checklistItems).filter(
    (item) => item.status !== "completed"
  )

  if (!user || isAdminSideRole(user.role)) {
    return <RouteGuardFallback />
  }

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
            내 진행 상황
          </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <EmployeeNav />

      {!employee ? (
        <p className="text-sm text-muted-foreground">
          연결된 퇴사자 정보를 찾을 수 없습니다.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatTile label="잔여일" value={remainingDays ?? 0} />
            <StatTile
              label="진행률(%)"
              value={progress.percent}
              href="/employee/items"
            />
            <StatTile
              label="완료 항목"
              value={progress.completed}
              href="/employee/items"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {employee.name}님 · {employee.department}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                <div>
                  <dt className="text-muted-foreground">마지막 근무일</dt>
                  <dd>{employee.lastWorkingDay}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">
                    진행률 ({progress.completed}/{progress.total})
                  </dt>
                  <dd className="mt-1 flex items-center gap-2">
                    <Progress value={progress.percent} className="w-32" />
                    <span className="text-xs text-muted-foreground">
                      {progress.percent}%
                    </span>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">처리할 항목</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingItems.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  처리할 항목이 없습니다.
                </p>
              ) : (
                <ul className="flex flex-col gap-2">
                  {pendingItems.map((item) => (
                    <li key={item.id} className="text-sm">
                      <Link
                        href="/employee/items"
                        className="hover:underline"
                      >
                        {CHECKLIST_CATEGORY_LABELS[item.category]} —{" "}
                        {item.title}
                      </Link>{" "}
                      <span className="text-muted-foreground">
                        (기한 {item.dueDate})
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
