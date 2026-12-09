import { useEffect, useRef, useState } from "react";
import { Flame, RotateCcw, Volume2, VolumeX } from "lucide-react";

const RIM_STYLES = [
  { id: "y-spoke", name: '22" M Forged Y-Spoke', finish: "#D4D4D8", finishDark: "#52525B", spokes: 10 },
  { id: "star", name: '20" M Star-Spoke', finish: "#E4E4E7", finishDark: "#3F3F46", spokes: 5 },
  { id: "aero", name: '21" i-Aero Turbine', finish: "#94A3B8", finishDark: "#1E293B", spokes: 8 },
];

const CALIPER_COLORS = [
  { id: "red", name: "M Compound Red", hex: "#DC2626" },
  { id: "blue", name: "M Sport Blue", hex: "#1C69D4" },
  { id: "gold", name: "M Carbon Gold", hex: "#D97706" },
];

// Lightweight Web Audio Wheel Spin & Brake Sound
let wheelAudioCtx = null;

function getWheelAudio() {
  if (!wheelAudioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    wheelAudioCtx = new Ctx();
  }
  if (wheelAudioCtx.state === "suspended") wheelAudioCtx.resume();
  return wheelAudioCtx;
}

export default function WheelSpinStudio() {
  const [rimId, setRimId] = useState("y-spoke");
  const [caliperId, setCaliperId] = useState("red");
  const [speed, setSpeed] = useState(0); // 0 to 250 km/h
  const [wheelRpm, setWheelRpm] = useState(0);
  const [brakeTemp, setBrakeTemp] = useState(85); // Celsius
  const [accelerating, setAccelerating] = useState(false);
  const [braking, setBraking] = useState(false);
  const [muted, setMuted] = useState(false);

  const rimGroupRef = useRef(null);
  const roadStripRef = useRef(null);
  const speedRef = useRef(0);
  const angleRef = useRef(0);
  const roadOffsetRef = useRef(0);
  const tempRef = useRef(85);
  const accelRef = useRef(false);
  const brakeRef = useRef(false);
  const mutedRef = useRef(false);
  const lastScrollY = useRef(0);
  const synthRef = useRef(null);

  const activeRim = RIM_STYLES.find((r) => r.id === rimId) || RIM_STYLES[0];
  const activeCaliper = CALIPER_COLORS.find((c) => c.id === caliperId) || CALIPER_COLORS[0];

  useEffect(() => {
    mutedRef.current = muted;
    if (muted) stopSpinSound();
  }, [muted]);

  const startSpinSound = () => {
    if (mutedRef.current || synthRef.current) return;
    const c = getWheelAudio();
    if (!c) return;

    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, c.currentTime);

    const gain = c.createGain();
    gain.gain.setValueAtTime(0.001, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, c.currentTime + 0.12);

    filter.connect(gain);
    gain.connect(c.destination);

    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(52, c.currentTime);
    osc2.frequency.setValueAtTime(104, c.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    osc1.start();
    osc2.start();

    synthRef.current = { c, osc1, osc2, filter, gain };
  };

  const stopSpinSound = () => {
    if (!synthRef.current) return;
    const { c, osc1, osc2, gain } = synthRef.current;
    try {
      gain.gain.setTargetAtTime(0.0001, c.currentTime, 0.08);
      setTimeout(() => {
        try {
          osc1.stop();
          osc2.stop();
          osc1.disconnect();
          osc2.disconnect();
        } catch {
          // ignore
        }
      }, 220);
    } catch {
      // ignore
    }
    synthRef.current = null;
  };

  // Physics Animation Loop + Scroll-to-Spin
  useEffect(() => {
    let rafId;
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY.current;
      lastScrollY.current = window.scrollY;
      if (speedRef.current < 8) {
        angleRef.current = (angleRef.current + delta * 0.65) % 360;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const loop = () => {
      // Speed physics
      if (brakeRef.current) {
        if (speedRef.current > 2) {
          tempRef.current = Math.min(680, tempRef.current + speedRef.current * 0.085);
        }
        speedRef.current = Math.max(0, speedRef.current - 5.2);
      } else if (accelRef.current) {
        speedRef.current = Math.min(250, speedRef.current + 2.6);
        tempRef.current = Math.max(95, tempRef.current - 0.8);
      } else {
        // Smooth coasting deceleration
        speedRef.current = Math.max(0, speedRef.current * 0.986 - 0.06);
        tempRef.current = Math.max(85, tempRef.current - 1.4);
      }

      // Spin angle & road offset proportional to speed
      const degPerFrame = speedRef.current * 0.24;
      angleRef.current = (angleRef.current + degPerFrame) % 360;
      roadOffsetRef.current = (roadOffsetRef.current - speedRef.current * 0.45) % 120;

      if (rimGroupRef.current) {
        rimGroupRef.current.style.transform = `rotate(${angleRef.current}deg)`;
      }
      if (roadStripRef.current) {
        roadStripRef.current.style.backgroundPosition = `${roadOffsetRef.current}px 0`;
      }

      // Update live audio pitch
      if (synthRef.current) {
        const { c, osc1, osc2, filter, gain } = synthRef.current;
        const ratio = speedRef.current / 250;
        osc1.frequency.setTargetAtTime(48 + ratio * 185, c.currentTime, 0.03);
        osc2.frequency.setTargetAtTime(96 + ratio * 370, c.currentTime, 0.03);
        filter.frequency.setTargetAtTime(220 + ratio * 1700, c.currentTime, 0.03);
        gain.gain.setTargetAtTime(speedRef.current > 3 ? 0.08 + ratio * 0.2 : 0.0001, c.currentTime, 0.05);
        if (speedRef.current < 1 && !accelRef.current) stopSpinSound();
      }

      const curSpeed = Math.round(speedRef.current);
      setSpeed(curSpeed);
      setWheelRpm(Math.round(curSpeed * 8.4));
      setBrakeTemp(Math.round(tempRef.current));

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      stopSpinSound();
    };
  }, []);

  const handleAccelStart = () => {
    brakeRef.current = false;
    setBraking(false);
    accelRef.current = true;
    setAccelerating(true);
    startSpinSound();
  };

  const handleAccelEnd = () => {
    accelRef.current = false;
    setAccelerating(false);
  };

  const handleBrakeStart = () => {
    accelRef.current = false;
    setAccelerating(false);
    brakeRef.current = true;
    setBraking(true);
  };

  const handleBrakeEnd = () => {
    brakeRef.current = false;
    setBraking(false);
  };

  const handleManualSlider = (val) => {
    speedRef.current = val;
    if (val > 5) startSpinSound();
  };

  const resetWheel = () => {
    accelRef.current = false;
    brakeRef.current = false;
    setAccelerating(false);
    setBraking(false);
    speedRef.current = 0;
    tempRef.current = 85;
    stopSpinSound();
  };

  const blurOpacity = Math.min(0.88, Math.max(0, (speed - 55) / 180));
  const rotorHeat = Math.min(1, Math.max(0, (brakeTemp - 160) / 480));
  const showSmoke = accelerating && speed > 45;

  return (
    <section id="sec-wheel" className="bg-[#09090B] text-white py-24 px-5 sm:px-8 border-b border-white/10 overflow-hidden">
      <style>{`
        @keyframes tireSmokeRise {
          0% { transform: translate(0, 0) scale(0.6); opacity: 0.55; }
          100% { transform: translate(-90px, -65px) scale(2.1); opacity: 0; }
        }
        .bmw-tire-smoke { animation: tireSmokeRise 1.1s ease-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#38BDF8]">
              M CHASSIS &amp; WHEEL DYNAMICS
            </p>
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-tight mt-2">
              Spin the Forged Alloy Live.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMuted((m) => !m)}
              className="px-3.5 py-2 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
              {muted ? "Sound Off" : "Sound On"}
            </button>
            <button
              onClick={resetWheel}
              className="px-3.5 py-2 border border-white/20 hover:border-white text-[10px] uppercase tracking-[0.2em] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Stop
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 border border-white/15 bg-[#0E0F12]">
          {/* LEFT: LIVE SPINNING WHEEL STAGE */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center p-8 sm:p-12 min-h-[420px] bg-gradient-to-b from-[#111318] to-[#08080A] overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div
              className="absolute w-72 h-72 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
              style={{
                background: rotorHeat > 0.2 ? "rgba(234,88,12,0.32)" : "rgba(28,105,212,0.18)",
                opacity: 0.5 + rotorHeat * 0.5,
              }}
            />

            {/* Tire Burnout Smoke Puffs */}
            {showSmoke && (
              <div className="absolute bottom-14 left-1/2 -translate-x-10 pointer-events-none z-10">
                <div className="w-24 h-24 rounded-full bg-white/20 blur-2xl bmw-tire-smoke" />
                <div className="w-20 h-20 rounded-full bg-white/15 blur-xl bmw-tire-smoke -mt-16" style={{ animationDelay: "0.35s" }} />
                <div className="w-28 h-28 rounded-full bg-white/15 blur-2xl bmw-tire-smoke -mt-20" style={{ animationDelay: "0.7s" }} />
              </div>
            )}

            {/* REALISTIC BMW M-ALLOY SVG WHEEL */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 z-20 select-none">
              <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]">
                <defs>
                  <radialGradient id="tireGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="72%" stopColor="#121316" />
                    <stop offset="86%" stopColor="#1D1F24" />
                    <stop offset="96%" stopColor="#0C0D10" />
                    <stop offset="100%" stopColor="#050506" />
                  </radialGradient>
                  <radialGradient id="rotorGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="25%" stopColor="#27272A" />
                    <stop offset="68%" stopColor="#71717A" />
                    <stop offset="100%" stopColor="#3F3F46" />
                  </radialGradient>
                  <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="30%" stopColor="rgba(255,160,0,0.1)" />
                    <stop offset="72%" stopColor={`rgba(249,115,22,${rotorHeat * 0.92})`} />
                    <stop offset="96%" stopColor={`rgba(220,38,38,${rotorHeat * 0.85})`} />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  <linearGradient id="rimLip" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor={activeRim.finish} />
                    <stop offset="100%" stopColor={activeRim.finishDark} />
                  </linearGradient>
                </defs>

                {/* Outer Tire */}
                <circle cx="160" cy="160" r="154" fill="url(#tireGrad)" stroke="#27272A" strokeWidth="2" />
                <circle cx="160" cy="160" r="134" fill="none" stroke="#26282E" strokeWidth="1.5" strokeDasharray="10 6" />

                {/* Inner Wheel Barrel */}
                <circle cx="160" cy="160" r="118" fill="#09090B" stroke="url(#rimLip)" strokeWidth="7" />

                {/* Drilled Brake Rotor (Heats Up on Hard Braking) */}
                <circle cx="160" cy="160" r="88" fill="url(#rotorGrad)" stroke="#52525B" strokeWidth="2" />
                <circle cx="160" cy="160" r="88" fill="url(#heatGlow)" />
                {Array.from({ length: 18 }).map((_, i) => {
                  const a = (i * 20 * Math.PI) / 180;
                  return (
                    <g key={i}>
                      <circle cx={160 + Math.cos(a) * 66} cy={160 + Math.sin(a) * 66} r="1.8" fill="#09090B" />
                      <circle cx={160 + Math.cos(a + 0.14) * 76} cy={160 + Math.sin(a + 0.14) * 76} r="1.8" fill="#09090B" />
                    </g>
                  );
                })}

                {/* STATIONARY M BRAKE CALIPER (Does NOT spin!) */}
                <path
                  d="M226 116 C250 132 254 188 226 204 L208 190 C226 176 226 144 208 130 Z"
                  fill={activeCaliper.hex}
                  stroke="#09090B"
                  strokeWidth="2.5"
                />
                <text x="231" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" transform="rotate(90 231 160)">
                  ///M
                </text>

                {/* SPINNING ALLOY SPOKES + TREAD MARKS */}
                <g ref={rimGroupRef} style={{ transformOrigin: "160px 160px", willChange: "transform" }}>
                  {/* Subtle rotating tire tread dashes */}
                  {Array.from({ length: 24 }).map((_, i) => (
                    <rect
                      key={`t-${i}`}
                      x="158"
                      y="7"
                      width="4"
                      height="9"
                      rx="1"
                      fill="#27272A"
                      transform={`rotate(${i * 15} 160 160)`}
                    />
                  ))}

                  {/* Spoke Geometry by Selected Rim Style */}
                  {rimId === "y-spoke" &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <g key={i} transform={`rotate(${i * 72} 160 160)`}>
                        <path
                          d="M153 130 L147 92 L126 46 L136 44 L156 88 L164 88 L184 44 L194 46 L173 92 L167 130 Z"
                          fill="url(#rimLip)"
                          stroke="#18181B"
                          strokeWidth="1.2"
                        />
                      </g>
                    ))}

                  {rimId === "star" &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <g key={i} transform={`rotate(${i * 72} 160 160)`}>
                        <polygon
                          points="150,132 142,46 160,42 178,46 170,132"
                          fill="url(#rimLip)"
                          stroke="#18181B"
                          strokeWidth="1.5"
                        />
                        <polygon points="156,125 153,50 167,50 164,125" fill="#18181B" />
                      </g>
                    ))}

                  {rimId === "aero" &&
                    Array.from({ length: 8 }).map((_, i) => (
                      <g key={i} transform={`rotate(${i * 45} 160 160)`}>
                        <path
                          d="M154 134 C144 96 150 66 172 44 L184 48 C168 72 164 100 168 134 Z"
                          fill="url(#rimLip)"
                          stroke="#0F172A"
                          strokeWidth="1.2"
                        />
                      </g>
                    ))}

                  {/* Center Hub & 5 Lug Bolts */}
                  <circle cx="160" cy="160" r="34" fill="#18181B" stroke="url(#rimLip)" strokeWidth="2.5" />
                  {Array.from({ length: 5 }).map((_, i) => {
                    const a = (i * 72 * Math.PI) / 180;
                    return (
                      <circle
                        key={`lug-${i}`}
                        cx={160 + Math.cos(a) * 24}
                        cy={160 + Math.sin(a) * 24}
                        r="3.2"
                        fill="#A1A1AA"
                        stroke="#09090B"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* BMW Center Cap Roundel */}
                  <circle cx="160" cy="160" r="16" fill="#09090B" stroke="#E4E4E7" strokeWidth="1.5" />
                  <circle cx="160" cy="160" r="10.5" fill="#FFFFFF" />
                  <path d="M160 160 L160 149.5 A10.5 10.5 0 0 0 149.5 160 Z" fill="#1C69D4" />
                  <path d="M160 160 L170.5 160 A10.5 10.5 0 0 1 160 170.5 Z" fill="#1C69D4" />
                </g>

                {/* High-Speed Motion Blur Ring Overlay */}
                <circle
                  cx="160"
                  cy="160"
                  r="82"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="66"
                  strokeDasharray="24 14 8 18"
                  style={{ opacity: blurOpacity, filter: "blur(5px)", transition: "opacity 0.12s" }}
                />
              </svg>
            </div>

            {/* Moving Asphalt Road Strip */}
            <div className="w-full max-w-md mt-2">
              <div
                ref={roadStripRef}
                className="h-2.5 w-full rounded-full opacity-75"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 36px, transparent 36px, transparent 120px)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                }}
              />
              <p className="text-center text-[10px] uppercase tracking-[0.26em] text-white/40 mt-3">
                {speed > 0 ? `ROLLING AT ${speed} KM/H · ${wheelRpm.toLocaleString("en-IN")} WHEEL RPM` : "SCROLL PAGE OR HOLD SPIN BELOW"}
              </p>
            </div>
          </div>

          {/* RIGHT: TELEMETRY, RIM SWITCHER & CONTROLS */}
          <div className="lg:col-span-5 p-7 sm:p-10 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-7">
            {/* Live Numbers */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">SPEED</p>
                <p className="text-2xl font-light tabular-nums mt-1">{speed}<span className="text-[10px] text-white/45 ml-1">km/h</span></p>
              </div>
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">WHEEL RPM</p>
                <p className="text-2xl font-light tabular-nums mt-1">{wheelRpm}</p>
              </div>
              <div className="p-3.5 bg-white/[0.03] border border-white/10">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/45">ROTOR TEMP</p>
                <p className={`text-2xl font-light tabular-nums mt-1 ${brakeTemp > 260 ? "text-orange-400" : "text-white"}`}>
                  {brakeTemp}°C
                </p>
              </div>
            </div>

            {/* Rim Style Selector */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/45 mb-2.5">01 · SELECT ALLOY DESIGN</p>
              <div className="space-y-2">
                {RIM_STYLES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRimId(r.id)}
                    className={`w-full px-4 py-2.5 text-left text-xs border flex items-center justify-between transition-colors cursor-pointer ${
                      rimId === r.id ? "bg-white text-black border-white font-semibold" : "border-white/15 text-white/75 hover:border-white/45"
                    }`}
                  >
                    <span>{r.name}</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-65">{r.spokes}-Spoke</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brake Caliper Selector */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/45 mb-2.5">02 · M BRAKE CALIPER</p>
              <div className="flex flex-wrap gap-2">
                {CALIPER_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCaliperId(c.id)}
                    className={`px-3 py-2 text-[11px] border flex items-center gap-2 cursor-pointer ${
                      caliperId === c.id ? "border-white bg-white/10 font-semibold" : "border-white/15 text-white/65"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Speed Cruise Slider */}
            <div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.22em] text-white/50 mb-1.5">
                <span>CRUISE SPEED SLIDER</span>
                <span>{speed} / 250 km/h</span>
              </div>
              <input
                type="range"
                min={0}
                max={250}
                value={speed}
                onChange={(e) => handleManualSlider(Number(e.target.value))}
                className="w-full accent-white cursor-pointer"
              />
            </div>

            {/* Action Pedals: Hold Spin + Hard Brake */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onMouseDown={handleAccelStart}
                onMouseUp={handleAccelEnd}
                onMouseLeave={handleAccelEnd}
                onTouchStart={(e) => {
                  e.preventDefault();
                  handleAccelStart();
                }}
                onTouchEnd={handleAccelEnd}
                className={`py-4 text-[11px] font-bold uppercase tracking-[0.22em] select-none flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  accelerating ? "bg-[#1C69D4] text-white" : "bg-white text-black hover:bg-neutral-200"
                }`}
              >
                <Flame className="w-4 h-4" /> {accelerating ? "SPINNING..." : "HOLD TO SPIN"}
              </button>

              <button
                onMouseDown={handleBrakeStart}
                onMouseUp={handleBrakeEnd}
                onMouseLeave={handleBrakeEnd}
                onTouchStart={(e) => {
                  e.preventDefault();
                  handleBrakeStart();
                }}
                onTouchEnd={handleBrakeEnd}
                className={`py-4 text-[11px] font-bold uppercase tracking-[0.22em] select-none border transition-colors cursor-pointer ${
                  braking
                    ? "bg-red-600 text-white border-red-600"
                    : "border-red-500/60 text-red-400 hover:bg-red-600 hover:text-white"
                }`}
              >
                {braking ? "BRAKING..." : "HARD BRAKE"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}