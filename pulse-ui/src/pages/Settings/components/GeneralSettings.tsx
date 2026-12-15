

export function GeneralSettings() {
  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D]">
      <div className="border-b border-[#37332E] p-4">
        <h2 className="text-sm font-semibold">General</h2>
        <p className="mt-1 text-xs text-[#716B63]">
          General application information
        </p>
      </div>

      <div className="divide-y divide-[#37332E]">
        <div className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="text-sm font-medium">Application name</p>
            <p className="mt-1 text-xs text-[#716B63]">
              Name of your monitoring application
            </p>
          </div>

          <span className="text-sm text-[#A49B8F]">Pulse</span>
        </div>

        <div className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="text-sm font-medium">Appearance</p>
            <p className="mt-1 text-xs text-[#716B63]">
              Current application theme
            </p>
          </div>

          <span className="rounded-md border border-[#37332E] px-3 py-1.5 text-xs text-[#A49B8F]">
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#D5A15C]" />
              Dark
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
