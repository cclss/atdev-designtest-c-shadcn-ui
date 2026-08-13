"use client"

import { use, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { ChecklistTable } from "@/app/(offboarding)/admin/[id]/components/checklist-table"
import { EmployeeStatusBadge } from "@/app/(offboarding)/admin/components/status-badge"
import { getChecklistProgress } from "@/app/(offboarding)/admin/lib/selectors"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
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
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import { Progress } from "@/registry/new-york-v4/ui/progress"

export default function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: employeeId } = use(params)
  const router = useRouter()
  const { user, logout } = useAuth()
  const {
    getEmployeeById,
    getChecklistItemsByEmployee,
    updateChecklistItemStatus,
    updateChecklistItemAssignment,
    setManagerApproval,
  } = useOffboardingData()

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

  const employee = getEmployeeById(employeeId)

  function handleLogout() {
    logout()
    router.push("/login")
  }

  if (!employee) {
    return (
      <div className="mx-auto flex min-h-svh w-full max-w-4xl flex-col items-start gap-4 p-6">
        <p className="text-sm text-muted-foreground">
          해당 퇴사 예정자를 찾을 수 없습니다.
        </p>
        <Button variant="outline" asChild>
          <Link href="/admin">목록으로 돌아가기</Link>
        </Button>
      </div>
    )
  }

  const checklistItems = getChecklistItemsByEmployee(employeeId)
  const progress = getChecklistProgress(checklistItems)

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-4xl flex-col gap-6 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="text-sm text-muted-foreground hover:underline"
          >
            ← 목록으로
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">
            관리자 쪽 · {user.displayName}
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CardTitle className="text-xl">{employee.name}</CardTitle>
              <EmployeeStatusBadge status={employee.status} />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={employee.managerApproved}
                onCheckedChange={(checked) =>
                  setManagerApproval(employee.id, checked === true)
                }
                aria-label="부서장 승인"
              />
              부서장 승인{employee.managerApproved ? "됨" : " 대기"}
            </label>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">소속</dt>
              <dd>{employee.department}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">마지막 근무일</dt>
              <dd>{employee.lastWorkingDay}</dd>
            </div>
            <div className="col-span-2 sm:col-span-2">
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

          <ChecklistTable
            items={checklistItems}
            onAssigneeChange={(itemId, assignee) =>
              updateChecklistItemAssignment(itemId, { assignee })
            }
            onDueDateChange={(itemId, dueDate) =>
              updateChecklistItemAssignment(itemId, { dueDate })
            }
            onToggleComplete={(itemId, completed) =>
              updateChecklistItemStatus(
                itemId,
                completed ? "completed" : "pending"
              )
            }
          />
        </CardContent>
      </Card>
    </div>
  )
}
