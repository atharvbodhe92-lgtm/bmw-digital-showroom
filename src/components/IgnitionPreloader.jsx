import { useEffect, useState } from "react";
import { Power } from "lucide-react";
import { playIgnitionSound } from "../utils/bmwAudio";

export default function IgnitionPreloader({ onStarted }) {
  const [phase, setPhase] = useState("ready"); // ready | launching | done

  const triggerIgnition = (withSound = true) => {
    if (phase !== "ready") return;
    if (withSound) playIgnitionSound("v8");
    setPhase("launching");
    onStarted?.();
    setTimeout(() => setPhase("done"), 950);
  };

  useEffect(() => {
    // Auto-enter smoothly after 4.5s if user doesn't click
    const timer = setTimeout(() => triggerIgnition(false), 4500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#040508] transition-all duration-700 ${
        phase === "launching" ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* M-Stripe Horizon Beam */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bmw-m-stripe opacity-40" />

      <p className="text-[11px] uppercase tracking-[0.42em] text-white/55 mb-8">
        BMW INDIA · DIGITAL FLAGSHIP
      </p>

      {/* Iconic Red M Start/Stop Engine Button */}
      <button
        onClick={() => triggerIgnition(true)}
        className="group relative w-36 h-36 rounded-full bg-gradient-to-b from-[#2A2D34] to-[#0E1015] p-2.5 shadow-[0_0_70px_rgba(226,39,24,0.35)] border border-white/20 hover:scale-105 transition-transform cursor-pointer"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-b from-[#E22718] via-[#B91C1C] to-[#7F1D1D] flex flex-col items-center justify-center border border-white/25 shadow-inner">
          <span className="text-[9px] font-bold tracking-[0.26em] text-white/85 uppercase">
            START
          </span>
          <Power className="w-6 h-6 text-white my-1 group-hover:scale-110 transition-transform" />
          <span className="text-[9px] font-bold tracking-[0.26em] text-white/85 uppercase">
            ENGINE
          </span>
        </div>
        <span className="absolute inset-0 rounded-full border border-[#E22718]/60 animate-ping opacity-40 pointer-events-none" />
      </button>

      <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/60">
        Tap Ignition to Enter with Sound
      </p>
      <button
        onClick={() => triggerIgnition(false)}
        className="mt-3 text-[10px] uppercase tracking-[0.25em] text-white/35 hover:text-white cursor-pointer"
      >
        Skip Silent →
      </button>
    </div>
  );
}