"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const EMPLOYEE_NAV_LINKS = [
  { href: "/employee", label: "내 현황" },
  { href: "/employee/items", label: "회수 항목" },
  { href: "/employee/handover", label: "인수인계" },
] as const

/**
 * 퇴사자 쪽 화면 간 이동을 위한 상단 내비게이션. admin/components/admin-nav.tsx
 * 와 동일한 패턴(현재 경로 강조)이지만 퇴사자 쪽 3개 화면을 가리키는
 * 별도 컴포넌트 — 두 쪽이 같은 nav를 공유하지 않도록 분리한다.
 */
export function EmployeeNav() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-4 border-b pb-3 text-sm">
      {EMPLOYEE_NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/employee"
            ? pathname === "/employee"
            : pathname?.startsWith(link.href)

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "hover:text-foreground",
              isActive
                ? "font-medium text-foreground"
                : "text-muted-foreground"
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
