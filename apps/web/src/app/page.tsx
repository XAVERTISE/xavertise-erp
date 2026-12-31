"use client";

import { useCallback, useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  message: string;
};

export default function Home() {
  const [connection, setConnection] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  const [health, setHealth] = useState<HealthResponse | null>(null);

  const checkBackend = useCallback(async () => {
    setConnection("connecting");

    try {
      const response = await fetch("http://localhost:3001/health");

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data: HealthResponse = await response.json();

      setHealth(data);
      setConnection("connected");
    } catch {
      setHealth(null);
      setConnection("disconnected");
    }
  }, []);

useEffect(() => {
  const timer = setTimeout(() => {
    void checkBackend();
  }, 0);

  return () => clearTimeout(timer);
}, [checkBackend]);

  const statusStyles = {
    connecting: "bg-yellow-100 text-yellow-800",
    connected: "bg-green-100 text-green-800",
    disconnected: "bg-red-100 text-red-800",
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 py-12 text-white">
      <div className="w-full max-w-2xl">
        <header className="mb-12">
          <p className="text-sm font-semibold tracking-[0.3em] text-blue-400">
            XAVERTISE
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            ERP Platform
          </h1>
          <p className="mt-3 text-zinc-400">
            Open-source business management platform.
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="text-xl font-semibold">System Health</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Live connection status between frontend and backend.
          </p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="text-zinc-300">Backend API</span>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium capitalize ${statusStyles[connection]}`}
            >
              {connection}
            </span>
          </div>

          <div className="mt-5 rounded-xl bg-zinc-950 p-4">
            <p className="text-xs text-zinc-500">API Endpoint</p>
            <p className="mt-1 font-mono text-sm text-blue-300">
              GET http://localhost:3001/health
            </p>

            {health && (
              <div className="mt-4 border-t border-zinc-800 pt-4">
                <p className="text-xs text-zinc-500">API Response</p>
                <pre className="mt-2 overflow-x-auto text-sm text-green-400">
                  {JSON.stringify(health, null, 2)}
                </pre>
              </div>
            )}
          </div>

          <button
            onClick={() => void checkBackend()}
            disabled={connection === "connecting"}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {connection === "connecting" ? "Checking..." : "Retry Connection"}
          </button>
        </section>

        <footer className="mt-8 text-center text-xs text-zinc-600">
          XAVERTISE ERP · Development Environment
        </footer>
      </div>
    </main>
  );
}
