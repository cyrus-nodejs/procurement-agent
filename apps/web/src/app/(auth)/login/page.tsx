'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  async function login() {
    const response =
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        },
      );

    const data =
      await response.json();

    localStorage.setItem(
      'accessToken',
      data.accessToken,
    );

    router.push('/dashboard');
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1>Login</h1>

      <input
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(
            e.target.value,
          )
        }
      />

      <button onClick={login}>
        Login
      </button>
    </div>
  );
}