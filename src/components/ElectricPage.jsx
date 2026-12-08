import { useState } from "react";
import {
  Zap,
  BatteryCharging,
  Leaf,
  ChevronDown,
  Volume2,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import { ELECTRIC_SHOWCASE, EV_FAQS } from "../data/bmwCatalog";
import { playIgnitionSound } from "../utils/bmwAudio";

export default function ElectricPage({ onBookTestDrive, onExploreModels }) {
  const [chargeMinutes, setChargeMinutes] = useState(10);
  const [selectedEvId, setSelectedEvId] = useState("ix-xdrive50");
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeEv = ELECTRIC_SHOWCASE.find((e) => e.id === selectedEvId) || ELECTRIC_SHOWCASE[1];
  const addedRangeKm = Math.min(
    activeEv.wltpKm,
    Math.round((activeEv.tenMinChargeKm / 10) * chargeMinutes)
  );
  const batteryPct = Math.min(100, Math.round((addedRangeKm / activeEv.wltpKm) * 100));

  return (
    <div className="pt-20 pb-24">
      {/* #BornElectric CINEMATIC HERO */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src="/cars/bmw-i5.jpg"
            alt="BMW Electric Cars"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#02080D] via-[#02080D]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00B4D8]/15 border border-[#00B4D8]/50 text-[#5CE1FF] text-[11px] font-semibold uppercase tracking-[0.3em] mb-5">
            <Zap className="w-3.5 h-3.5" /> #BORNELECTRIC
          </span>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extralight tracking-tight leading-[0.98] max-w-4xl">
            BMW Electric Cars.
          </h1>
          <p className="mt-4 text-xl sm:text-2xl font-light text-[#5CE1FF]">
            100% electric. 100% driving pleasure. 100% BMW.
          </p>
          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
            Experience an entirely new sensation of sheer driving pleasure — gliding almost silently
            through urban or rural traffic with instant torque, standstill acceleration, and zero
            local emissions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => onBookTestDrive("BMW Electric Range")}
              className="px-8 py-3.5 bg-[#00B4D8] hover:bg-[#0096C7] text-black font-bold text-xs uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              Book a Test Drive
            </button>
            <button
              onClick={() => playIgnitionSound("ev")}
              className="px-7 py-3.5 border border-[#00B4D8]/55 text-[#5CE1FF] hover:bg-[#00B4D8]/15 text-xs uppercase tracking-[0.2em] flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Hear IconicSounds Electric
            </button>
          </div>
        </div>
      </section>

      {/* LIVE HIGH-POWER CHARGING SIMULATOR */}
      <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-gradient-to-br from-[#061822] via-[#040B11] to-black border border-[#00B4D8]/35 p-7 sm:p-11">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.3em] text-[#00B4D8] flex items-center gap-2">
                <BatteryCharging className="w-4 h-4" /> LIVE HIGH-POWER CHARGING SIMULATOR
              </p>
              <h2 className="text-3xl sm:text-4xl font-light">
                10 Minutes of Charge. <br />
                <span className="font-semibold text-[#5CE1FF]">Up to 159 km Added.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/65">
                Pick a BMW Electric model and slide charging time at a DC High-Power Charging
                station to preview real WLTP range recovery.
              </p>

              <div className="flex flex-wrap gap-2">
                {ELECTRIC_SHOWCASE.map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => setSelectedEvId(ev.id)}
                    className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border cursor-pointer ${
                      selectedEvId === ev.id
                        ? "bg-[#00B4D8] text-black border-[#00B4D8] font-bold"
                        : "border-white/20 text-white/75 hover:border-[#00B4D8]"
                    }`}
                  >
                    {ev.short}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-xs mb-2">
                  <span className="uppercase tracking-[0.2em] text-white/60">
                    High-Power Charge Time
                  </span>
                  <span className="font-semibold text-[#5CE1FF]">{chargeMinutes} Minutes</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={40}
                  step={5}
                  value={chargeMinutes}
                  onChange={(e) => setChargeMinutes(Number(e.target.value))}
                  className="w-full accent-[#00B4D8] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-black/55 border border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-white/45">
                    RANGE ADDED IN {chargeMinutes} MIN
                  </p>
                  <p className="text-5xl sm:text-6xl font-light text-[#5CE1FF] tabular-nums mt-1">
                    +{addedRangeKm} <span className="text-lg text-white/60">km*</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">MAX WLTP</p>
                  <p className="text-2xl font-semibold text-white">{activeEv.wltpKm} km</p>
                </div>
              </div>

              <div className="h-3.5 bg-white/10 overflow-hidden p-[2px]">
                <div
                  className="h-full bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#90E0EF] transition-all duration-300"
                  style={{ width: `${batteryPct}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-white/65 pt-2 border-t border-white/10">
                <span>Consumption: {activeEv.consumption}</span>
                <span className="text-emerald-400 font-semibold">CO2: 0 g/km</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 ELECTRIC LINEUP STORIES */}
      <section className="py-10 px-5 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8]">THE ALL-ELECTRIC FLEET</p>
          <h2 className="text-3xl sm:text-5xl font-light mt-2">Find your BMW electric car.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {ELECTRIC_SHOWCASE.map((ev) => (
            <div
              key={ev.id}
              className="bg-white/[0.03] border border-white/10 hover:border-[#00B4D8]/60 transition-all overflow-hidden flex flex-col group"
            >
              <div className="h-60 relative overflow-hidden">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-black/75 border border-[#00B4D8]/40 text-[10px] uppercase tracking-[0.22em] text-[#5CE1FF]">
                  Up to {ev.wltpKm} km Range
                </span>
              </div>

              <div className="p-7 flex-1 flex flex-col">
                <h3 className="text-2xl font-light">{ev.title}</h3>
                <p className="text-xs sm:text-sm text-white/65 mt-3 leading-relaxed flex-1">
                  {ev.desc}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs bg-black/40 p-4 border border-white/10">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/45">
                      10-Min Recharge
                    </p>
                    <p className="font-semibold text-[#5CE1FF] mt-0.5">+{ev.tenMinChargeKm} km*</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/45">
                      Power Consumption
                    </p>
                    <p className="font-semibold text-white mt-0.5">{ev.consumption}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => onBookTestDrive(ev.title)}
                    className="flex-1 py-3 bg-[#00B4D8] hover:bg-[#0096C7] text-black font-bold text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    Book A Test Drive
                  </button>
                  <button
                    onClick={onExploreModels}
                    className="px-4 py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.16em] flex items-center gap-1 cursor-pointer"
                  >
                    Specs <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* JOY OF ELECTRIC DRIVING + LIFESTYLE BENEFITS */}
      <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-7">
          <div className="p-8 bg-white/[0.03] border border-white/10 space-y-4">
            <Zap className="w-6 h-6 text-[#00B4D8]" />
            <h3 className="text-2xl font-light">The Joy Of Electric Driving.</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>✦ Completely new, emotionally charged driving experience</li>
              <li>✦ Smooth instant acceleration from a standing start</li>
              <li>✦ Electrifying dynamics with relaxed, near-silent gliding</li>
            </ul>
          </div>

          <div className="p-8 bg-white/[0.03] border border-white/10 space-y-4">
            <Leaf className="w-6 h-6 text-emerald-400" />
            <h3 className="text-2xl font-light">Why a BMW Electric car suits your lifestyle.</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>✦ Emission-free sheer driving pleasure (0 g/km CO2)</li>
              <li>✦ Optimal everyday utility due to long WLTP &amp; MIDC ranges</li>
              <li>✦ Convenient long journeys with rapidly expanding fast-charging networks</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BMW 360° FINANCE SECTION */}
      <section className="py-16 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8] flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> FLEXIBLE OWNERSHIP
          </p>
          <h2 className="text-3xl sm:text-5xl font-light mt-2">
            Explore the BMW range with BMW 360° Finance.
          </h2>
          <p className="text-sm text-white/65 mt-2">
            End-of-term flexibility to Upgrade, Return, Retain, or Refinance your electric BMW.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ELECTRIC_SHOWCASE.map((ev) => (
            <div key={ev.id} className="p-6 bg-white/[0.03] border border-white/10 flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#5CE1FF]">
                {ev.financePlan}
              </p>
              <h3 className="text-xl font-medium mt-2">{ev.title}</h3>
              <ul className="mt-4 space-y-2 text-xs text-white/65 flex-1">
                <li>• Own your dream BMW with {ev.financePlan}.</li>
                <li>• End of term flexibility to upgrade, return, retain or refinance.</li>
              </ul>
              <button
                onClick={() => onBookTestDrive(`${ev.title} (${ev.financePlan})`)}
                className="mt-6 w-full py-2.5 border border-[#00B4D8]/60 text-[#5CE1FF] hover:bg-[#00B4D8] hover:text-black font-semibold text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Book A Test Drive
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDIONS */}
      <section className="py-16 px-5 sm:px-8 max-w-5xl mx-auto border-t border-white/10">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.34em] text-[#00B4D8]">ONLINE GENIUS</p>
          <h2 className="text-3xl sm:text-4xl font-light mt-2">
            FAQ: BMW Electric Cars &amp; Range
          </h2>
        </div>

        <div className="space-y-3">
          {EV_FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q} className="border border-white/15 bg-white/[0.02]">
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#00B4D8] block">
                      {item.group}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-white">{item.q}</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-white/60 transition-transform shrink-0 ${
                      isOpen ? "rotate-180 text-[#00B4D8]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-white/65 leading-relaxed border-t border-white/10 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ELECTRIC CONSUMPTION & CO2 EMISSIONS DISCLOSURE */}
      <section className="px-5 sm:px-8 max-w-7xl mx-auto pt-8">
        <div className="p-6 bg-black/50 border border-white/10 text-[11px] text-white/50 space-y-2 leading-relaxed">
          <p className="text-white/80 font-semibold uppercase tracking-[0.2em]">
            Electric Consumption &amp; CO2 Emissions (WLTP / MIDC)
          </p>
          <p>
            BMW iX1 LWB*: 15.5 kWh/100 km (MIDC), CO2: 0 g/km · BMW iX xDrive50: 20.7–18.7
            kWh/100 km (WLTP), CO2: 0 g/km · BMW i7 eDrive50*: 22.14 kWh/100 km (WLTP), CO2: 0 g/km
            · BMW i5 M60 xDrive*: 20.6–18.2 kWh/100 km (WLTP), CO2: 0 g/km.
          </p>
          <p>
            *Values measured under controlled WLTP / CMVR Rule 115 test cycles. Terms &amp;
            Conditions apply. Finance at the sole discretion of BMW India Financial Services Pvt.
            Ltd.
          </p>
        </div>
      </section>
    </div>
  );
}