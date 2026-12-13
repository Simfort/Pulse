import { useState } from "react";
import type { CreateSiteData } from "./types";

interface AddMonitorModalProps {
  onClose: () => void;
  onSubmit: (data: CreateSiteData) => void;
  isPending: boolean;
}

export function AddMonitorModal({
  onClose,
  onSubmit,
  isPending,
}: AddMonitorModalProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    onSubmit({
      title: title.trim(),
      url: url.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-[#37332E] bg-[#22201D] p-6"
      >
        <h2 className="text-xl font-semibold text-[#EAE4DA]">
          Add monitor
        </h2>

        <p className="mt-1 text-sm text-[#A49B8F]">
          Add a website or API endpoint to monitor.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-[#A49B8F]">
              Monitor name
            </label>

            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Production API"
              className="w-full rounded-lg border border-[#37332E] bg-[#191816] px-3 py-2.5 text-sm text-[#EAE4DA] outline-none focus:border-[#D5A15C]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#A49B8F]">
              URL
            </label>

            <input
              required
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-[#37332E] bg-[#191816] px-3 py-2.5 text-sm text-[#EAE4DA] outline-none focus:border-[#D5A15C]"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-[#A49B8F] hover:bg-[#2C2925]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending || !title.trim() || !url.trim()}
            className="rounded-lg bg-[#D5A15C] px-4 py-2 text-sm font-medium text-[#191816] hover:bg-[#E2B574] disabled:opacity-50"
          >
            {isPending ? "Creating..." : "Create monitor"}
          </button>
        </div>
      </form>
    </div>
  );
}
