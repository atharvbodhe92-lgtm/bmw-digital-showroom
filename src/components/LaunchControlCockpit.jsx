import { useEffect, useRef, useState } from "react";
import { Gauge, Flame, Volume2, RotateCcw } from "lucide-react";
import { BMW_MODELS } from "../data/bmwData";
import { playIgnitionSound, playLaunchSweep } from "../utils/bmwAudio";

export default function LaunchControlCockpit({ accent }) {
  const [selectedId, setSelectedId] = useState("bmw-x6-m60i");
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(900);
  const [gear, setGear] = useState("P");
  const [gForce, setGForce] = useState(0.0);
  const [elapsed, setElapsed] = useState(0.0);
  const [running, setRunning] = useState(false);
  const rafRef = useRef(null);

  const car = BMW_MODELS.find((m) => m.id === selectedId) || BMW_MODELS[3];

  const resetCluster = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setSpeed(0);
    setRpm(car.soundType === "ev" ? 0 : 900);
    setGear("P");
    setGForce(0.0);
    setElapsed(0.0);
  };

  useEffect(() => {
    resetCluster();
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const startLaunch = () => {
    if (running) return;
    setRunning(true);
    const visualDurationMs = car.zeroNum * 480; // Crisp visual timing proportional to real 0-100s
    playLaunchSweep(car.soundType, visualDurationMs / 1000);

    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / visualDurationMs, 1);
      // Smooth ease-out acceleration curve
      const eased = 1 - Math.pow(1 - progress, 1.65);

      const curSpeed = Math.round(eased * 100);
      const curTime = +(progress * car.zeroNum).toFixed(2);
      const curG = progress < 0.92 ? +(0.55 + Math.sin(progress * Math.PI) * (car.hpNum / 900)).toFixed(2) : 0.12;

      let curGear = "D1";
      let curRpm = 1400;
      if (car.soundType === "ev") {
        curGear = "E-DRIVE";
        curRpm = Math.round(eased * 14000);
      } else {
        if (curSpeed < 38) {
          curGear = "M1";
          curRpm = Math.round(2800 + (curSpeed / 38) * 4400);
        } else if (curSpeed < 72) {
          curGear = "M2";
          curRpm = Math.round(4100 + ((curSpeed - 38) / 34) * 3200);
        } else {
          curGear = "M3";
          curRpm = Math.round(4600 + ((curSpeed - 72) / 28) * 2800);
        }
      }

      setSpeed(curSpeed);
      setElapsed(curTime);
      setGForce(curG);
      setGear(curGear);
      setRpm(curRpm);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setRunning(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const maxRpm = car.soundType === "ev" ? 14000 : 7600;
  const rpmPct = Math.min((rpm / maxRpm) * 100, 100);

  return (
    <section
      id="cockpit"
      className="reveal-section py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.34em] flex items-center gap-2" style={{ color: accent }}>
            <Gauge className="w-4 h-4" /> BMW LIVE COCKPIT PROFESSIONAL
          </p>
          <h2 className="text-3xl sm:text-5xl font-light mt-2">
            Launch Control <span className="font-semibold">Simulator</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/55 mt-2">
            Pick a BMW, fire the exhaust note, and test real 0–100 km/h launch telemetry live in your browser.
          </p>
        </div>

        {/* Model Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {BMW_MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                m.id === selectedId
                  ? "bg-white text-black border-white font-semibold"
                  : "border-white/15 text-white/65 hover:border-white/45"
              }`}
            >
              {m.badge}
            </button>
          ))}
        </div>
      </div>

      {/* Curved BMW Instrument Cluster */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[#0E121A] to-[#050609] border border-white/15 p-6 sm:p-10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
        <div className="bmw-m-stripe h-[3px] absolute top-0 inset-x-0" />

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Speedometer */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">VELOCITY</p>
            <div className="flex items-baseline justify-center lg:justify-start gap-2 mt-1">
              <span className="text-7xl sm:text-8xl font-extralight tabular-nums tracking-tighter text-white">
                {speed}
              </span>
              <span className="text-sm uppercase tracking-[0.22em] text-white/50">km/h</span>
            </div>
            <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 text-xs">
              <span className="text-white/50 uppercase tracking-widest">GEAR</span>
              <span className="font-bold text-base" style={{ color: accent }}>
                {gear}
              </span>
            </div>
          </div>

          {/* Center Telemetry & RPM Bar */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em]">
              <span className="text-white/55">{car.shortName}</span>
              <span className="text-white/85 font-semibold">{car.power} · {car.torque}</span>
            </div>

            {/* RPM Digital Arc Bar */}
            <div>
              <div className="flex justify-between text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2">
                <span>{car.soundType === "ev" ? "E-POWER OUTPUT" : "ENGINE RPM"}</span>
                <span className="tabular-nums text-white">{rpm.toLocaleString("en-IN")}</span>
              </div>
              <div className="h-3.5 w-full bg-white/10 overflow-hidden p-[2px]">
                <div
                  className="h-full transition-all duration-75"
                  style={{
                    width: `${rpmPct}%`,
                    background:
                      rpmPct > 80
                        ? "linear-gradient(90deg, #1C69D4, #E22718)"
                        : `linear-gradient(90deg, ${accent}, #60A5FA)`,
                  }}
                />
              </div>
            </div>

            {/* 0-100 Timer & G-Force */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/50 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">0–100 TIMER</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {elapsed.toFixed(2)} <span className="text-xs font-normal text-white/50">sec</span>
                </p>
              </div>
              <div className="p-4 bg-black/50 border border-white/10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">PEAK G-FORCE</p>
                <p className="text-2xl font-semibold tabular-nums mt-1">
                  {gForce.toFixed(2)} <span className="text-xs font-normal text-white/50">G</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Launch Controls */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <button
              onClick={startLaunch}
              disabled={running}
              className="w-full py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: accent,
                boxShadow: `0 0 36px ${accent}55`,
              }}
            >
              <Flame className="w-4 h-4" /> {running ? "LAUNCHING..." : "LAUNCH 0–100"}
            </button>

            <button
              onClick={() => playIgnitionSound(car.soundType)}
              className="w-full py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Rev Exhaust / Synth
            </button>

            <button
              onClick={resetCluster}
              className="w-full py-2.5 text-[11px] uppercase tracking-[0.2em] text-white/45 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Telemetry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}