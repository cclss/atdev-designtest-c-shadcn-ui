"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const ADMIN_NAV_LINKS = [
  { href: "/admin", label: "목록" },
  { href: "/admin/dashboard", label: "대시보드" },
  { href: "/admin/new", label: "신규 등록" },
] as const

/**
 * 관리자 쪽 화면 간 이동을 위한 상단 내비게이션. 목록/대시보드/신규 등록
 * 화면이 서로 클릭으로 오갈 수 있도록 각 화면 상단에서 재사용한다.
 */
export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-4 border-b pb-3 text-sm">
      {ADMIN_NAV_LINKS.map((link) => {
        const isActive =
          link.href === "/admin"
            ? pathname === "/admin"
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
