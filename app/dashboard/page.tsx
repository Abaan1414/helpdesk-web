"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const u = localStorage.getItem("user");

    if (!token || !u) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(u));
  }, [router]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  return (
    <main className="min-h-screen p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="flex gap-2">
          <Link className="rounded border px-3 py-1" href="/tickets">
            Tickets
          </Link>

          <button onClick={logout} className="rounded border px-3 py-1">
            Logout
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-lg border p-4">
        {user ? (
          <>
            <p className="font-semibold">Logged in as:</p>
            <pre className="mt-2 text-sm">{JSON.stringify(user, null, 2)}</pre>
          </>
        ) : (
          <p>Loading…</p>
        )}
      </div>
    </main>
  );
}
