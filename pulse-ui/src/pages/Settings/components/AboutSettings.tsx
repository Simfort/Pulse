import { Activity} from "lucide-react";

export function AboutSettings() {
  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D]">
      <div className="border-b border-[#37332E] p-4">
        <h2 className="text-sm font-semibold">About</h2>
        <p className="mt-1 text-xs text-[#716B63]">
          Application information
        </p>
      </div>

      <div className="divide-y divide-[#37332E]">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Activity size={18} className="text-[#D5A15C]" />
            <span className="text-sm">Pulse version</span>
          </div>

          <span className="text-xs text-[#A49B8F]">1.0.0</span>
        </div>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <span className="text-sm">Source code</span>
          </div>

          <span className="text-xs text-[#716B63]">
            Not configured
          </span>
        </div>
      </div>
    </section>
  );
}
