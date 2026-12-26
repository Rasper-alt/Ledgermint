
"use client";
import { useState } from "react";

const ACCENT_THEMES = [
  { name: "Emerald", hex: "#059669", badge: "bg-emerald-600" },
  { name: "Ocean", hex: "#2563eb", badge: "bg-blue-600" },
  { name: "Indigo", hex: "#4f46e5", badge: "bg-indigo-600" },
  { name: "Slate", hex: "#0f172a", badge: "bg-slate-900" },
  { name: "Crimson", hex: "#e11d48", badge: "bg-rose-600" },
];

export function InteractiveInvoiceShell({
  onFillSample,
  children,
}: {
  onFillSample: () => void;
  children: (accentColor: string) => React.ReactNode;
}) {
  const [accent, setAccent] = useState(ACCENT_THEMES[0].hex);

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/50 via-slate-50 to-slate-100 text-slate-900">
      {/* Interactive Top Control Bar */}
      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3.5 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Invoice Theme:
            </span>
            <div className="flex items-center gap-2">
              {ACCENT_THEMES.map((theme) => (
                <button
                  key={theme.name}
                  type="button"
                  onClick={() => setAccent(theme.hex)}
                  title={theme.name}
                  className={`h-6 w-6 rounded-full transition-transform ${theme.badge} ${
                    accent === theme.hex
                      ? "scale-110 ring-2 ring-slate-900 ring-offset-2"
                      : "opacity-80 hover:opacity-100"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onFillSample}
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
          >
            ✨ Fill Sample Invoice
          </button>
        </div>
      </div>

      {/* Main Editor & Preview Container */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          {children(accent)}
        </div>
      </main>
    </div>
  );
}
