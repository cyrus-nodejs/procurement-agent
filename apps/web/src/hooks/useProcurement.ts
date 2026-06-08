'use client';

import { useEffect, useState } from 'react';

export function useProcurement() {
  const [data, setData] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function load() {
      const response =
        await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/procurement-tasks`,
        );

      const result =
        await response.json();

      setData(result);

      setLoading(false);
    }

    load();
  }, []);

  return {
    data,
    loading,
  };
}