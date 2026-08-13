import type { ReactNode } from "react"

import { AuthProvider } from "@/lib/offboarding/auth-context"
import { OffboardingDataProvider } from "@/lib/offboarding/data-context"

export default function OffboardingLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <AuthProvider>
      <OffboardingDataProvider>
        <div data-slot="offboarding-layout" className="min-h-svh bg-background">
          {children}
        </div>
      </OffboardingDataProvider>
    </AuthProvider>
  )
}
