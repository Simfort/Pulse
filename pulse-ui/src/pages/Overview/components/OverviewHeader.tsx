import { Plus } from "lucide-react";

interface OverviewHeaderProps {
  onAddMonitor: () => void;
}

export function OverviewHeader({
  onAddMonitor,
}: OverviewHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold sm:text-2xl">
          Overview
        </h1>

        <p className="mt-1 text-sm text-[#A49B8F]">
          Monitor your infrastructure.
        </p>
      </div>

      <button
        onClick={onAddMonitor}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D5A15C] px-3 py-2.5 text-sm font-medium text-[#191816] transition-colors hover:bg-[#E2B574] sm:w-auto"
      >
        <Plus size={16} />
        Add monitor
      </button>
    </header>
  );
}
