"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

import { AdminNav } from "@/app/(offboarding)/admin/components/admin-nav"
import { EmployeeTable } from "@/app/(offboarding)/admin/components/employee-table"
import {
  EMPLOYEE_STATUS_FILTER_OPTIONS,
  filterEmployees,
  type EmployeeSearchFilter,
} from "@/app/(offboarding)/admin/lib/selectors"
import { RouteGuardFallback } from "@/app/(offboarding)/components/route-guard-fallback"
import { isAdminSideRole } from "@/lib/offboarding/accounts"
import { useAuth } from "@/lib/offboarding/auth-context"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Input } from "@/registry/new-york-v4/ui/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/new-york-v4/ui/native-select"

/**
 * 퇴사 예정자 목록: 이름/소속/마지막근무일/진행률/상태를 보여주고,
 * 이름·소속 검색과 상태 필터를 지원한다. 행을 클릭하면 상세로 이동한다.
 */
export default function AdminHomePage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { employees, checklistItems } = useOffboardingData()
  const [filter, setFilter] = useState<EmployeeSearchFilter>({
    query: "",
    status: "all",
  })

  useEffect(() => {
    if (!user) {
      router.replace("/login")
      return
    }
    if (!isAdminSideRole(user.role)) {
      router.replace("/employee")
    }
  }, [user, router])

  const filteredEmployees = useMemo(
    () => filterEmployees(employees, filter),
    [employees, filter]
  )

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
            퇴사 예정자 목록
          </h1>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          로그아웃
        </Button>
      </div>

      <AdminNav />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          placeholder="이름 또는 소속 검색"
          value={filter.query}
          onChange={(event) =>
            setFilter((current) => ({ ...current, query: event.target.value }))
          }
          className="sm:max-w-xs"
          aria-label="이름 또는 소속 검색"
        />
        <NativeSelect
          value={filter.status}
          onChange={(event) =>
            setFilter((current) => ({
              ...current,
              status: event.target.value as EmployeeSearchFilter["status"],
            }))
          }
          className="sm:max-w-40"
          aria-label="상태 필터"
        >
          {EMPLOYEE_STATUS_FILTER_OPTIONS.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>

      <EmployeeTable
        employees={filteredEmployees}
        checklistItems={checklistItems}
        onRowSelect={(employeeId) => router.push(`/admin/${employeeId}`)}
      />
    </div>
  )
}
