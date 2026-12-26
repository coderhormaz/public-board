"use client";

import { useEffect, useState, useTransition } from "react";

interface Entry {
  id: number;
  name: string;
  address: string;
  created_at: string;
}

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function fetchEntries() {
    const res = await fetch("/api/entries");
    if (res.ok) {
      const data: Entry[] = await res.json();
      setEntries(data);
    }
  }

  useEffect(() => {
    let isMounted = true;

    async function loadEntries() {
      const res = await fetch("/api/entries");
      if (res.ok) {
        const data: Entry[] = await res.json();
        if (isMounted) {
          setEntries(data);
        }
      }
    }

    void loadEntries();
    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    startTransition(async () => {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, address }),
      });

      if (res.ok) {
        setName("");
        setAddress("");
        setSuccess(true);
        await fetchEntries();
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const data = await res.json();
        setError(data.error ?? "Something went wrong");
      }
    });
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <div className="space-y-8">
      {/* Submit Form */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-slate-700 mb-4">
          Add Your Entry
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-slate-600 mb-1"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-slate-600 mb-1"
            >
              Address
            </label>
            <textarea
              id="address"
              placeholder="e.g. 123 Main Street, Springfield, USA"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              maxLength={500}
              rows={3}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 placeholder-slate-400 text-sm resize-none"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 text-sm bg-green-50 border border-green-200 rounded-lg px-3 py-2">
              ✓ Entry added successfully!
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 px-6 rounded-lg transition-colors text-sm"
          >
            {isPending ? "Submitting…" : "Share with Everyone"}
          </button>
        </form>
      </section>

      {/* Entries List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-700">
            All Entries{" "}
            <span className="text-slate-400 font-normal text-base">
              ({entries.length})
            </span>
          </h2>
          <button
            onClick={fetchEntries}
            className="text-sm text-blue-600 hover:text-blue-800 underline-offset-2 hover:underline"
          >
            Refresh
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-sm">No entries yet. Be the first to share!</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm px-5 py-4 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">
                    {entry.name}
                  </span>
                  <span className="text-xs text-slate-400">
                    {formatDate(entry.created_at)}
                  </span>
                </div>
                <p className="text-sm text-slate-600 whitespace-pre-line">
                  {entry.address}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
