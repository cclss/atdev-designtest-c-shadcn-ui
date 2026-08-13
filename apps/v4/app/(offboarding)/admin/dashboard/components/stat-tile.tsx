import Link from "next/link"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/registry/new-york-v4/ui/card"

/**
 * A single KPI number for the admin dashboard: a sentence-case label and a
 * large semibold value, optionally linking to where that number came from.
 * `tone="destructive"` reuses the same semantic color status-badge already
 * uses for "지연" (see components/status-badge.tsx) — no new palette.
 */
export function StatTile({
  label,
  value,
  href,
  tone = "default",
}: {
  label: string
  value: number
  href?: string
  tone?: "default" | "destructive"
}) {
  const tile = (
    <Card
      className={cn(href && "transition-colors hover:bg-accent/50")}
    >
      <CardContent className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p
          className={cn(
            "text-3xl font-semibold",
            tone === "destructive" && value > 0 && "text-destructive"
          )}
        >
          {value}
        </p>
      </CardContent>
    </Card>
  )

  if (!href) {
    return tile
  }

  return (
    <Link href={href} className="block" aria-label={`${label}: ${value}`}>
      {tile}
    </Link>
  )
}
