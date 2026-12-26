
"use client";
import { useState } from "react";

const QUICK_FAQS = [
  "Is LedgerMint free to use?",
  "What is included in Pro?",
  "Does it support 1099, VAT, GST, and ABN?",
  "How do refunds work?",
];

export function AiSupportWidget() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! 👋 I'm the LedgerMint AI Assistant. Ask me anything about creating invoices, tax templates, or Pro features!",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Connection error. Please try again in a second!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-96 w-80 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">LedgerMint AI Support</p>
              <p className="text-[11px] text-emerald-100">Powered by AI • Online</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-emerald-100 hover:bg-emerald-700 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-emerald-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 shadow-sm"
                }`}
              >
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="max-w-[60%] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-400 shadow-sm">
                Thinking...
              </div>
            )}

            <div className="pt-1">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Quick Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_FAQS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => handleSend(q)}
                    className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] text-emerald-800 hover:bg-emerald-50 disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex border-t border-slate-200 bg-white p-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 px-2.5 py-1.5 text-xs text-slate-800 outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700"
      >
        <span>💬</span>
        <span>{open ? "Close Chat" : "AI Help"}</span>
      </button>
    </div>
  );
}
