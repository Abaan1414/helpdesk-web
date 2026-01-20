"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function TicketDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [ticket, setTicket] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [posting, setPosting] = useState(false);

  async function load() {
    setError(null);
    try {
      const data = await apiFetch(`/tickets/${id}`);
      setTicket(data);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function addComment(e: React.FormEvent) {
    e.preventDefault();
    setPosting(true);
    setError(null);

    try {
      await apiFetch(`/tickets/${id}/comments`, {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      setMessage("");
      await load();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setPosting(false);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Ticket</h1>
        <Link className="rounded border px-3 py-2" href="/tickets">Back</Link>
      </div>

      {error && <p className="mt-4 text-red-400">Error: {error}</p>}
      {!ticket && !error && <p className="mt-4">Loading...</p>}

      {ticket && (
        <div className="mt-6 space-y-4">
          <div className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-lg">{ticket.title}</p>
              <div className="flex gap-2 text-sm">
                <span className="rounded border px-2 py-0.5">{ticket.priority}</span>
                <span className="rounded border px-2 py-0.5">{ticket.status}</span>
              </div>
            </div>
            <p className="mt-3 text-gray-300 whitespace-pre-wrap">{ticket.description}</p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="font-semibold">Comments</p>

            <div className="mt-3 space-y-3">
              {(ticket.comments ?? []).length === 0 ? (
                <p className="text-gray-400 text-sm">No comments yet.</p>
              ) : (
                ticket.comments.map((c: any) => (
                  <div key={c.id} className="rounded border p-3">
                    <p className="text-sm text-gray-400">
                      {c.author?.name ?? "User"} • {new Date(c.createdAt).toLocaleString()}
                    </p>
                    <p className="mt-2">{c.message}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={addComment} className="mt-4 flex gap-2">
              <input
                className="flex-1 border rounded p-2 bg-transparent"
                placeholder="Write a comment..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button disabled={posting} className="rounded bg-white text-black px-4 disabled:opacity-60">
                {posting ? "..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
