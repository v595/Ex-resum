"use client";

import { useEffect, useRef, useState } from "react";
import { Type } from "lucide-react";
import { FONT_OPTIONS } from "@/lib/resume-templates";

interface Props {
  fontStack: string | null;
  fontScale: number;
  onFontChange: (stack: string | null) => void;
  onScaleChange: (scale: number) => void;
}

export function FontPicker({ fontStack, fontScale, onFontChange, onScaleChange }: Props) {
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
        className="h-6 w-6 rounded-full border-2 border-white shadow ring-1 ring-gray-200 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors"
        title="Customize font"
      >
        <Type className="h-3.5 w-3.5 text-gray-600" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl border border-gray-200 bg-white shadow-xl z-30 p-3 flex flex-col gap-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600">
            <Type className="w-3.5 h-3.5" /> Font & Size
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span>Font size</span>
              <span className="font-medium text-gray-700">{Math.round(fontScale * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.85}
              max={1.3}
              step={0.05}
              value={fontScale}
              onChange={(e) => onScaleChange(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>

          <div>
            <div className="text-xs text-gray-500 mb-1.5">Font family ({FONT_OPTIONS.length} options)</div>
            <div className="max-h-56 overflow-y-auto flex flex-col gap-0.5 border border-gray-100 rounded-lg p-1">
              <button
                onClick={() => onFontChange(null)}
                className={`text-left px-2 py-1.5 rounded-md text-xs transition-colors ${
                  fontStack === null ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Template Default
              </button>
              {FONT_OPTIONS.map((f) => (
                <button
                  key={f.name}
                  onClick={() => onFontChange(f.stack)}
                  style={{ fontFamily: f.stack }}
                  className={`text-left px-2 py-1.5 rounded-md text-xs transition-colors ${
                    fontStack === f.stack ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
