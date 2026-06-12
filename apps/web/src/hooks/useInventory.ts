'use client';

import useSWR from 'swr';

export function useInventory() {
  const fetcher = (
    url: string,
  ) =>
    fetch(url).then((r) =>
      r.json(),
    );

  const {
    data,
    isLoading,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/inventory`,
    fetcher,
  );

  return {
    inventory: data,
    isLoading,
  };
}