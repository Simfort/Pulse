
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-[#37332E] bg-[#22201D] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#A49B8F]">{label}</p>
        <Icon size={18} className="text-[#D5A15C]" />
      </div>

      <p className="mt-4 text-2xl font-semibold text-[#EAE4DA]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[#716B63]">
        {description}
      </p>
    </div>
  );
}
