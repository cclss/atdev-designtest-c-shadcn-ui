import { Spinner } from "@/registry/new-york-v4/ui/spinner"

/**
 * 인증/역할 가드(useEffect 기반 리다이렉트)가 판단을 마치기 전 짧은 순간
 * 화면이 빈 채로 깜빡이지 않도록 보여주는 공용 로딩 상태. admin/employee
 * 쪽 모든 가드 화면이 `return null` 대신 이 컴포넌트를 재사용한다.
 */
export function RouteGuardFallback() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center">
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  )
}
