"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2027-02-01T06:00:00+07:00").getTime();

const initial = [
  { value: "54", unit: "HARI" },
  { value: "07", unit: "JAM" },
  { value: "32", unit: "MENIT" },
  { value: "18", unit: "DETIK" },
];

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);

  return [
    { value: String(days).padStart(2, "0"), unit: "HARI" },
    { value: String(hours).padStart(2, "0"), unit: "JAM" },
    { value: String(minutes).padStart(2, "0"), unit: "MENIT" },
    { value: String(seconds).padStart(2, "0"), unit: "DETIK" },
  ];
}

export function Countdown() {
  const [items, setItems] = useState(initial);

  useEffect(() => {
    const update = () => setItems(getRemaining());
    update();
    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-[10px]">
      <span className="font-label text-[9px] text-on-dark-muted">
        MENUJU HARI-H
      </span>
      <div className="flex items-center gap-2 sm:gap-[10px]">
        {items.map((item) => (
          <div
            key={item.unit}
            className="flex flex-1 flex-col items-center gap-[2px] rounded-[3px] border border-line-dark bg-card-dark px-2 py-2 sm:flex-none sm:px-4 sm:py-[10px]"
          >
            <span className="font-display text-[24px] font-semibold tabular-nums text-lime sm:text-[30px]">
              {item.value}
            </span>
            <span className="font-label text-[8px] text-on-dark-muted">
              {item.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
