"use client";

import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";

const PRESET_COLORS = [
  "#1e3a5f", "#14532d", "#4c1d95", "#7f1d1d", "#0f766e",
  "#92400e", "#be123c", "#1e293b", "#065f46", "#374151",
];

export function ColorPicker({ color, onChange }: { color: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-6 h-6 rounded-full border-2 border-white shadow ring-1 ring-gray-200"
        style={{ backgroundColor: color }}
        title="Customize resume color"
      />
      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl border border-gray-200 bg-white shadow-xl z-30 p-3">
          <div className="flex items-center gap-1.5 mb-2 text-xs font-semibold text-gray-600">
            <Palette className="w-3.5 h-3.5" /> Resume Color
          </div>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => {
                  onChange(c);
                  setOpen(false);
                }}
                className={`h-7 w-7 rounded-full border-2 ring-1 ring-gray-200 ${
                  c.toLowerCase() === color.toLowerCase() ? "border-gray-900" : "border-white"
                }`}
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <label className="flex items-center justify-between gap-2 text-xs text-gray-500 cursor-pointer">
            Custom color
            <input
              type="color"
              value={color}
              onChange={(e) => onChange(e.target.value)}
              className="h-6 w-10 cursor-pointer border-0 bg-transparent"
            />
          </label>
        </div>
      )}
    </div>
  );
}
