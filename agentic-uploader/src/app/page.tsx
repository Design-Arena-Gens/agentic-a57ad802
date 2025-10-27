import { readUploadLog } from "@/lib/storage";
import { AgentDashboard } from "@/components/agent-dashboard";

export default async function Home() {
  const log = await readUploadLog();

  return (
    <div className="min-h-screen bg-slate-100 py-16">
      <div className="mx-auto max-w-5xl space-y-10 px-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">
            Shorts Automation Control Center
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Monitor queued assets, trigger uploads on demand, and keep tabs on
            the performance of every YouTube Short you ship.
          </p>
        </header>
        <AgentDashboard initialLog={log} />
      </div>
    </div>
  );
}
