import { useState } from "react";
import { RotateCcw, SlidersHorizontal, Volume2, ShieldAlert, Sparkles } from "lucide-react";
import { ALL_BMW_CATALOG } from "../data/bmwCatalog";
import { playIgnitionSound } from "../utils/bmwAudio";

const CATEGORIES = ["SUV", "Sedan", "Coupé", "Convertible"];
const SERIES_LIST = ["X", "7", "5", "4", "3", "2"];
const DRIVETRAINS = ["100% Electric", "Plug-in Hybrid", "Petrol", "Diesel"];

export default function AllModelsPage({ accent, onConfigure, onBookTestDrive }) {
  const [body, setBody] = useState("All");
  const [series, setSeries] = useState("All");
  const [drivetrain, setDrivetrain] = useState("All");
  const [onlyM, setOnlyM] = useState(false);
  const [furtherCat, setFurtherCat] = useState("All"); // All | Concept Cars | Protection Cars
  const [maxPriceCr, setMaxPriceCr] = useState(2.5);

  const resetAll = () => {
    setBody("All");
    setSeries("All");
    setDrivetrain("All");
    setOnlyM(false);
    setFurtherCat("All");
    setMaxPriceCr(2.5);
  };

  const filtered = ALL_BMW_CATALOG.filter((car) => {
    if (body !== "All" && car.body !== body) return false;
    if (series !== "All" && car.series !== series) return false;
    if (drivetrain !== "All" && car.drivetrain !== drivetrain) return false;
    if (onlyM && !car.isM) return false;
    if (furtherCat !== "All" && car.special !== furtherCat) return false;
    if (car.priceNum > 0 && car.priceNum > maxPriceCr * 10000000) return false;
    return true;
  });

  // Group into exact official sections
  const groups = [
    {
      title: "Full electric",
      items: filtered.filter((c) => c.drivetrain === "100% Electric" && !c.special),
    },
    {
      title: "Plug-in hybrid",
      items: filtered.filter((c) => c.drivetrain === "Plug-in Hybrid" && !c.special),
    },
    {
      title: "Petrol",
      items: filtered.filter((c) => c.drivetrain === "Petrol" && !c.special),
    },
    {
      title: "Diesel",
      items: filtered.filter((c) => c.drivetrain === "Diesel" && !c.special),
    },
    {
      title: "Concept cars",
      items: filtered.filter((c) => c.special === "Concept Cars"),
    },
    {
      title: "Protection vehicles",
      items: filtered.filter((c) => c.special === "Protection Cars"),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="border-b border-white/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.34em]" style={{ color: accent }}>
            BMW INDIA MODEL RANGE 2026
          </p>
          <h1 className="text-4xl sm:text-6xl font-light tracking-tight mt-2">
            Discover all BMW models.
          </h1>
          <p className="text-sm text-white/60 mt-2 max-w-2xl">
            Explore the entire BMW lineup — from 100% electric sedans and M Power beasts to futuristic
            Neue Klasse concepts and VR9 armoured protection vehicles.
          </p>
        </div>
        <div className="text-xs uppercase tracking-[0.22em] text-white/60">
          Showing <span className="text-white font-semibold">{filtered.length}</span> of{" "}
          {ALL_BMW_CATALOG.length} Models
        </div>
      </div>

      {/* Filter Control Deck */}
      <div className="bg-white/[0.03] border border-white/10 p-6 sm:p-8 mb-14 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" style={{ color: accent }} /> Filter Lineup
          </span>
          <button
            onClick={resetAll}
            className="text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset all
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Categories */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">Categories</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setBody(cat)}
                  className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${
                    body === cat
                      ? "bg-white text-black border-white font-semibold"
                      : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Series */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">Series</p>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...SERIES_LIST].map((s) => (
                <button
                  key={s}
                  onClick={() => setSeries(s)}
                  className={`px-3 py-1.5 text-xs border cursor-pointer transition-colors ${
                    series === s
                      ? "text-white font-semibold"
                      : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                  style={series === s ? { backgroundColor: accent, borderColor: accent } : undefined}
                >
                  {s === "All" ? "All" : s}
                </button>
              ))}
            </div>
          </div>

          {/* Drivetrain + BMW M */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-2.5">
              Drivetrain variants
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["All", ...DRIVETRAINS].map((d) => (
                <button
                  key={d}
                  onClick={() => setDrivetrain(d)}
                  className={`px-2.5 py-1.5 text-[11px] border cursor-pointer ${
                    drivetrain === d
                      ? "bg-white text-black border-white font-semibold"
                      : "border-white/15 text-white/70 hover:border-white/45"
                  }`}
                >
                  {d}
                </button>
              ))}
              <button
                onClick={() => setOnlyM(!onlyM)}
                className={`px-3 py-1.5 text-[11px] font-bold border cursor-pointer ${
                  onlyM
                    ? "bg-[#E22718] border-[#E22718] text-white"
                    : "border-[#E22718]/50 text-[#FF6B60] hover:bg-[#E22718]/20"
                }`}
              >
                ///M BMW M
              </button>
            </div>
          </div>

          {/* Price + Further Categories */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1.5">
                <span>Price Up To</span>
                <span className="text-white font-semibold">₹{maxPriceCr.toFixed(1)} Cr</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.1}
                value={maxPriceCr}
                onChange={(e) => setMaxPriceCr(Number(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: accent }}
              />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/45 mb-1.5">
                Further categories
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["All", "Concept Cars", "Protection Cars"].map((fc) => (
                  <button
                    key={fc}
                    onClick={() => setFurtherCat(fc)}
                    className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                      furtherCat === fc
                        ? "bg-white text-black border-white font-semibold"
                        : "border-white/15 text-white/70 hover:border-white/45"
                    }`}
                  >
                    {fc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grouped Model Cards */}
      {groups.length === 0 ? (
        <div className="py-20 text-center border border-white/10 bg-white/[0.02]">
          <p className="text-xl font-light text-white/80">No BMW models match your current filter.</p>
          <button
            onClick={resetAll}
            className="mt-5 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-white cursor-pointer"
            style={{ backgroundColor: accent }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-16">
          {groups.map((grp) => (
            <section key={grp.title}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-2xl sm:text-3xl font-light">
                  {grp.title}{" "}
                  <span className="text-white/45 text-lg">({grp.items.length})</span>
                </h2>
                <span className="h-[1px] flex-1 bg-white/10" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {grp.items.map((car) => (
                  <div
                    key={car.id}
                    className="bg-white/[0.03] border border-white/10 hover:border-white/35 hover:-translate-y-1 transition-all flex flex-col overflow-hidden group"
                  >
                    <div className="h-44 relative overflow-hidden bg-black">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        <span className="px-2.5 py-0.5 bg-black/80 border border-white/15 text-[10px] uppercase tracking-[0.16em]">
                          {car.body}
                        </span>
                        {car.badge && (
                          <span
                            className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
                            style={{
                              backgroundColor: car.isM
                                ? "#E22718"
                                : car.special
                                ? "#111827"
                                : accent,
                            }}
                          >
                            {car.badge}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => playIgnitionSound(car.soundType)}
                        title="Hear Engine / EV Sound"
                        className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/75 border border-white/25 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-medium leading-snug">{car.name}</h3>
                        {car.special === "Concept Cars" && (
                          <Sparkles className="w-4 h-4 text-[#00B4D8] shrink-0 mt-1" />
                        )}
                        {car.special === "Protection Cars" && (
                          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                        )}
                      </div>

                      <p className="text-sm font-semibold mt-1" style={{ color: accent }}>
                        {car.priceDisplay}
                      </p>

                      <p className="text-[11px] uppercase tracking-[0.16em] text-white/50 mt-2">
                        {car.drivetrain} · {car.power} · {car.zeroToHundred}
                      </p>

                      <p className="text-xs text-white/60 mt-2.5 line-clamp-2 flex-1">
                        {car.tagline}
                      </p>

                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                        {car.priceNum > 0 ? (
                          <button
                            onClick={() =>
                              onConfigure({
                                ...car,
                                shortName: car.name,
                                badge: car.badge || car.series,
                                fuel: car.drivetrain,
                              })
                            }
                            className="flex-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            Configure
                          </button>
                        ) : (
                          <button
                            onClick={() => onBookTestDrive(car.name)}
                            className="flex-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            Private Enquiry
                          </button>
                        )}
                        <button
                          onClick={() => onBookTestDrive(car.name)}
                          className="px-3 py-2 border border-white/25 hover:border-white text-[11px] uppercase tracking-[0.14em] cursor-pointer"
                        >
                          Test Drive
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}