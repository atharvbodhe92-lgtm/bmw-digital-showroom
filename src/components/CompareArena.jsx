import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { BMW_MODELS } from "../data/bmwData";

export default function CompareArena({ accent, onConfigure }) {
  const [leftId, setLeftId] = useState("bmw-7");
  const [rightId, setRightId] = useState("bmw-x6-m60i");

  const left = BMW_MODELS.find((m) => m.id === leftId) || BMW_MODELS[0];
  const right = BMW_MODELS.find((m) => m.id === rightId) || BMW_MODELS[3];

  const rows = [
    {
      label: "Horsepower",
      lVal: left.power,
      rVal: right.power,
      lPct: (left.hpNum / 560) * 100,
      rPct: (right.hpNum / 560) * 100,
    },
    {
      label: "0–100 km/h (Faster = Longer)",
      lVal: left.zeroToHundred,
      rVal: right.zeroToHundred,
      lPct: ((9 - left.zeroNum) / 5.5) * 100,
      rPct: ((9 - right.zeroNum) / 5.5) * 100,
    },
    {
      label: "Top Speed",
      lVal: `${left.topSpeed} km/h`,
      rVal: `${right.topSpeed} km/h`,
      lPct: (left.topSpeed / 260) * 100,
      rPct: (right.topSpeed / 260) * 100,
    },
  ];

  return (
    <section className="reveal-section py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10">
      <div className="text-center mb-12">
        <p
          className="text-xs uppercase tracking-[0.34em] inline-flex items-center gap-2"
          style={{ color: accent }}
        >
          <ArrowLeftRight className="w-4 h-4" /> HEAD-TO-HEAD SPEC ARENA
        </p>
        <h2 className="text-3xl sm:text-5xl font-light mt-2">Compare Any Two BMWs</h2>
      </div>

      {/* Model Pickers */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {[
          { val: leftId, set: setLeftId, car: left, side: "CONTENDER A" },
          { val: rightId, set: setRightId, car: right, side: "CONTENDER B" },
        ].map((slot) => (
          <div key={slot.side} className="bg-white/[0.03] border border-white/10 p-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/45 mb-2">
              {slot.side}
            </p>
            <select
              value={slot.val}
              onChange={(e) => slot.set(e.target.value)}
              className="w-full bg-[#0C1018] border border-white/20 px-4 py-2.5 text-sm text-white mb-4"
            >
              {BMW_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.shortName} ({m.priceDisplay})
                </option>
              ))}
            </select>

            <div className="h-44 overflow-hidden border border-white/10 bg-black">
              <img
                src={slot.car.image}
                alt={slot.car.shortName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium">{slot.car.shortName}</h3>
                <p className="text-xs text-white/60">{slot.car.fuel} · {slot.car.torque}</p>
              </div>
              <button
                onClick={() => onConfigure(slot.car)}
                className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                style={{ backgroundColor: accent }}
              >
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Animated Comparison Bars */}
      <div className="bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-6">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between text-xs mb-2">
              <span className="font-semibold text-white">{r.lVal}</span>
              <span className="uppercase tracking-[0.22em] text-white/50">{r.label}</span>
              <span className="font-semibold text-white">{r.rVal}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="h-2.5 bg-white/10 flex justify-end overflow-hidden">
                <div
                  className="h-full transition-all duration-700"
                  style={{ width: `${Math.min(r.lPct, 100)}%`, backgroundColor: accent }}
                />
              </div>
              <div className="h-2.5 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-700"
                  style={{ width: `${Math.min(r.rPct, 100)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}