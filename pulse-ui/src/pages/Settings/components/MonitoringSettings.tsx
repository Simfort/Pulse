import { Clock, Timer } from "lucide-react";

interface SettingRowProps {
  icon: React.ElementType;
  title: string;
  description: string;
  value: string;
}

function SettingRow({
  icon: Icon,
  title,
  description,
  value,
}: SettingRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#2C2925] text-[#D5A15C]">
          <Icon size={17} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-xs text-[#716B63]">
            {description}
          </p>
        </div>
      </div>

      <span className="shrink-0 rounded-md border border-[#37332E] px-3 py-1.5 text-xs text-[#A49B8F]">
        {value}
      </span>
    </div>
  );
}

export function MonitoringSettings() {
  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D]">
      <div className="border-b border-[#37332E] p-4">
        <h2 className="text-sm font-semibold">Monitoring</h2>
        <p className="mt-1 text-xs text-[#716B63]">
          Configure website monitoring behavior
        </p>
      </div>

      <div className="divide-y divide-[#37332E]">
        <SettingRow
          icon={Clock}
          title="Check interval"
          description="Time between consecutive monitoring cycles"
          value="60 seconds"
        />

        <SettingRow
          icon={Timer}
          title="Request timeout"
          description="Maximum duration of an HTTP request"
          value="10 seconds"
        />
      </div>
    </section>
  );
}
