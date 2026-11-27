"use client";

import { motion } from "motion/react";
import {
  ArrowLeft,
  Blocks,
  Globe,
  Inbox,
  LogOut,
  RefreshCw,
  Search,
  Send,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LogoMark } from "@/components/site/Logo";
import { KIND_BY_ID, STATUSES, STATUS_META, type ProjectKind, type ProjectStatus } from "@/lib/catalog";
import type { AdminProject } from "@/lib/types";
import { formatMoney, RelativeTime } from "./LocalTime";
import ProjectDetail from "./ProjectDetail";

type Filter = "all" | "open" | ProjectStatus;
type KindFilter = "all" | ProjectKind;
type Sort = "newest" | "oldest";

export const KIND_ICONS: Record<string, LucideIcon> = {
  website: Globe,
  telegram_bot: Send,
  other: Blocks,
  mobile_app: Smartphone,
};

/** How often the list refreshes itself while the tab is visible. */
const AUTO_REFRESH_MS = 60_000;

/** Compact budget for the list card — a range must not read as a single figure. */
function budgetChip(p: AdminProject): string {
  if (p.budgetUnknown) return "no budget";
  const { budgetMin: min, budgetMax: max, budgetCurrency: cur } = p;
  if (min == null && max == null) return "—";
  if (min != null && max != null && min !== max) {
    return `${formatMoney(min)}–${formatMoney(max)} ${cur}`;
  }
  return `${formatMoney((min ?? max)!)} ${cur}`;
}

const WEEK = 7 * 24 * 60 * 60 * 1000;

