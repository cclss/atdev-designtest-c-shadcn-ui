"use client"

import {
  CHECKLIST_CATEGORY_LABELS,
  sortChecklistItems,
} from "@/app/(offboarding)/admin/lib/selectors"
import type { ChecklistItem } from "@/lib/offboarding/types"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import { Input } from "@/registry/new-york-v4/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/new-york-v4/ui/table"

/**
 * 회수 항목 체크리스트: 계정 권한/장비/출입증/법인카드/문서 반납 5개 유형을
 * 고정 순서로 표시하며, 담당자·기한을 즉시 수정하고 완료 여부를 토글할 수 있다.
 */
export function ChecklistTable({
  items,
  onAssigneeChange,
  onDueDateChange,
  onToggleComplete,
}: {
  items: ChecklistItem[]
  onAssigneeChange: (itemId: string, assignee: string) => void
  onDueDateChange: (itemId: string, dueDate: string) => void
  onToggleComplete: (itemId: string, completed: boolean) => void
}) {
  if (items.length === 0) {
    return (
      <p className="py-6 text-sm text-muted-foreground">
        등록된 회수 항목이 없습니다.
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
          <TableHead>완료</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedItems.map((item) => (
          <TableRow key={item.id} data-state={item.status}>
            <TableCell className="whitespace-nowrap text-muted-foreground">
              {CHECKLIST_CATEGORY_LABELS[item.category]}
            </TableCell>
            <TableCell className="font-medium">{item.title}</TableCell>
            <TableCell>
              <Input
                value={item.assignee}
                onChange={(event) =>
                  onAssigneeChange(item.id, event.target.value)
                }
                aria-label={`${item.title} 담당자`}
                className="h-8 min-w-32"
              />
            </TableCell>
            <TableCell>
              <Input
                type="date"
                value={item.dueDate}
                onChange={(event) =>
                  onDueDateChange(item.id, event.target.value)
                }
                aria-label={`${item.title} 기한`}
                className="h-8 min-w-36"
              />
            </TableCell>
            <TableCell>
              <Checkbox
                checked={item.status === "completed"}
                onCheckedChange={(checked) =>
                  onToggleComplete(item.id, checked === true)
                }
                aria-label={`${item.title} 완료 여부`}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
