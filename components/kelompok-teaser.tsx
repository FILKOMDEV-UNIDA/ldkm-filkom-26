"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search, Users } from "lucide-react";

const groupsRowOne = ["Nexus", "Packet", "Router", "Socket", "Proxy"];
const groupsRowTwo = [
  "Firewall",
  "Gateway",
  "Protocol",
  "Ethernet",
  "Topology",
];

export function KelompokTeaser() {
  const [query, setQuery] = useState("");

  return (
    <section
      id="kelompok"
      className="w-full scroll-mt-[38px] bg-bg px-5 py-14 sm:px-10 lg:px-20 lg:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-14 lg:flex-row">
        <div className="flex w-full flex-col items-start gap-4 lg:flex-1">
          <span className="rounded-[2px] bg-chip px-[10px] py-[6px] font-label text-[9px] text-forest">
            10 KELOMPOK
          </span>
          <h2 className="max-w-[640px] font-display text-[38px] font-semibold leading-[1.15] text-ink sm:text-[46px] sm:leading-[53px]">
            Cari namamu, temukan kelompokmu.
          </h2>
          <p className="max-w-[520px] font-body text-[15px] leading-[26px] text-muted">
            Tiap kelompok punya satu mentor dan tujuh anggota. Ketik nama kamu
            atau nama kelompok di halaman Kelompok, lalu cek jadwal mentoring dan
            daftar anggota.
          </p>
          <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-forest">
            <Users aria-hidden="true" className="h-[15px] w-[15px]" />
            10 mentor &middot; 70 anggota &middot; 1 tujuan
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-4 rounded-[4px] bg-surface p-6 shadow-card outline outline-2 outline-ink [outline-offset:-1px] lg:w-[480px]">
          <label
            htmlFor="group-search"
            className="font-label text-[9px] text-muted"
          >
            CARI KELOMPOK ATAU NAMA
          </label>

          <div className="flex w-full items-center gap-[10px] rounded-[2px] bg-bg px-[14px] py-3 outline outline-2 outline-line [outline-offset:-1px] focus-within:outline-forest">
            <Search
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-muted"
            />
            <input
              id="group-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="contoh: Nexus / Aji / Salsabila"
              className="w-full bg-transparent font-body text-[14px] text-ink outline-none placeholder:text-[#9AAB98]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {groupsRowOne.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setQuery(group)}
                className="rounded-[2px] bg-chip-soft px-[10px] py-[7px] font-label text-[9px] text-ink transition-colors hover:bg-chip"
              >
                {group}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {groupsRowTwo.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setQuery(group)}
                className="rounded-[2px] bg-chip-soft px-[10px] py-[7px] font-label text-[9px] text-ink transition-colors hover:bg-chip"
              >
                {group}
              </button>
            ))}
          </div>

          <Link
            href={`/kelompok${query ? `?q=${encodeURIComponent(query)}` : ""}`}
            className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-ink px-4 py-[13px] font-body text-[14px] font-bold text-lime transition-colors hover:bg-dark"
          >
            Lihat semua kelompok
            <ArrowRight aria-hidden="true" className="h-[15px] w-[15px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
