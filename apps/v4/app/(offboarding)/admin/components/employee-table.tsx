"use client"

import Link from "next/link"

import { EmployeeStatusBadge } from "@/app/(offboarding)/admin/components/status-badge"
import { getChecklistProgress } from "@/app/(offboarding)/admin/lib/selectors"
import type { ChecklistItem, Employee } from "@/lib/offboarding/types"
import { Progress } from "@/registry/new-york-v4/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/new-york-v4/ui/table"

/**
 * 퇴사 예정자 목록 테이블: 이름/소속/마지막근무일/진행률/상태를 표시하고,
 * 행을 클릭하면 해당 직원의 상세(/admin/[id])로 이동한다.
 */
export function EmployeeTable({
  employees,
  checklistItems,
  onRowSelect,
}: {
  employees: Employee[]
  checklistItems: ChecklistItem[]
  onRowSelect: (employeeId: string) => void
}) {
  if (employees.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        조건에 맞는 퇴사 예정자가 없습니다.
      </p>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>이름</TableHead>
          <TableHead>소속</TableHead>
          <TableHead>마지막 근무일</TableHead>
          <TableHead>진행률</TableHead>
          <TableHead>상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees.map((employee) => {
          const progress = getChecklistProgress(
            checklistItems.filter((item) => item.employeeId === employee.id)
          )

          return (
            <TableRow
              key={employee.id}
              className="cursor-pointer"
              onClick={() => onRowSelect(employee.id)}
            >
              <TableCell className="font-medium">
                <Link
                  href={`/admin/${employee.id}`}
                  className="hover:underline"
                  onClick={(event) => event.stopPropagation()}
                >
                  {employee.name}
                </Link>
              </TableCell>
              <TableCell>{employee.department}</TableCell>
              <TableCell>{employee.lastWorkingDay}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress value={progress.percent} className="w-24" />
                  <span className="text-xs text-muted-foreground">
                    {progress.percent}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <EmployeeStatusBadge status={employee.status} />
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
