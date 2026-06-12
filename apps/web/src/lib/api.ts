const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem(
          'accessToken',
        )
      : null;

  const response =
    await fetch(
      `${API_URL}${path}`,
      {
        ...options,

        headers: {
          'Content-Type':
            'application/json',

          ...(token && {
            Authorization: `Bearer ${token}`,
          }),

          ...options?.headers,
        },
      },
    );

  if (!response.ok) {
    throw new Error(
      'Request failed',
    );
  }

  return response.json();
}