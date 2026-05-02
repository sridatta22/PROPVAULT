import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, Bus, ShoppingBag, Leaf, HeartPulse,
  Utensils, MapPin, ChevronDown, ChevronUp, Star,
  Footprints, TrendingUp, Shield, School,
} from "lucide-react";
import { getNeighborhood, NearbyPlace } from "@/data/neighborhoods";

/* ─── Score arc / gauge ─────────────────────────────────── */
function ScoreGauge({
  score, label, icon, color,
}: {
  score: number; label: string; icon: React.ReactNode; color: string;
}) {
  const radius = 30;
  const circ = 2 * Math.PI * radius;
  const arc = circ * 0.75;
  const offset = arc - (arc * score) / 100;
  const trackColor = "hsl(var(--muted))";

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-[135deg]">
          <circle cx="40" cy="40" r={radius} fill="none" stroke={trackColor} strokeWidth="8"
            strokeDasharray={`${arc} ${circ - arc}`} strokeLinecap="round" />
          <motion.circle
            cx="40" cy="40" r={radius} fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={`${arc} ${circ - arc}`} strokeLinecap="round"
            initial={{ strokeDashoffset: arc }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
            style={{ strokeDashoffset: offset }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-extrabold text-foreground leading-none">{score}</span>
          <div className="text-muted-foreground mt-0.5">{icon}</div>
        </div>
      </div>
      <span className="text-xs font-semibold text-foreground text-center leading-tight">{label}</span>
    </div>
  );
}

/* ─── Score bar (horizontal) ───────────────────────────── */
function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="h-2 rounded-full bg-muted overflow-hidden flex-1">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      />
    </div>
  );
}

/* ─── Category icon + color ────────────────────────────── */
const CATEGORY_META: Record<NearbyPlace["category"], { icon: React.ReactNode; color: string; bg: string; label: string }> = {
  school:     { icon: <GraduationCap size={13} />, color: "text-blue-600",   bg: "bg-blue-100",   label: "School"     },
  restaurant: { icon: <Utensils size={13} />,      color: "text-orange-500", bg: "bg-orange-100", label: "Restaurant" },
  park:       { icon: <Leaf size={13} />,           color: "text-green-600",  bg: "bg-green-100",  label: "Park"       },
  transit:    { icon: <Bus size={13} />,            color: "text-violet-600", bg: "bg-violet-100", label: "Transit"    },
  shop:       { icon: <ShoppingBag size={13} />,    color: "text-amber-600",  bg: "bg-amber-100",  label: "Shopping"   },
  hospital:   { icon: <HeartPulse size={13} />,     color: "text-red-600",    bg: "bg-red-100",    label: "Hospital"   },
};

/* ─── Mini map ─────────────────────────────────────────── */
type MapTheme = "coastal" | "urban" | "mountain" | "suburban";

interface PinDef {
  x: number; y: number;
  category: NearbyPlace["category"] | "home";
  label: string;
  pulse?: boolean;
}

function buildPins(places: NearbyPlace[], theme: MapTheme): PinDef[] {
  const pins: PinDef[] = [{ x: 50, y: 50, category: "home", label: "Property", pulse: true }];
  const positions: [number, number][] = [
    [30, 30], [68, 28], [22, 60], [74, 62], [45, 22], [78, 44], [18, 42], [56, 74], [38, 70],
  ];
  places.slice(0, 8).forEach((p, i) => {
    const [x, y] = positions[i] || [50 + (i * 7) % 30, 50 + (i * 5) % 30];
    pins.push({ x, y, category: p.category, label: p.name });
  });
  return pins;
}

const THEME_BG: Record<MapTheme, string> = {
  coastal:  "#dbeafe",
  urban:    "#f1f5f9",
  mountain: "#dcfce7",
  suburban: "#fef9ee",
};

