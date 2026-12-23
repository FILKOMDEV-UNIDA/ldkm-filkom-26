"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import {
  perlengkapanGroups,
  perlengkapanIds,
  totalPerlengkapan,
} from "@/lib/perlengkapan";

const STORAGE_KEY = "ldkm-filkom-2026:perlengkapan:v1";
const LEGACY_STORAGE_KEY = "ldkm-filkom-2026:barang-bawaan:v1";

export function PerlengkapanChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const valid = parsed.filter(
        (value): value is string =>
          typeof value === "string" && perlengkapanIds.includes(value),
      );
      setCheckedIds(valid);
    } catch {
      // localStorage tidak tersedia (mode privat dsb.) — checklist tetap jalan tanpa tersimpan.
    }
  }, []);

  const checkedCount = useMemo(
    () => checkedIds.filter((id) => perlengkapanIds.includes(id)).length,
    [checkedIds],
  );
  const progress =
    totalPerlengkapan === 0
      ? 0
      : Math.round((checkedCount / totalPerlengkapan) * 100);

  const save = (next: string[]) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // abaikan: status tetap berubah selama sesi ini
    }
  };

  const toggle = (id: string) => {
    save(
      checkedIds.includes(id)
        ? checkedIds.filter((checkedId) => checkedId !== id)
        : [...checkedIds, id],
    );
  };

  const reset = () => save([]);

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="rounded-[4px] bg-dark p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="font-label text-[9px] text-lime">
              PROGRES CHECKLIST
            </p>
            <p className="font-display text-[26px] font-semibold leading-none text-on-dark">
              {checkedCount}
              <span className="text-on-dark-muted">
                {" "}
                / {totalPerlengkapan}
              </span>
              <span className="ml-3 text-[16px] text-lime">{progress}%</span>
            </p>
            <p className="font-body text-[12px] leading-5 text-on-dark-muted">
              {checkedCount === totalPerlengkapan
                ? "Semua perlengkapan sudah siap. Sampai bertemu di lokasi!"
                : "Tandai setiap item setelah selesai disiapkan."}
            </p>
          </div>

          {checkedCount > 0 ? (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-2 rounded-[3px] px-[14px] py-[10px] font-body text-[12px] font-semibold text-on-dark outline outline-2 outline-line-dark transition-colors [outline-offset:-1px] hover:bg-card-dark hover:text-white"
            >
              <RotateCcw aria-hidden="true" className="h-[14px] w-[14px]" />
              Reset checklist
            </button>
          ) : null}
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={totalPerlengkapan}
          aria-valuenow={checkedCount}
          aria-label="Progres perlengkapan yang sudah diceklis"
          className="mt-4 h-2 w-full overflow-hidden rounded-[2px] bg-card-dark"
        >
          <div
            className="h-full bg-lime transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {perlengkapanGroups.map((group) => {
        const groupChecked = group.items.filter((item) =>
          checkedIds.includes(item.id),
        ).length;

        return (
          <div
            key={group.id}
            className="rounded-[4px] bg-surface p-5 shadow-card outline outline-2 outline-line [outline-offset:-1px] sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-label text-[9px] text-forest">
                {group.title}
              </h2>
              <span
                className={`rounded-[2px] px-2 py-[4px] font-label text-[8px] ${
                  group.status === "Wajib"
                    ? "bg-chip text-forest"
                    : "bg-chip-soft text-muted outline outline-1 outline-line"
                }`}
              >
                {group.status.toUpperCase()}
              </span>
              <span className="ml-auto font-label text-[8px] text-muted">
                {groupChecked}/{group.items.length}
              </span>
            </div>

            <ul className="mt-4 flex flex-col gap-[6px]">
              {group.items.map((item) => {
                const checked = checkedIds.includes(item.id);

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={item.label}
                      onClick={() => toggle(item.id)}
                      className={`flex w-full items-start gap-3 rounded-[3px] px-3 py-[10px] text-left outline outline-1 transition-colors [outline-offset:-1px] focus-visible:outline-2 focus-visible:outline-forest ${
                        checked
                          ? "bg-chip-soft outline-lime"
                          : "outline-line hover:bg-[#FBFDF8] hover:outline-forest/40"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] transition-colors ${
                          checked
                            ? "bg-lime"
                            : "bg-surface outline outline-2 outline-line"
                        }`}
                      >
                        {checked ? (
                          <Check
                            aria-hidden="true"
                            className="h-[13px] w-[13px] text-ink"
                            strokeWidth={3}
                          />
                        ) : null}
                      </span>
                      <span className="flex min-w-0 flex-col gap-[2px]">
                        <span
                          className={`font-body text-[14px] leading-[21px] ${
                            checked
                              ? "text-muted line-through decoration-forest/50"
                              : "text-ink"
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.note ? (
                          <span className="font-body text-[12px] leading-[18px] text-muted">
                            {item.note}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
