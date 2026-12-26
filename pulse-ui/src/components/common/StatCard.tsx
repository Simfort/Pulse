
interface StatCardProps {
  label: string;
  value: string | number;
  description: string;
  accent?: string;
}

export function StatCard({
  label,
  value,
  description,
  accent = "#EAE4DA",
}: StatCardProps) {
  return (
    <div className="bg-[#22201D] border border-[#37332E] rounded-lg p-4">
      <p className="text-xs text-[#A49B8F]">{label}</p>

      <p
        className="text-2xl font-semibold mt-2 tracking-tight"
        style={{ color: accent }}
      >
        {value}
      </p>

      <p className="text-xs text-[#716B63] mt-1">
        {description}
      </p>
    </div>
  );
}