const ZONE_DEFS: Record<MapTheme, { fill: string; x: number; y: number; w: number; h: number; rx?: number }[]> = {
  coastal: [
    { fill: "#bfdbfe", x: 60, y: 0, w: 100, h: 100, rx: 0 },  // water
    { fill: "#bbf7d0", x: 5,  y: 65, w: 45, h: 30, rx: 4 },   // park
    { fill: "#e2e8f0", x: 10, y: 10, w: 50, h: 20, rx: 3 },   // block
    { fill: "#e2e8f0", x: 10, y: 35, w: 30, h: 25, rx: 3 },
  ],
  urban: [
    { fill: "#e2e8f0", x: 5,  y: 5,  w: 25, h: 40, rx: 2 },
    { fill: "#e2e8f0", x: 35, y: 5,  w: 25, h: 40, rx: 2 },
    { fill: "#e2e8f0", x: 65, y: 5,  w: 28, h: 40, rx: 2 },
    { fill: "#e2e8f0", x: 5,  y: 55, w: 35, h: 38, rx: 2 },
    { fill: "#e2e8f0", x: 50, y: 55, w: 43, h: 38, rx: 2 },
    { fill: "#bbf7d0", x: 38, y: 45, w: 12, h: 12, rx: 6 },   // small park
  ],
  mountain: [
    { fill: "#86efac", x: 0,  y: 0,  w: 100, h: 100, rx: 0 },  // forest
    { fill: "#d1fae5", x: 20, y: 30, w: 60,  h: 40,  rx: 4 },  // clearing
    { fill: "#c7d2fe", x: 55, y: 60, w: 40,  h: 30,  rx: 2 },  // lake
    { fill: "#e2e8f0", x: 22, y: 35, w: 20,  h: 18,  rx: 2 },  // buildings
  ],
  suburban: [
    { fill: "#bbf7d0", x: 0,  y: 60, w: 100, h: 40, rx: 0 },   // park
    { fill: "#e2e8f0", x: 5,  y: 5,  w: 40,  h: 30, rx: 3 },
    { fill: "#e2e8f0", x: 55, y: 5,  w: 40,  h: 30, rx: 3 },
    { fill: "#e2e8f0", x: 5,  y: 40, w: 25,  h: 15, rx: 3 },
  ],
};

