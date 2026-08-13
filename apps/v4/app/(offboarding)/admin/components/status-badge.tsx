import { EMPLOYEE_STATUS_LABELS } from "@/app/(offboarding)/admin/lib/selectors"
import type { EmployeeStatus } from "@/lib/offboarding/types"
import { Badge } from "@/registry/new-york-v4/ui/badge"

const EMPLOYEE_STATUS_VARIANT: Record<
  EmployeeStatus,
  "default" | "secondary" | "destructive"
> = {
  "in-progress": "secondary",
  delayed: "destructive",
  completed: "default",
}

/** Color-coded status indicator for an employee's offboarding progress. */
export function EmployeeStatusBadge({ status }: { status: EmployeeStatus }) {
  return (
    <Badge variant={EMPLOYEE_STATUS_VARIANT[status]}>
      {EMPLOYEE_STATUS_LABELS[status]}
    </Badge>
  )
}
