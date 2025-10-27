"use client";

import { useState, useTransition } from "react";
import type { UploadLogEntry } from "@/lib/config";

type AgentDashboardProps = {
  initialLog: UploadLogEntry[];
};

export function AgentDashboard({ initialLog }: AgentDashboardProps) {
  const [log, setLog] = useState(initialLog);
  const [messages, setMessages] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const runAgent = () => {
    startTransition(async () => {
      const response = await fetch("/api/agent", { method: "POST" });
      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          `Agent run failed: ${response.statusText}`,
        ]);
        return;
      }

      const payload = await response.json();
      setLog(payload.latestLog);
      setMessages((prev) => [...prev, ...payload.messages]);
    });
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">
              YouTube Shorts Automation Agent
            </h2>
            <p className="text-sm text-zinc-600">
              Scan, enrich, watermark, and schedule uploads automatically.
            </p>
          </div>
          <button
            className="rounded-full bg-black px-6 py-2 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
            onClick={runAgent}
            disabled={isPending}
          >
            {isPending ? "Running…" : "Run Agent"}
          </button>
        </header>
      </section>

      {messages.length > 0 && (
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
          <h3 className="mb-2 font-medium">Recent activity</h3>
          <ul className="space-y-1">
            {messages.map((message, index) => (
              <li key={`${message}-${index}`}>• {message}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-zinc-900">Upload log</h3>
        <p className="mb-4 text-sm text-zinc-500">
          Track processed videos, scheduled times, and performance metrics.
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
            <thead>
              <tr>
                <th className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  Title
                </th>
                <th className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  Status
                </th>
                <th className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  Scheduled
                </th>
                <th className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  Uploaded
                </th>
                <th className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  Metrics
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm text-zinc-800">
              {log.map((entry) => (
                <tr key={`${entry.videoPath}-${entry.scheduledAt || ""}`}>
                  <td className="max-w-xs truncate px-3 py-2 font-medium">
                    {entry.title}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                        entry.status === "uploaded"
                          ? "bg-emerald-100 text-emerald-700"
                          : entry.status === "scheduled"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs text-zinc-500">
                    {entry.scheduledAt ? new Date(entry.scheduledAt).toLocaleString() : "-"}
                  </td>
                  <td className="px-3 py-2 text-xs text-zinc-500">
                    {entry.uploadedAt ? new Date(entry.uploadedAt).toLocaleString() : "-"}
                  </td>
                  <td className="px-3 py-2 text-xs text-zinc-600">
                    {entry.metrics
                      ? `${entry.metrics.views} views · ${entry.metrics.likes} likes`
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
