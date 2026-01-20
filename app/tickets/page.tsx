"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";
import { useRouter } from "next/navigation";

type Ticket = {
  id: string;
  title: string;
  description: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  createdAt: string;
};

export default function TicketsPage() {
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const data = await apiFetch("/tickets");
      setTickets(data);
    } catch (e: any) {
      setError(e.message);
      // if not logged in, send to login
      if (e.message.includes("Missing token") || e.message.includes("HTTP 401")) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="min-h-screen p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tickets</h1>
        <div className="flex gap-3">
          <Link className="rounded border px-3 py-2" href="/tickets/new">
            + New Ticket
          </Link>
          <Link className="rounded border px-3 py-2" href="/dashboard">
            Dashboard
          </Link>
        </div>
      </div>

      {loading && <p className="mt-6">Loading...</p>}

      {error && (
        <div className="mt-6 rounded border border-red-500 p-4">
          <p className="text-red-400">Error: {error}</p>
          <button onClick={load} className="mt-3 rounded border px-3 py-2">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="mt-6 space-y-3">
          {tickets.length === 0 ? (
            <p>No tickets yet. Create one.</p>
          ) : (
            tickets.map((t) => (
              <Link
                key={t.id}
                href={`/tickets/${t.id}`}
                className="block rounded-lg border p-4 hover:bg-white/5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{t.title}</p>
                  <div className="flex gap-2 text-sm">
                    <span className="rounded border px-2 py-0.5">{t.priority}</span>
                    <span className="rounded border px-2 py-0.5">{t.status}</span>
                  </div>
                </div>
                <p className="mt-2 text-sm text-gray-400 line-clamp-2">
                  {t.description}
                </p>
              </Link>
            ))
          )}
        </div>
      )}
    </main>
  );
}