export default function AdminDashboard({ projects }: { projects: AdminProject[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const [kind, setKind] = useState<KindFilter>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshedAt, setRefreshedAt] = useState(() => Date.now());
  const searchRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // On desktop both panes are visible, so opening the newest request is
  // helpful. On mobile the detail pane replaces the list, so doing the same
  // would hide the list behind a request the user never asked for.
  useEffect(() => {
    if (selectedId || projects.length === 0) return;
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setSelectedId(projects[0].id);
    }
  }, [projects, selectedId]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    router.refresh();
    setRefreshedAt(Date.now());
    setTimeout(() => setRefreshing(false), 700);
  }, [router]);

  // New requests show up without a reload — but only while the tab is being
  // looked at, so an idle tab doesn't hit the database all night.
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, AUTO_REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - refreshedAt > AUTO_REFRESH_MS) refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh, refreshedAt]);

  const stats = useMemo(() => {
    const by: Record<string, number> = {};
    for (const s of STATUSES) by[s] = 0;
    let week = 0;
    const now = Date.now();
    for (const p of projects) {
      by[p.status] = (by[p.status] ?? 0) + 1;
      if (now - new Date(p.createdAt).getTime() < WEEK) week++;
    }
    return { by, week, open: (by.accepted ?? 0) + (by.in_progress ?? 0) };
  }, [projects]);

  const kinds = useMemo(() => {
    const present = new Set(projects.map((p) => p.kind));
    return (["website", "telegram_bot", "other", "mobile_app"] as ProjectKind[]).filter((k) => present.has(k));
  }, [projects]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (filter === "open" && p.status !== "accepted" && p.status !== "in_progress") return false;
      if (filter !== "all" && filter !== "open" && p.status !== filter) return false;
      if (kind !== "all" && p.kind !== kind) return false;
      if (!q) return true;
      return [p.ref, p.title, p.summary, p.contactName, p.contactValue, p.adminNotes ?? ""].some((v) =>
        v.toLowerCase().includes(q),
      );
    });
    return sort === "oldest" ? [...list].reverse() : list;
  }, [projects, filter, kind, sort, query]);

  // Keep the selection valid as filters narrow the list.
  const selected =
    visible.find((p) => p.id === selectedId) ?? projects.find((p) => p.id === selectedId) ?? null;

  // Keyboard: j / k move through the list, / jumps to search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) {
        if (e.key === "Escape") target.blur();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (e.key !== "j" && e.key !== "k") return;
      if (!visible.length) return;
      const i = visible.findIndex((p) => p.id === selectedId);
      const next = e.key === "j" ? Math.min(visible.length - 1, i + 1) : Math.max(0, i === -1 ? 0 : i - 1);
      setSelectedId(visible[next].id);
      listRef.current
        ?.querySelector<HTMLElement>(`[data-id="${visible[next].id}"]`)
        ?.scrollIntoView({ block: "nearest" });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, selectedId]);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const statCards: { id: Filter; label: string; value: number; tone: string }[] = [
    { id: "new", label: "New", value: stats.by.new ?? 0, tone: "text-sky-200" },
    { id: "open", label: "In work", value: stats.open, tone: "text-amber-200" },
    { id: "done", label: "Done", value: stats.by.done ?? 0, tone: "text-violet-200" },
    { id: "rejected", label: "Rejected", value: stats.by.rejected ?? 0, tone: "text-rose-200" },
  ];

  return (
    <div className="relative min-h-[100svh]">
      {/* Muted version of the site's ambience — this is a workspace. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 55% at 85% 0%, rgba(95,139,255,.22) 0%, transparent 60%)," +
            "radial-gradient(55% 45% at 5% 10%, rgba(108,242,200,.10) 0%, transparent 60%)," +
            "#070b1d",
        }}
      />

      <header className="sticky top-0 z-30 border-b border-white/8 bg-ink-950/75 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-4 py-3">
          <span className="relative grid size-9 shrink-0 place-items-center">
            <span className="absolute inset-0 rounded-[11px] bg-[conic-gradient(from_0deg,var(--color-prism-a),var(--color-prism-b),var(--color-prism-c),var(--color-prism-a))]" />
            <span className="absolute inset-[1.5px] rounded-[9.5px] bg-ink-950" />
            <LogoMark className="relative size-5" />
          </span>

          <div className="min-w-0">
            <h1 className="text-[15px] font-semibold tracking-tight text-white">Requests</h1>
            <p className="text-[11px] text-haze-400">
              {projects.length} total · {stats.week} this week · updated <RelativeTime iso={new Date(refreshedAt).toISOString()} />
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={refresh}
              aria-label="Refresh"
              title="Refresh"
              className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[.04] text-haze-300 transition hover:text-white"
            >
              <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.04] px-3.5 py-2 text-[13px] text-haze-200 transition hover:text-white"
            >
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 pt-4">
        {/* At a glance; each card is also a filter. */}
        <div className={`grid grid-cols-2 gap-2.5 sm:grid-cols-4 ${selected ? "hidden lg:grid" : ""}`}>
          {statCards.map((s) => {
            const on = filter === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setFilter(on ? "all" : s.id)}
                aria-pressed={on}
                className={`glass rounded-2xl px-4 py-3 text-left transition ${
                  on ? "border-white/40 shadow-[0_0_0_1px_rgba(255,255,255,.25)]" : "hover:border-white/25"
                }`}
              >
                <span className="block text-[11px] uppercase tracking-[0.14em] text-haze-400">{s.label}</span>
                <span className={`mt-1 block font-heading text-[26px] font-semibold leading-none tracking-[-0.04em] ${s.tone}`}>
                  {s.value}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-4 p-4 lg:grid-cols-[minmax(320px,400px)_1fr]">
        {/* list */}
        <div className={`flex min-w-0 flex-col gap-3 ${selected ? "hidden lg:flex" : "flex"}`}>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-haze-400" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, ref, contact, notes…"
              className="w-full rounded-xl border border-white/10 bg-white/[.04] py-2.5 pl-10 pr-10 text-[13.5px] text-white outline-none transition placeholder:text-haze-400 focus:border-prism-a/60"
            />
            <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-white/15 px-1.5 font-mono text-[10px] text-haze-400 lg:block">
              /
            </kbd>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(["all", ...STATUSES] as Filter[]).map((f) => {
              const on = filter === f;
              const label = f === "all" ? "All" : f === "open" ? "In work" : STATUS_META[f as ProjectStatus].label;
              const count = f === "all" ? projects.length : (stats.by[f] ?? 0);
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] transition ${
                    on
                      ? "border-white/30 bg-white/[.10] text-white"
                      : "border-white/10 bg-white/[.03] text-haze-300 hover:text-white"
                  }`}
                >
                  {label}
                  <span className="ml-1.5 text-haze-400">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            {kinds.length > 1 &&
              (["all", ...kinds] as KindFilter[]).map((k) => {
                const on = kind === k;
                const Icon = k === "all" ? null : KIND_ICONS[k];
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKind(k)}
                    title={k === "all" ? "All types" : KIND_BY_ID[k].label}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] transition ${
                      on
                        ? "border-white/30 bg-white/[.10] text-white"
                        : "border-white/10 bg-white/[.03] text-haze-300 hover:text-white"
                    }`}
                  >
                    {Icon ? <Icon className="size-3.5" /> : "All types"}
                  </button>
                );
              })}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              aria-label="Sort"
              className="ml-auto h-8 rounded-lg border border-white/10 bg-ink-900 px-2 text-[12px] text-haze-200 outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          <div
            ref={listRef}
            className="hide-scrollbar space-y-2 overflow-y-auto pb-6 lg:max-h-[calc(100svh-300px)]"
          >
            {visible.length === 0 && (
              <div className="glass flex flex-col items-center rounded-2xl px-6 py-14 text-center">
                <Inbox className="size-7 text-haze-400" strokeWidth={1.4} />
                <p className="mt-3 text-sm text-haze-200">
                  {projects.length === 0 ? "No requests yet." : "Nothing matches that."}
                </p>
                <p className="mt-1 text-[12.5px] text-haze-400">
                  {projects.length === 0
                    ? "They'll appear here the moment someone finishes the chat."
                    : "Try a different search or filter."}
                </p>
              </div>
            )}

            {visible.map((p, i) => {
              const meta = STATUS_META[p.status as ProjectStatus] ?? STATUS_META.new;
              const on = selected?.id === p.id;
              const Icon = KIND_ICONS[p.kind] ?? Blocks;
              const fresh = p.status === "new";
              return (
                <motion.button
                  key={p.id}
                  data-id={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(i * 0.025, 0.25) }}
                  className={`glass relative w-full overflow-hidden rounded-2xl p-3.5 text-left transition-all duration-300 ${
                    on ? "border-prism-a/50 shadow-[0_0_0_1px_rgba(108,242,200,.35)]" : "hover:border-white/25"
                  }`}
                >
                  {fresh && <span className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-sky-300" aria-hidden />}
                  <div className="flex items-center gap-2">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[.05] text-haze-200">
                      <Icon className="size-3.5" />
                    </span>
                    <span className="font-mono text-[10.5px] tracking-widest text-haze-400">{p.ref}</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-px text-[10px] ${meta.tone}`}
                    >
                      <span className={`size-1 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </span>
                    <span className="ml-auto text-[10.5px] text-haze-400">
                      <RelativeTime iso={p.createdAt} />
                    </span>
                  </div>

                  <p className={`mt-2 line-clamp-1 text-[14px] text-white ${fresh ? "font-semibold" : "font-medium"}`}>
                    {p.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-haze-400">{p.summary}</p>

                  <div className="mt-2 flex items-center gap-2 text-[11px] text-haze-300">
                    <span className="truncate">{p.contactName}</span>
                    {p.locale && (
                      <span className="shrink-0 font-mono text-[10px] uppercase text-haze-400">{p.locale}</span>
                    )}
                    <span className="ml-auto shrink-0 rounded-full border border-white/8 bg-white/[.04] px-2 py-0.5">
                      {budgetChip(p)}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <p className="hidden text-center text-[11px] text-haze-400 lg:block">
            <kbd className="font-mono">j</kbd> / <kbd className="font-mono">k</kbd> to move ·{" "}
            <kbd className="font-mono">/</kbd> to search
          </p>
        </div>

        {/* detail */}
        <div className={`min-w-0 ${selected ? "block" : "hidden lg:block"}`}>
          {selected ? (
            <div className="glass-strong overflow-hidden rounded-2xl lg:sticky lg:top-[76px] lg:h-[calc(100svh-180px)]">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="flex items-center gap-2 border-b border-white/8 px-4 py-2.5 text-[13px] text-haze-300 transition hover:text-white lg:hidden"
              >
                <ArrowLeft className="size-4" />
                All requests
              </button>
              <ProjectDetail project={selected} />
            </div>
          ) : (
            <div className="glass flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl px-6 py-20 text-center">
              <Inbox className="size-8 text-haze-400" strokeWidth={1.3} />
              <p className="mt-4 text-sm text-haze-200">Select a request</p>
              <p className="mt-1 text-[12.5px] text-haze-400">Pick one from the list to see the full brief.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
