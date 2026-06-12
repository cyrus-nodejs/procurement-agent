'use client';

import useSWR from 'swr';

export function useReports() {
  const {
    data,
    isLoading,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/reports`,
    (url:any) =>
      fetch(url).then((r) =>
        r.json(),
      ),
  );

  return {
    reports: data,
    isLoading,
  };
}