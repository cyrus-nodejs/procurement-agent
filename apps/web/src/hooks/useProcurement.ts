'use client';

import useSWR from 'swr';

export function useProcurement() {
  const {
    data,
    isLoading,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/procurement-tasks`,
    (url:any) =>
      fetch(url).then((r) =>
        r.json(),
      ),
  );

  return {
    tasks: data,
    isLoading,
  };
}