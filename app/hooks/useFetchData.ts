// app/hooks/useFetchData.ts
"use client";

import useSWR from "swr";

const fetcher = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `Fetch error: ${res.status}`);
  }
  return res.json();
};

export function useFetchData<T>(endpoint: string) {
  const { data, error, isLoading } = useSWR<T>(endpoint, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 86400 * 1000,
  });

  return {
    data,
    loading: isLoading,
    error: error?.message || null,
  };
}
