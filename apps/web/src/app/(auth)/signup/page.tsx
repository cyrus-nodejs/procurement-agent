'use client';

import { useState } from 'react';

export default function SignupPage() {
  const [form, setForm] =
    useState({
      name: '',
      email: '',
      password: '',
    });

  async function signup() {
    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify(
          form,
        ),
      },
    );
  }

  return (
    <div>
      <input
        placeholder="Name"
        onChange={(e) =>
          setForm({
            ...form,
            name:
              e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        onChange={(e) =>
          setForm({
            ...form,
            email:
              e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setForm({
            ...form,
            password:
              e.target.value,
          })
        }
      />

      <button
        onClick={signup}
      >
        Sign Up
      </button>
    </div>
  );
}