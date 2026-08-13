import type { Metadata } from "next"

import { LoginForm } from "@/app/(offboarding)/login/components/login-form"

export const metadata: Metadata = {
  title: "로그인",
  description: "오프보딩 처리 시스템 로그인",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