function MiniMap({ places, theme, city }: { places: NearbyPlace[]; theme: MapTheme; city: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const pins = buildPins(places, theme);
  const zones = ZONE_DEFS[theme];

  const roadColor = "#94a3b8";
  const roads = theme === "urban"
    ? [
        { x1: 0, y1: 48, x2: 100, y2: 48 },
        { x1: 0, y1: 62, x2: 100, y2: 62 },
        { x1: 32, y1: 0, x2: 32, y2: 100 },
        { x1: 62, y1: 0, x2: 62, y2: 100 },
      ]
    : theme === "coastal"
    ? [
        { x1: 0,  y1: 50, x2: 62,  y2: 50 },
        { x1: 40, y1: 0,  x2: 40,  y2: 100 },
      ]
    : theme === "mountain"
    ? [
        { x1: 10, y1: 55, x2: 90, y2: 55 },
        { x1: 45, y1: 20, x2: 45, y2: 80 },
      ]
    : [
        { x1: 0, y1: 52, x2: 100, y2: 52 },
        { x1: 48, y1: 0, x2: 48,  y2: 100 },
      ];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-border" style={{ height: 260 }}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        style={{ background: THEME_BG[theme] }}
      >
        {/* Zones */}
        {zones.map((z, i) => (
          <rect key={i} x={z.x} y={z.y} width={z.w} height={z.h} fill={z.fill} rx={z.rx || 0} />
        ))}

        {/* Roads */}
        {roads.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke={roadColor} strokeWidth="1.5" strokeOpacity="0.7" />
        ))}

        {/* Pins */}
        {pins.map((pin) => {
          const isHome = pin.category === "home";
          const meta = isHome ? null : CATEGORY_META[pin.category as NearbyPlace["category"]];
          const pinColor = isHome
            ? "#1d4ed8"
            : pin.category === "school"    ? "#2563eb"
            : pin.category === "park"      ? "#16a34a"
            : pin.category === "transit"   ? "#7c3aed"
            : pin.category === "restaurant"? "#ea580c"
            : pin.category === "hospital"  ? "#dc2626"
            : "#d97706";

          return (
            <g
              key={pin.label}
              transform={`translate(${pin.x}, ${pin.y})`}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setHovered(pin.label)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Pulse ring for home */}
              {pin.pulse && (
                <>
                  <circle r="6" fill={pinColor} fillOpacity="0.15">
                    <animate attributeName="r" values="5;9;5" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="fill-opacity" values="0.2;0;0.2" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                </>
              )}

              {/* Pin body */}
              {isHome ? (
                <>
                  <circle r="5.5" fill={pinColor} />
                  <text x="0" y="0.5" textAnchor="middle" dominantBaseline="middle" fontSize="4" fill="white" fontWeight="bold">⌂</text>
                </>
              ) : (
                <>
                  <circle r="3.5" fill="white" stroke={pinColor} strokeWidth="0.8" />
                  <circle r="2" fill={pinColor} />
                </>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-2 left-2 flex gap-1.5 flex-wrap">
        {(["school","restaurant","park","transit"] as NearbyPlace["category"][]).map((cat) => {
          const m = CATEGORY_META[cat];
          return (
            <div key={cat} className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${m.bg} ${m.color} shadow-sm`}>
              {m.icon} {m.label}
            </div>
          );
        })}
      </div>

      {/* City label */}
      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 text-[11px] font-bold text-foreground flex items-center gap-1 shadow-sm">
        <MapPin size={9} className="text-primary" /> {city}
      </div>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-2 left-2 bg-foreground/90 text-background text-[11px] font-semibold px-2.5 py-1.5 rounded-lg shadow-lg max-w-[140px] leading-tight"
          >
            {hovered}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Star rating ──────────────────────────────────────── */
function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={10} className={i < rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground"} />
      ))}
    </span>
  );
}

/* ─── Main component ───────────────────────────────────── */
export function NeighborhoodInsights({ city }: { city: string }) {
  const data = getNeighborhood(city);
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState<NearbyPlace["category"] | "all">("all");

  const scores = [
    { score: data.walkScore,    label: "Walk Score",    icon: <Footprints size={12} />,   color: "#16a34a" },
    { score: data.transitScore, label: "Transit Score", icon: <Bus size={12} />,          color: "#7c3aed" },
    { score: data.schoolScore,  label: "School Score",  icon: <School size={12} />,       color: "#2563eb" },
    { score: data.safetyScore,  label: "Safety Score",  icon: <Shield size={12} />,       color: "#d97706" },
  ];

  const categories = ["all", ...Array.from(new Set(data.places.map((p) => p.category)))] as (NearbyPlace["category"] | "all")[];
  const filtered = activeFilter === "all" ? data.places : data.places.filter((p) => p.category === activeFilter);
  const displayed = showAll ? filtered : filtered.slice(0, 5);

  function scoreLabel(s: number) {
    if (s >= 90) return { text: "Exceptional", color: "text-green-600" };
    if (s >= 75) return { text: "Excellent", color: "text-blue-600" };
    if (s >= 60) return { text: "Good", color: "text-primary" };
    if (s >= 40) return { text: "Fair", color: "text-amber-600" };
    return { text: "Car-Dependent", color: "text-muted-foreground" };
  }

  return (
    <section className="mb-10" aria-labelledby="neighborhood-heading">
      <h2 id="neighborhood-heading" className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
        <MapPin size={18} className="text-primary" />
        Neighborhood Insights
      </h2>

      {/* Score gauges */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-5">
        <div className="flex items-start justify-between gap-2 mb-5">
          <div>
            <p className="font-bold text-foreground text-base">{city} Area Scores</p>
            <p className="text-sm text-muted-foreground mt-0.5 max-w-sm leading-relaxed">{data.description}</p>
          </div>
          <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full flex-shrink-0">
            <TrendingUp size={13} className="text-primary" />
            <span className="text-xs font-bold text-primary">
              {Math.round((data.walkScore + data.transitScore + data.schoolScore + data.safetyScore) / 4)} overall
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {scores.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3">
              <ScoreGauge score={s.score} label={s.label} icon={s.icon} color={s.color} />
              <div className="w-full space-y-1">
                <ScoreBar score={s.score} color={s.color} />
                <p className={`text-[11px] font-bold text-center ${scoreLabel(s.score).color}`}>
                  {scoreLabel(s.score).text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini map + places */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Map */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
            <MapPin size={13} className="text-primary" /> Area Map
          </p>
          <MiniMap places={data.places} theme={data.mapTheme} city={city} />
        </div>

        {/* Nearby places */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
            <Leaf size={13} className="text-primary" /> Nearby Places
          </p>

          {/* Category filter pills */}
          <div className="flex gap-1.5 flex-wrap mb-3">
            {categories.map((cat) => {
              const meta = cat === "all" ? null : CATEGORY_META[cat];
              return (
                <button
                  key={cat}
                  onClick={() => { setActiveFilter(cat); setShowAll(false); }}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border-2 transition-all capitalize ${
                    activeFilter === cat
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {cat === "all" ? "All" : meta?.label}
                </button>
              );
            })}
          </div>

          {/* Place list */}
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {displayed.map((place, i) => {
                const meta = CATEGORY_META[place.category];
                return (
                  <motion.div
                    key={place.name}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors group"
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.color}`}>
                      {meta.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {place.name}
                      </p>
                      {place.detail && (
                        <p className="text-[11px] text-muted-foreground line-clamp-1">{place.detail}</p>
                      )}
                      {place.rating && <Stars rating={place.rating} />}
                    </div>
                    <span className="text-xs font-bold text-muted-foreground flex-shrink-0 flex items-center gap-0.5">
                      <MapPin size={9} />{place.distance}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filtered.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs font-bold text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 rounded-xl py-2.5 transition-colors"
            >
              {showAll ? (
                <><ChevronUp size={13} /> Show less</>
              ) : (
                <><ChevronDown size={13} /> Show {filtered.length - 5} more</>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
