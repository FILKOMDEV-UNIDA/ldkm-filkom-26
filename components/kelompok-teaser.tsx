"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Backpack,
  ListOrdered,
  Search,
  Users,
} from "lucide-react";

const groupsRowOne = ["Nexus", "Packet", "Router", "Socket", "Proxy"];
const groupsRowTwo = [
  "Firewall",
  "Gateway",
  "Protocol",
  "Ethernet",
  "Topology",
];

const infoItems = [
  {
    label: "RUNDOWN",
    value: "Susunan acara 2 hari",
    description: "Lihat rangkaian kegiatan LDKM FILKOM 2026 dari awal hingga akhir.",
    icon: ListOrdered,
    href: "/rundown#rundown",
  },
  {
    label: "BARANG BAWAAN",
    value: "Checklist Perlengkapan",
    description: "Siapkan seluruh perlengkapan sebelum keberangkatan.",
    icon: Backpack,
    href: "/rundown#barang-bawaan",
  },
];

export function KelompokTeaser() {
  const [query, setQuery] = useState("");

  return (
    <section
      id="kelompok"
      className="w-full scroll-mt-[38px] bg-dark px-5 py-14 sm:px-10 lg:px-20 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14">
        <div className="flex flex-col items-center gap-14 lg:flex-row">
          <div className="flex w-full flex-col items-start gap-4 lg:flex-1">
            <h2 className="max-w-[640px] font-display text-[38px] font-semibold leading-[1.15] text-on-dark sm:text-[46px] sm:leading-[53px]">
              <span className="block">Cari namamu,</span>
              <span className="block">temukan kelompokmu.</span>
            </h2>
            <p className="max-w-[520px] text-justify font-body text-[15px] leading-[26px] text-on-dark-muted">
              Setiap kelompok didampingi oleh mentor selama kegiatan berlangsung.
              Cari nama kamu atau nama kelompok di halaman Kelompok untuk
              mengetahui pembagian kelompok LDKM 2026.
            </p>
            <div className="flex items-center gap-2 font-body text-[13px] font-semibold text-lime">
              <Users aria-hidden="true" className="h-[15px] w-[15px]" />
              10 mentor &middot; 70 anggota &middot; 1 tujuan
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-4 rounded-[4px] bg-dark-2 p-6 outline outline-2 outline-line-dark [outline-offset:-1px] lg:w-[480px]">
            <label
              htmlFor="group-search"
              className="font-label text-[9px] text-on-dark-muted"
            >
              CARI KELOMPOK ATAU NAMA
            </label>

            <div className="flex w-full items-center gap-[10px] rounded-[2px] bg-dark px-[14px] py-3 outline outline-2 outline-line-dark-2 [outline-offset:-1px] focus-within:outline-lime">
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-on-dark-muted"
              />
              <input
                id="group-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="contoh: Nexus / Aji / Salsabila"
                className="w-full bg-transparent font-body text-[14px] text-on-dark outline-none placeholder:text-[#8FA98F]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {groupsRowOne.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setQuery(group)}
                  className="rounded-[2px] bg-card-dark-2 px-[10px] py-[7px] font-label text-[9px] text-on-dark transition-colors hover:bg-card-dark hover:text-white"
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
                  className="rounded-[2px] bg-card-dark-2 px-[10px] py-[7px] font-label text-[9px] text-on-dark transition-colors hover:bg-card-dark hover:text-white"
                >
                  {group}
                </button>
              ))}
            </div>

            <Link
              href={`/kelompok${query ? `?q=${encodeURIComponent(query)}` : ""}`}
              className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-lime px-4 py-[13px] font-body text-[14px] font-bold text-ink shadow-pixel transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Lihat semua kelompok
              <ArrowRight aria-hidden="true" className="h-[15px] w-[15px]" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col items-start gap-[14px]">
              <h3 className="max-w-[640px] font-display text-[26px] font-semibold leading-[1.15] text-on-dark sm:text-[30px]">
               Persiapkan dirimu sebelum kegiatan
              </h3>
            </div>
            <Link
              href="/rundown"
              className="flex items-center gap-2 font-body text-[13px] font-semibold text-lime transition-colors hover:text-white"
            >
              Lihat rundown
              <ArrowRight aria-hidden="true" className="h-[14px] w-[14px]" />
            </Link>
          </div>

          <div className="grid gap-[18px] sm:grid-cols-2">
            {infoItems.map(
              ({ label, value, description, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="group flex items-start gap-4 rounded-[4px] bg-dark-2 p-[18px] outline outline-2 outline-line-dark-2 transition-[transform,background-color,outline-color] duration-200 [outline-offset:-1px] hover:-translate-y-0.5 hover:bg-card-dark hover:outline-lime"
                >
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[3px] bg-card-dark">
                    <Icon
                      aria-hidden="true"
                      className="h-[19px] w-[19px] text-lime"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-label text-[9px] text-on-dark-muted">
                      {label}
                    </span>
                    <span className="font-display text-[19px] font-semibold leading-[1.2] text-on-dark sm:text-[21px]">
                      {value}
                    </span>
                    <span className="font-body text-[12px] leading-5 text-on-dark-muted">
                      {description}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-on-dark-muted transition-colors group-hover:text-lime"
                  />
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
