
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  Search,
  Plus,
  Trash2,
  Globe,
  ArrowUpDown,
  ArrowUpRight,
  CalendarDays,
  X,
} from "lucide-react";

import { monitorsApi } from "../features/monitors/api/monitors";
import { AddMonitorModal } from "../features/monitors/AddMonitorModal";
import type { CreateSiteData } from "../features/monitors/types";

type SortOption = "newest" | "oldest" | "name";

export function Monitors() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["monitors"],
    queryFn: monitorsApi.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateSiteData) => monitorsApi.create(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["monitors"] });
      setIsModalOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => monitorsApi.delete(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["monitors"] });
      setDeletingId(null);
    },
  });

  const monitors = data?.data ?? [];

  const filteredMonitors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...monitors]
      .filter((monitor) =>
        monitor.title.toLowerCase().includes(query) ||
        monitor.url.toLowerCase().includes(query)
      )
      .sort((a, b) => {
        switch (sortBy) {
          case "oldest":
            return new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime();

          case "name":
            return a.title.localeCompare(b.title);

          case "newest":
          default:
            return new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime();
        }
      });
  }, [monitors, search, sortBy]);

  function handleCreate(data: CreateSiteData) {
    createMutation.mutate(data);
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-[#A49B8F]">Loading monitors...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-[#C9786D]/30 bg-[#C9786D]/10 p-5">
        <p className="font-medium text-[#C9786D]">
          Failed to load monitors
        </p>
        <p className="mt-1 text-sm text-[#A49B8F]">
          {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-7">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-[#EAE4DA]">
            Monitors
          </h1>
          <p className="mt-1 text-sm text-[#A49B8F]">
            Manage your websites and API endpoints.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#D5A15C] px-4 py-2.5 text-sm font-medium text-[#191816] transition hover:bg-[#E2B574]"
        >
          <Plus size={16} />
          Add monitor
        </button>
      </header>

      {/* Summary */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#37332E] bg-[#22201D] p-4">
          <div className="flex items-center gap-2 text-[#A49B8F]">
            <Globe size={16} />
            <span className="text-xs">Total monitors</span>
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#EAE4DA]">
            {monitors.length}
          </p>
          <p className="mt-1 text-xs text-[#716B63]">
            Configured endpoints
          </p>
        </div>

        <div className="rounded-xl border border-[#37332E] bg-[#22201D] p-4">
          <div className="flex items-center gap-2 text-[#A49B8F]">
            <Search size={16} />
            <span className="text-xs">Search results</span>
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#EAE4DA]">
            {filteredMonitors.length}
          </p>
          <p className="mt-1 text-xs text-[#716B63]">
            Matching endpoints
          </p>
        </div>
      </section>

      {/* Mutation errors */}
      {(createMutation.isError || deleteMutation.isError) && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-3">
          <p className="text-sm text-[#C9786D]">
            {createMutation.error?.message ?? deleteMutation.error?.message}
          </p>
          <button
            onClick={() => {
              createMutation.reset();
              deleteMutation.reset();
            }}
            className="text-[#C9786D] hover:text-[#EAE4DA]"
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Toolbar and list */}
      <section className="overflow-hidden rounded-xl border border-[#37332E] bg-[#22201D]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#37332E] p-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-medium text-[#EAE4DA]">
              All monitors
            </h2>
            <p className="mt-1 text-xs text-[#A49B8F]">
              {monitors.length} configured endpoints
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#716B63]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search monitors..."
                className="w-full rounded-lg border border-[#37332E] bg-[#191816] py-2 pl-9 pr-3 text-sm text-[#EAE4DA] outline-none placeholder:text-[#716B63] focus:border-[#D5A15C] sm:w-56"
              />
            </div>

            <div className="relative">
              <ArrowUpDown
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#716B63]"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full appearance-none rounded-lg border border-[#37332E] bg-[#191816] py-2 pl-9 pr-8 text-sm text-[#A49B8F] outline-none focus:border-[#D5A15C] sm:w-40"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty state */}
        {filteredMonitors.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-[#2C2925]">
              <Globe size={22} className="text-[#716B63]" />
            </div>

            <p className="mt-4 text-sm font-medium text-[#EAE4DA]">
              {search ? "No monitors found" : "No monitors yet"}
            </p>

            <p className="mt-1 max-w-xs text-xs text-[#A49B8F]">
              {search
                ? "Try changing your search query."
                : "Add your first website or API endpoint to get started."}
            </p>

            {!search && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-5 flex items-center gap-2 rounded-lg bg-[#D5A15C] px-3 py-2 text-sm font-medium text-[#191816] transition hover:bg-[#E2B574]"
              >
                <Plus size={15} />
                Add monitor
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Table header */}
            <div className="hidden grid-cols-[minmax(0,1fr)_180px_100px] gap-4 border-b border-[#37332E] px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-[#716B63] sm:grid">
              <span>Monitor</span>
              <span>Created</span>
              <span className="text-right">Actions</span>
            </div>

            {/* Monitor rows */}
            <div className="divide-y divide-[#37332E]">
              {filteredMonitors.map((monitor) => (
                <div
                  key={monitor.id}
                  className="grid grid-cols-1 gap-3 px-5 py-4 transition hover:bg-[#2C2925]/60 sm:grid-cols-[minmax(0,1fr)_180px_100px] sm:items-center sm:gap-4"
                >
                  <Link
                    to={`/monitors/${monitor.id}`}
                    className="group flex min-w-0 items-center gap-3"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#2C2925]">
                      <Globe size={18} className="text-[#D5A15C]" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#EAE4DA] transition group-hover:text-[#D5A15C]">
                        {monitor.title}
                      </p>
                      <p className="mt-1 truncate font-mono text-xs text-[#716B63]">
                        {monitor.url}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={14}
                      className="ml-auto shrink-0 text-[#716B63] opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>

                  <div className="flex items-center gap-2 text-xs text-[#A49B8F]">
                    <CalendarDays size={14} className="text-[#716B63]" />
                    {new Date(monitor.created_at).toLocaleDateString()}
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/monitors/${monitor.id}`}
                      className="rounded-lg p-2 text-[#716B63] transition hover:bg-[#D5A15C]/10 hover:text-[#D5A15C]"
                      title="View details"
                    >
                      <ArrowUpRight size={16} />
                    </Link>

                    <button
                      onClick={() => setDeletingId(monitor.id)}
                      disabled={deleteMutation.isPending}
                      className="rounded-lg p-2 text-[#716B63] transition hover:bg-[#C9786D]/10 hover:text-[#C9786D] disabled:opacity-40"
                      title="Delete monitor"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Delete confirmation */}
      {deletingId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-xl border border-[#37332E] bg-[#22201D] p-5">
            <h2 className="text-lg font-semibold text-[#EAE4DA]">
              Delete monitor?
            </h2>

            <p className="mt-2 text-sm text-[#A49B8F]">
              This action cannot be undone. The monitor will be permanently deleted.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setDeletingId(null)}
                disabled={deleteMutation.isPending}
                className="rounded-lg border border-[#37332E] px-3 py-2 text-sm text-[#A49B8F] transition hover:bg-[#2C2925]"
              >
                Cancel
              </button>

              <button
                onClick={() => deleteMutation.mutate(deletingId)}
                disabled={deleteMutation.isPending}
                className="rounded-lg bg-[#C9786D] px-3 py-2 text-sm font-medium text-[#191816] transition hover:bg-[#D98A7F] disabled:opacity-50"
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add monitor modal */}
      {isModalOpen && (
        <AddMonitorModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreate}
          isPending={createMutation.isPending}
        />
      )}
    </div>
  );
}
