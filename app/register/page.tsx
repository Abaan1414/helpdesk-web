"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const res = await fetch(`${apiUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMsg(data?.error ? JSON.stringify(data.error) : "Register failed");
      return;
    }

    router.push("/login");
  }

  return (
    <main className="min-h-screen p-8 flex items-center justify-center">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 rounded-xl border p-6">
        <h1 className="text-2xl font-bold">Register</h1>

        {msg && <p className="text-red-600 text-sm">{msg}</p>}

        <input className="w-full border rounded p-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="Password (min 6)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="w-full rounded bg-black text-white p-2">Create account</button>
      </form>
    </main>
  );
}
