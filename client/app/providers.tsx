"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

/**
 * React Query Provider 설정
 *
 * 모든 컴포넌트에서 useQuery, useMutation을 사용할 수 있도록
 * QueryClient를 제공하는 Provider 컴포넌트
 */
export function Providers({ children }: { children: React.ReactNode }) {
  // QueryClient는 컴포넌트마다 새로 생성되지 않도록 useState 사용
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // 데이터가 fresh한 상태로 유지되는 시간 (5분)
            staleTime: 5 * 60 * 1000,
            // 캐시 데이터가 메모리에 유지되는 시간 (10분)
            gcTime: 10 * 60 * 1000,
            // 에러 발생 시 자동 재시도 비활성화 (개발 중에는 끄는 것이 편함)
            retry: false,
            // 윈도우 포커스 시 자동 refetch 비활성화
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* React Query Devtools - 개발 중에만 표시됨 */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
