
import type { Site, MonitorData } from "../types";

interface MonitorInformationProps {
  site: Site;
  monitor: MonitorData;
}

function formatBytes(bytes: number) {
  if (bytes < 0) return "Unknown";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MonitorInformation({
  site,
  monitor,
}: MonitorInformationProps) {
  const rows = [
    { label: "Monitor ID", value: String(site.id) },
    { label: "Content length", value: formatBytes(monitor.content_length) },
    {
      label: "Created at",
      value: new Date(site.created_at).toLocaleString(),
    },
    { label: "URL", value: site.url },
  ];

  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D] p-5">
      <h2 className="text-sm font-medium text-[#EAE4DA]">
        Monitor information
      </h2>

      <div className="mt-4 divide-y divide-[#37332E]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 py-3 text-sm"
          >
            <span className="shrink-0 text-[#A49B8F]">
              {row.label}
            </span>

            <span className="max-w-[65%] truncate text-right font-mono text-[#EAE4DA]">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
