"use client"

import {
  CHECKLIST_CATEGORY_LABELS,
  sortChecklistItems,
} from "@/app/(offboarding)/employee/lib/selectors"
import type { ChecklistItem } from "@/lib/offboarding/types"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/new-york-v4/ui/table"

/**
 * 본인 회수 항목 목록. 담당자·기한은 관리자 쪽에서만 지정하므로 여기서는
 * 읽기 전용으로 보여주고, 처리 여부만 체크박스로 즉시 토글한다.
 */
export function ItemsTable({
  items,
  onToggleComplete,
}: {
  items: ChecklistItem[]
  onToggleComplete: (itemId: string, completed: boolean) => void
}) {
  if (items.length === 0) {
    return (
      <p className="py-6 text-sm text-muted-foreground">
        회수 항목이 없습니다.
      </p>
    )
  }

  const sortedItems = sortChecklistItems(items)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>유형</TableHead>
          <TableHead>항목</TableHead>
          <TableHead>담당자</TableHead>
          <TableHead>기한</TableHead>
          <TableHead>처리</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedItems.map((item) => (
          <TableRow key={item.id} data-state={item.status}>
            <TableCell className="whitespace-nowrap text-muted-foreground">
              {CHECKLIST_CATEGORY_LABELS[item.category]}
            </TableCell>
            <TableCell className="font-medium">{item.title}</TableCell>
            <TableCell className="text-muted-foreground">
              {item.assignee}
            </TableCell>
            <TableCell className="text-muted-foreground">
              {item.dueDate}
            </TableCell>
            <TableCell>
              <label className="flex items-center gap-2">
                <Checkbox
                  checked={item.status === "completed"}
                  onCheckedChange={(checked) =>
                    onToggleComplete(item.id, checked === true)
                  }
                  aria-label={`${item.title} 처리 여부`}
                />
                {item.status === "completed" ? "완료" : "미완료"}
              </label>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
