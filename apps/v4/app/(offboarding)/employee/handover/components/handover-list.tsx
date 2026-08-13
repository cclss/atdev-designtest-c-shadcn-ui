import type { HandoverItem } from "@/lib/offboarding/types"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"

/**
 * 본인이 등록한 인수인계 항목 목록. 등록 폼과 같은 상위 상태(useOffboardingData)
 * 를 읽으므로 새로고침 없이 등록 즉시 이 목록에 반영된다.
 */
export function HandoverList({ items }: { items: HandoverItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">등록된 인수인계</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            등록된 인수인계 항목이 없습니다.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.id} className="rounded-md border p-3 text-sm">
                <p className="font-medium">
                  {item.description} → {item.recipient}
                </p>
                {item.note ? (
                  <p className="mt-1 text-muted-foreground">{item.note}</p>
                ) : null}
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(item.createdAt).toLocaleString("ko-KR")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
