import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "THE ULTIMATE DRIVING MACHINE",
  "///M POWER ENGINEERING",
  "#BORNELECTRIC",
  "BMW 7 SERIES ICONIC GLOW",
  "VISION NEUE KLASSE",
  "X6 M60i V8 TWINPOWER",
  "ZERO LOCAL EMISSIONS",
];

const TELEMETRY_STATS = [
  { target: 727, decimals: 0, suffix: " HP", label: "Peak BMW M Hybrid Output" },
  { target: 3.5, decimals: 1, suffix: " s", label: "Fastest 0–100 km/h Sprint" },
  { target: 635, decimals: 0, suffix: " km", label: "Max WLTP Electric Range" },
  { target: 25, decimals: 0, suffix: "+", label: "2026 BMW India Lineup" },
];

export default function BmwMarquee({ accent = "#1C69D4" }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const nums = wrapRef.current?.querySelectorAll(".stat-counter");
      nums?.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative z-10 border-y border-white/10 bg-black/50 backdrop-blur-md">
      {/* Infinite Kinetic Marquee Strip */}
      <div className="overflow-hidden py-4 border-b border-white/10">
        <div className="animate-bmw-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((txt, idx) => (
            <span
              key={idx}
              className="mx-8 text-xs sm:text-sm font-semibold uppercase tracking-[0.34em] text-white/75 flex items-center gap-8 whitespace-nowrap"
            >
              {txt}
              <span
                className="w-2 h-2 rounded-full inline-block animate-glow-pulse"
                style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* Scroll-Triggered GSAP Telemetry Counters */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {TELEMETRY_STATS.map((s) => (
          <div key={s.label} className="text-center lg:text-left border-l border-white/10 pl-5">
            <div className="flex items-baseline justify-center lg:justify-start gap-1">
              <span
                className="stat-counter text-4xl sm:text-5xl font-extralight text-chrome tabular-nums"
                data-target={s.target}
                data-decimals={s.decimals}
              >
                0
              </span>
              <span className="text-lg font-semibold" style={{ color: accent }}>
                {s.suffix}
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}