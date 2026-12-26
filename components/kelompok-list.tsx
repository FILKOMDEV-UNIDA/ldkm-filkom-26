"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Maximize2,
  MessageCircle,
  Search,
  UserRound,
  UserRoundCheck,
  X,
} from "lucide-react";
import {
  kelompokList,
  type Kelompok,
  mentorList,
} from "@/lib/kelompok";

const rowGrid =
  "grid grid-cols-[32px_minmax(0,1fr)_26px] items-center gap-x-[10px] sm:grid-cols-[44px_140px_minmax(0,1fr)_minmax(0,1fr)_26px] sm:gap-x-[10px] lg:grid-cols-[44px_140px_180px_180px_minmax(0,1fr)_26px] lg:gap-x-[14px]";

type FilterSelectProps = {
  icon: typeof UserRoundCheck;
  label: string;
  ariaLabel: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

function FilterSelect({
  icon: Icon,
  label,
  ariaLabel,
  value,
  options,
  onChange,
}: FilterSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full shrink-0 sm:w-fit">
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center gap-2.5 rounded-[3px] bg-surface px-4 py-[12px] outline outline-2 outline-line transition-colors [outline-offset:-1px] hover:outline-forest focus-visible:outline-forest sm:w-fit"
      >
        <Icon aria-hidden="true" className="h-[15px] w-[15px] shrink-0 text-forest" />
        <span className="whitespace-nowrap font-body text-[13px] font-semibold text-ink">
          {label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-[14px] w-[14px] shrink-0 text-muted transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-[calc(100%+8px)] z-30 flex max-h-[300px] w-full min-w-[220px] flex-col gap-1 overflow-y-auto rounded-[3px] bg-surface p-2 shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:w-max sm:min-w-full"
        >
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex w-full items-center justify-between gap-4 whitespace-nowrap rounded-[2px] px-3.5 py-[11px] text-left font-body text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest ${
                  selected
                    ? "bg-chip font-semibold text-forest"
                    : "text-ink hover:bg-chip-soft"
                }`}
              >
                <span>{option.label}</span>
                {selected ? (
                  <Check
                    aria-hidden="true"
                    className="h-[14px] w-[14px] shrink-0 text-forest"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function KelompokDialog({
  group,
  onClose,
}: {
  group: Kelompok;
  onClose: () => void;
}) {
  const [photoZoom, setPhotoZoom] = useState(false);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (photoZoom) {
        setPhotoZoom(false);
        return;
      }
      onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose, photoZoom]);

  const waHref = group.wa
    ? `https://wa.me/${group.wa}?text=${encodeURIComponent(
        `Halo Kak ${group.mentor}, saya peserta LDKM FILKOM 2026 dari kelompok ${group.name}. Ada yang ingin saya tanyakan.`,
      )}`
    : null;

  const orderedMembers = group.members.includes(group.ketua)
    ? [group.ketua, ...group.members.filter((member) => member !== group.ketua)]
    : group.members;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0B120D]/70 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="kelompok-dialog-title"
        onClick={(event) => event.stopPropagation()}
        className="my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[520px] flex-col overflow-hidden rounded-[4px] bg-surface shadow-pixel outline outline-2 outline-ink [outline-offset:-1px] sm:max-h-[calc(100vh-2rem)]"
      >
        <div className="flex flex-col gap-4 bg-dark p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-label text-[9px] text-lime">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px] outline outline-1 outline-white/25 [outline-offset:-1px]"
                  style={{ backgroundColor: group.color }}
                />
                {group.colorName.toUpperCase()}
                <span className="text-on-dark-muted">{group.color}</span>
              </p>
              <h2
                id="kelompok-dialog-title"
                className="mt-1 truncate font-display text-[30px] font-semibold leading-none text-on-dark"
              >
                {group.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Tutup detail kelompok"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-dark-2 text-on-dark-muted outline outline-2 outline-line-dark transition-colors [outline-offset:-1px] hover:text-lime focus-visible:outline-lime"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-[3px] bg-card-dark p-4 outline outline-2 outline-line-dark [outline-offset:-1px] sm:flex-row sm:items-stretch">
            {group.photo ? (
              <button
                type="button"
                onClick={() => setPhotoZoom(true)}
                aria-label={`Perbesar foto ${group.mentor}`}
                className="group/photo relative h-28 w-28 shrink-0 cursor-zoom-in overflow-hidden rounded-[3px] outline outline-2 outline-line-dark transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime [outline-offset:-1px] sm:h-36 sm:w-36"
              >
                <Image
                  src={group.photo}
                  alt={`Foto ${group.mentor}`}
                  fill
                  sizes="(max-width: 639px) 112px, 144px"
                  className="object-cover object-center"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-dark/70 text-on-dark opacity-0 transition-opacity group-hover/photo:opacity-100"
                >
                  <Maximize2 className="h-3 w-3" />
                </span>
              </button>
            ) : (
              <span
                aria-hidden="true"
                className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[3px] bg-dark-2 text-on-dark-muted outline outline-2 outline-line-dark [outline-offset:-1px] sm:h-36 sm:w-36"
              >
                <UserRound className="h-10 w-10" />
              </span>
            )}

            <div className="flex min-w-0 flex-1 flex-col items-stretch justify-between gap-3">
              <p className="flex min-w-0 flex-1 items-center justify-center break-words text-center font-body text-[18px] font-semibold leading-snug text-on-dark sm:text-[19px]">
                {group.mentor}
              </p>

              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-lime px-4 py-[12px] font-body text-[13px] font-bold text-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <MessageCircle aria-hidden="true" className="h-[16px] w-[16px] shrink-0" />
                  <span className="truncate">Chat mentor via WhatsApp</span>
                </a>
              ) : (
                <span className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-dark-2 px-4 py-[12px] font-body text-[13px] font-semibold text-on-dark-muted outline outline-2 outline-line-dark [outline-offset:-1px]">
                  Nomor mentor menyusul
                </span>
              )}
            </div>
          </div>

          {photoZoom && group.photo ? (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Foto ${group.mentor}`}
              onClick={(event) => {
                event.stopPropagation();
                setPhotoZoom(false);
              }}
              className="fixed inset-0 z-[120] flex cursor-zoom-out items-center justify-center bg-black/80 p-5"
            >
              <div className="relative max-h-[85vh] max-w-[min(90vw,560px)]">
                <Image
                  src={group.photo}
                  alt={`Foto ${group.mentor}`}
                  width={1200}
                  height={1600}
                  sizes="90vw"
                  className="h-auto max-h-[85vh] w-auto max-w-full rounded-[4px] object-contain shadow-pixel outline outline-2 outline-line-dark [outline-offset:-1px]"
                />
              </div>
              <button
                type="button"
                autoFocus
                aria-label="Tutup foto"
                onClick={(event) => {
                  event.stopPropagation();
                  setPhotoZoom(false);
                }}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[2px] bg-dark-2 text-on-dark outline outline-2 outline-line-dark transition-colors hover:text-lime focus-visible:outline-lime"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 overflow-y-auto p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-label text-[9px] text-forest">DAFTAR ANGGOTA</p>
            <p className="font-label text-[8px] text-muted">
              {group.members.length} ORANG
            </p>
          </div>

          <ul className="flex flex-col">
            {orderedMembers.map((member, index) => (
              <li
                key={member}
                className="flex items-center justify-between gap-3 border-b border-[#EDF1E7] py-[10px] last:border-b-0"
              >
                <span className="flex min-w-0 items-center gap-2 font-body text-[13px] text-ink">
                  <span className="font-label text-[8px] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{member}</span>
                </span>
                {member === group.ketua ? (
                  <span className="shrink-0 rounded-[2px] bg-chip px-[6px] py-[3px] font-label text-[7px] text-forest">
                    KETUA
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function KelompokList({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [mentor, setMentor] = useState("all");
  const [activeGroup, setActiveGroup] = useState<Kelompok | null>(null);
  const closeDialog = useCallback(() => setActiveGroup(null), []);

  const mentorOptions = useMemo(
    () => [
      { value: "all", label: "Semua mentor" },
      ...mentorList.map((name) => ({ value: name, label: name })),
    ],
    [],
  );

  const groups = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return kelompokList.filter((group) => {
      if (mentor !== "all" && group.mentor !== mentor) return false;
      if (!keyword) return true;

      return [group.name, group.no, group.mentor, group.ketua, ...group.members]
        .join(" ")
        .toLowerCase()
        .includes(keyword);
    });
  }, [mentor, query]);

  const mentorLabel =
    mentorOptions.find((option) => option.value === mentor)?.label ?? "Semua mentor";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-[10px] sm:flex-row sm:items-center">
        <div className="flex w-full items-center gap-[10px] rounded-[3px] bg-surface px-[14px] py-[12px] outline outline-2 outline-line [outline-offset:-1px] transition-colors focus-within:outline-forest">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
          <label htmlFor="group-search" className="sr-only">
            Cari nama anggota, kelompok, atau mentor
          </label>
          <input
            id="group-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="cari nama, kelompok, atau mentor..."
            className="w-full min-w-0 bg-transparent font-body text-[13.5px] text-ink outline-none placeholder:text-[#9AAB98]"
          />
        </div>

        <FilterSelect
          icon={UserRoundCheck}
          label={mentorLabel}
          ariaLabel="Filter berdasarkan mentor"
          value={mentor}
          options={mentorOptions}
          onChange={setMentor}
        />
      </div>

      <p aria-live="polite" className="sr-only">
        {groups.length} kelompok ditampilkan
      </p>

      <div className="overflow-hidden rounded-[4px] bg-surface shadow-card outline outline-2 outline-line [outline-offset:-1px]">
        <div className={`${rowGrid} bg-dark px-3 py-3 sm:px-[18px]`}>
          <span className="font-label text-[8px] text-[#7E9A83]">NO</span>
          <span className="font-label text-[8px] text-[#7E9A83]">KELOMPOK</span>
          <span className="hidden font-label text-[8px] text-[#7E9A83] sm:block">
            MENTOR
          </span>
          <span className="hidden font-label text-[8px] text-[#7E9A83] sm:block">
            KETUA KELOMPOK
          </span>
          <span className="hidden font-label text-[8px] text-[#7E9A83] lg:block">
            ANGGOTA KELOMPOK
          </span>
          <span aria-hidden="true" className="h-[14px]" />
        </div>

        {groups.length === 0 ? (
          <div className="flex flex-col items-start gap-3 px-[18px] py-10">
            <p className="font-body text-[13px] leading-6 text-muted">
              Nggak ada kelompok yang cocok dengan pencarianmu. Coba kata kunci
              lain atau reset filternya.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setMentor("all");
              }}
              className="rounded-[2px] bg-chip px-[10px] py-[7px] font-label text-[9px] text-forest transition-colors hover:bg-chip-soft"
            >
              Reset filter
            </button>
          </div>
        ) : (
          groups.map((group, index) => (
            <button
              key={group.name}
              type="button"
              onClick={() => setActiveGroup(group)}
              aria-haspopup="dialog"
              className={`group w-full text-left ${rowGrid} border-b border-[#EDF1E7] px-3 py-[13px] transition-colors hover:bg-[#F1F7E6] focus-visible:outline focus-visible:outline-2 focus-visible:[outline-offset:-2px] focus-visible:outline-forest sm:px-[18px] ${
                index % 2 === 1 ? "bg-[#FBFDF8]" : ""
              }`}
            >
              <span className="font-label text-[9px] text-muted transition-colors group-hover:text-forest">
                {group.no}
              </span>

              <span className="flex min-w-0 flex-col gap-[2px]">
                <span className="flex min-w-0 items-center gap-[7px]">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-[2px] outline outline-1 outline-black/15 [outline-offset:-1px]"
                    style={{ backgroundColor: group.color }}
                  />
                  <span className="truncate font-display text-[18px] font-semibold leading-none text-ink sm:text-[19px] lg:text-[21px]">
                    {group.name}
                  </span>
                </span>
                <span className="font-label text-[7px] text-muted">
                  {group.members.length} ANGGOTA
                </span>
                <span className="truncate font-body text-[11px] font-semibold text-ink sm:hidden">
                  {group.ketua}
                </span>
                <span className="truncate font-body text-[11px] font-semibold text-muted sm:hidden">
                  {group.mentor}
                </span>
              </span>

              <span className="hidden min-w-0 truncate font-body text-[13px] font-semibold text-ink sm:block">
                {group.mentor}
              </span>

              <span className="hidden min-w-0 truncate font-body text-[13px] font-semibold text-ink sm:block">
                {group.ketua}
              </span>

              <span className="hidden font-body text-[12px] leading-[1.6] text-muted lg:block">
                {group.members.join(" · ")}
              </span>

              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[2px] bg-[#F1F5EC] transition-colors group-hover:bg-forest">
                <ArrowRight
                  aria-hidden="true"
                  className="h-[13px] w-[13px] text-muted transition-colors group-hover:text-lime"
                />
              </span>
            </button>
          ))
        )}
      </div>

      {activeGroup ? (
        <KelompokDialog group={activeGroup} onClose={closeDialog} />
      ) : null}
    </div>
  );
}
