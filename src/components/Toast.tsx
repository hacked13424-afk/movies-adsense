"use client";
import { useEffect, useState } from "react";

export function toast(message: string, type: "ok" | "err" = "ok") {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("cv-toast", { detail: { message, type } }));
}

export default function ToastHost() {
  const [items, setItems] = useState<{ id: number; message: string; type: string }[]>([]);
  useEffect(() => {
    const h = (e: Event) => {
      const { message, type } = (e as CustomEvent).detail;
      const id = Date.now() + Math.random();
      setItems((s) => [...s.slice(-3), { id, message, type }]);
      setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 3200);
    };
    window.addEventListener("cv-toast", h);
    return () => window.removeEventListener("cv-toast", h);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4" aria-live="polite">
      {items.map((i) => (
        <div key={i.id} className={`fade-in glass-dark pointer-events-auto max-w-md rounded-xl border px-4 py-2.5 text-sm font-medium shadow-2xl ${i.type === "err" ? "border-red-500/50 text-red-200" : "border-white/15 text-white"}`}>
          {i.message}
        </div>
      ))}
    </div>
  );
}
