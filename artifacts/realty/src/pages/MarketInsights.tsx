import { useState, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  TrendingUp, TrendingDown, Flame, Clock, Home,
  BarChart2, DollarSign, ArrowRight, Calculator,
  ChevronDown, Info,
} from "lucide-react";
import { cityMarkets, MONTHS_LABELS, CityMarket } from "@/data/marketData";
import { Button } from "@/components/ui/button";

/* ─── Helpers ─────────────────────────────────────────── */
function fmtPrice(v: number, unit: CityMarket["priceUnit"]) {
  if (unit === "M") return `$${v.toFixed(v % 1 === 0 ? 0 : 1)}M`;
  return `$${v}K`;
}

/* ─── SVG Line Chart ──────────────────────────────────── */
const CW = 560, CH = 160;
const PAD = { t: 10, r: 12, b: 28, l: 58 };
const iW = CW - PAD.l - PAD.r;
const iH = CH - PAD.t - PAD.b;

function buildPath(data: number[]) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pad = (max - min) * 0.18 || 200;
  const lo = min - pad, hi = max + pad;
  const toX = (i: number) => (i / (data.length - 1)) * iW;
  const toY = (v: number) => iH - ((v - lo) / (hi - lo)) * iH;
  const pts = data.map((v, i) => [toX(i), toY(v)] as [number, number]);

  let line = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const cpx = px + (x - px) * 0.55;
    line += ` C ${cpx.toFixed(1)} ${py.toFixed(1)} ${cpx.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const area = `${line} L ${pts[pts.length - 1][0].toFixed(1)} ${iH} L ${pts[0][0].toFixed(1)} ${iH} Z`;
  return { line, area, pts, min, max, lo, hi };
}

function PriceChart({ data, unit, yoy }: { data: number[]; unit: CityMarket["priceUnit"]; yoy: number }) {
  const { line, area, pts, lo, hi } = buildPath(data);
  const [hovered, setHovered] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const positive = yoy >= 0;

  const yLabels = useMemo(() => {
    const step = (hi - lo) / 4;
    return Array.from({ length: 5 }, (_, i) => lo + i * step);
  }, [lo, hi]);

  function handleMouseMove(e: React.MouseEvent) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (CW / rect.width) - PAD.l;
    const idx = Math.round((mx / iW) * (data.length - 1));
    setHovered(Math.max(0, Math.min(data.length - 1, idx)));
  }

  const gradId = `grad-${unit}`;

  return (
    <div className="relative" onMouseLeave={() => setHovered(null)}>
      {/* Tooltip */}
      {hovered !== null && (
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-foreground/90 text-background text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap z-10 pointer-events-none">
          {MONTHS_LABELS[hovered]} — {unit === "M" ? `$${(data[hovered] / 1000).toFixed(2)}M` : `$${data[hovered]}K`}
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox={`0 0 ${CW} ${CH}`}
        className="w-full"
        onMouseMove={handleMouseMove}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={positive ? "#1d4ed8" : "#dc2626"} stopOpacity="0.18" />
            <stop offset="100%" stopColor={positive ? "#1d4ed8" : "#dc2626"} stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform={`translate(${PAD.l},${PAD.t})`}>
          {/* Y grid lines */}
          {yLabels.map((v, i) => {
            const y = iH - ((v - lo) / (hi - lo)) * iH;
            return (
              <g key={i}>
                <line x1={0} y1={y} x2={iW} y2={y} stroke="hsl(var(--border))" strokeWidth="1" strokeDasharray="4 4" />
                <text x={-8} y={y} textAnchor="end" dominantBaseline="middle" fontSize="9" fill="hsl(var(--muted-foreground))">
                  {unit === "M" ? `$${(v / 1000).toFixed(1)}M` : `$${Math.round(v)}K`}
                </text>
              </g>
            );
          })}

          {/* Area fill */}
          <path d={area} fill={`url(#${gradId})`} />

          {/* Line */}
          <motion.path
            d={line}
            fill="none"
            stroke={positive ? "#1d4ed8" : "#dc2626"}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* Hover point */}
          {hovered !== null && (
            <>
              <line
                x1={pts[hovered][0]} y1={0}
                x2={pts[hovered][0]} y2={iH}
                stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="3 3" opacity="0.6"
              />
              <circle cx={pts[hovered][0]} cy={pts[hovered][1]} r="5" fill={positive ? "#1d4ed8" : "#dc2626"} stroke="white" strokeWidth="2" />
            </>
          )}

          {/* X labels */}
          {MONTHS_LABELS.filter((_, i) => i % 2 === 0).map((lbl, i) => {
            const realIdx = i * 2;
            const x = (realIdx / (data.length - 1)) * iW;
            return (
              <text key={lbl} x={x} y={iH + 18} textAnchor="middle" fontSize="9" fill="hsl(var(--muted-foreground))">{lbl}</text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/* ─── Stat card ───────────────────────────────────────── */
function StatCard({ icon, label, value, sub, accent }: { icon: React.ReactNode; label: string; value: string; sub: string; accent?: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">{icon}</div>
        {accent && <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${accent}`}>{sub}</span>}
      </div>
      <p className="text-2xl font-extrabold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      {!accent && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

/* ─── Buy vs Rent Calculator ──────────────────────────── */
function BuyVsRentCalc({ market }: { market: CityMarket }) {
  const [homePrice, setHomePrice] = useState(String(Math.round(market.medianPrice * (market.priceUnit === "M" ? 1_000_000 : 1_000) / 100000) * 100000));
  const [monthlyRent, setMonthlyRent] = useState("4500");
  const [years, setYears] = useState("5");

  const price = Number(homePrice.replace(/,/g, "")) || 0;
  const rent = Number(monthlyRent.replace(/,/g, "")) || 0;
  const yrs = Number(years) || 5;

  const downPayment = price * 0.2;
  const loanAmt = price * 0.8;
  const rate = 0.0695 / 12;
  const n = 30 * 12;
  const monthly = loanAmt * (rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
  const totalBuyCost = downPayment + monthly * yrs * 12 + price * 0.01 * yrs; // maint
  const appreciation = price * Math.pow(1 + 0.05, yrs) - price;
  const netBuyCost = totalBuyCost - appreciation;
  const totalRentCost = rent * 12 * yrs * 1.03; // 3% rent increase/yr
  const diff = totalRentCost - netBuyCost;
  const buySaves = diff > 0;

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-5">
        <Calculator size={16} className="text-primary" />
        <h3 className="font-extrabold text-foreground">Buy vs. Rent Calculator</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          { label: "Home Price ($)", value: homePrice, set: setHomePrice, hint: "USD" },
          { label: "Monthly Rent ($)", value: monthlyRent, set: setMonthlyRent, hint: "per month" },
          { label: "Time Horizon (years)", value: years, set: setYears, hint: "years" },
        ].map(({ label, value, set, hint }) => (
          <div key={label}>
            <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block">{label}</label>
            <div className="relative">
              <input
                type="text"
                value={value}
                onChange={(e) => set(e.target.value)}
                className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-3 py-2.5 text-sm text-foreground outline-none transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{hint}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-xs font-bold text-blue-700 mb-1">Buy (net of appreciation)</p>
          <p className="text-lg font-extrabold text-blue-700">${Math.round(netBuyCost / 1000)}K</p>
          <p className="text-[11px] text-blue-600">${Math.round(monthly).toLocaleString()}/mo mortgage</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-xs font-bold text-amber-700 mb-1">Rent (total)</p>
          <p className="text-lg font-extrabold text-amber-700">${Math.round(totalRentCost / 1000)}K</p>
          <p className="text-[11px] text-amber-600">incl. 3% annual increases</p>
        </div>
      </div>

      <div className={`p-4 rounded-2xl flex items-center gap-3 ${buySaves ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}>
        {buySaves ? <TrendingUp size={16} className="text-green-600" /> : <TrendingDown size={16} className="text-red-500" />}
        <p className={`text-sm font-bold ${buySaves ? "text-green-700" : "text-red-600"}`}>
          {buySaves
            ? `Buying saves ~$${Math.round(Math.abs(diff) / 1000)}K over ${yrs} years vs. renting.`
            : `Renting saves ~$${Math.round(Math.abs(diff) / 1000)}K over ${yrs} years vs. buying.`}
        </p>
      </div>
      <p className="text-[11px] text-muted-foreground mt-2 flex items-center gap-1">
        <Info size={10} /> Estimates assume 6.95% mortgage rate, 20% down, 5% annual appreciation, 1% annual maintenance.
      </p>
    </div>
  );
}

/* ─── Main page ───────────────────────────────────────── */
export default function MarketInsights() {
  const [cityIdx, setCityIdx] = useState(0);
  const market = cityMarkets[cityIdx];
  const positive = market.yoyChange >= 0;

  const tempConfig = {
    hot:  { label: "Hot Market", color: "bg-red-100 text-red-700 border-red-200",   icon: <Flame size={13} className="text-red-500" /> },
    warm: { label: "Warm Market", color: "bg-amber-100 text-amber-700 border-amber-200", icon: <TrendingUp size={13} className="text-amber-500" /> },
    cool: { label: "Cool Market", color: "bg-blue-100 text-blue-700 border-blue-200",  icon: <TrendingDown size={13} className="text-blue-500" /> },
  }[market.temperature];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-10">
        <div className="container mx-auto">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <span>/</span>
                <span className="text-foreground font-medium">Market Insights</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">Market Insights</h1>
              <p className="text-muted-foreground max-w-lg">Live-updated pricing trends, inventory analysis, and buy-vs-rent data for America's top real estate markets.</p>
            </div>
            <Link href="/properties">
              <Button className="rounded-xl bg-primary text-white font-bold flex items-center gap-2">
                Browse Listings <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">

        {/* City tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {cityMarkets.map((m, i) => (
            <button
              key={m.city}
              onClick={() => setCityIdx(i)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${
                i === cityIdx ? "border-primary bg-primary/8 text-primary" : "border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              {m.city}
            </button>
          ))}
        </div>

        {/* City content */}
        <motion.div
          key={market.city}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* City title + temp badge */}
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-extrabold text-foreground">{market.city}</h2>
            <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${tempConfig.color}`}>
              {tempConfig.icon} {tempConfig.label}
            </span>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={<DollarSign size={16} />}
              label="Median Sale Price"
              value={fmtPrice(market.medianPrice, market.priceUnit)}
              sub={`${positive ? "+" : ""}${market.yoyChange}% vs. last year`}
              accent={positive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}
            />
            <StatCard
              icon={<Clock size={16} />}
              label="Avg. Days on Market"
              value={`${market.daysOnMarket} days`}
              sub={market.daysOnMarket < 30 ? "Moving fast" : market.daysOnMarket < 50 ? "Normal pace" : "Slower pace"}
            />
            <StatCard
              icon={<Home size={16} />}
              label="Active Listings"
              value={String(market.inventory)}
              sub="properties available"
            />
            <StatCard
              icon={<BarChart2 size={16} />}
              label="Price-to-Rent Ratio"
              value={`${market.priceToRentRatio}×`}
              sub={market.priceToRentRatio < 20 ? "Favors buying" : market.priceToRentRatio < 25 ? "Neutral" : "Consider renting"}
            />
          </div>

          {/* Chart + description */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-extrabold text-foreground flex items-center gap-2">
                <TrendingUp size={15} className="text-primary" />
                12-Month Price Trend
              </h3>
              <span className={`text-sm font-bold flex items-center gap-1 ${positive ? "text-green-600" : "text-red-500"}`}>
                {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                {positive ? "+" : ""}{market.yoyChange}% YoY
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-5">{market.description}</p>
            <PriceChart data={market.trend12m} unit={market.priceUnit} yoy={market.yoyChange} />
          </div>

          {/* Property type breakdown + buy vs rent — 2 cols on wide screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

            {/* Property type split */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-extrabold text-foreground mb-5 flex items-center gap-2">
                <BarChart2 size={15} className="text-primary" />
                Listing Breakdown
              </h3>
              <div className="space-y-3">
                {market.propertyTypeSplit.map((pt) => (
                  <div key={pt.type}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-semibold text-foreground">{pt.type}</span>
                      <span className="font-bold" style={{ color: pt.color }}>{pt.pct}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: pt.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pt.pct}%` }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick links to filtered listings */}
              <div className="mt-5 pt-4 border-t border-border">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Browse {market.city}</p>
                <div className="flex gap-2 flex-wrap">
                  <Link href={`/properties?q=${encodeURIComponent(market.city)}&type=sale`}>
                    <button className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors flex items-center gap-1">
                      For Sale <ArrowRight size={10} />
                    </button>
                  </Link>
                  <Link href={`/properties?q=${encodeURIComponent(market.city)}&type=rent`}>
                    <button className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition-colors flex items-center gap-1">
                      For Rent <ArrowRight size={10} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Market health indicators */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-extrabold text-foreground mb-5 flex items-center gap-2">
                <Flame size={15} className="text-primary" />
                Market Health Indicators
              </h3>
              <div className="space-y-4">
                {[
                  {
                    label: "Demand Strength",
                    value: Math.max(10, 100 - market.daysOnMarket * 1.5),
                    desc: market.daysOnMarket < 25 ? "Extremely high buyer demand" : market.daysOnMarket < 45 ? "Healthy demand" : "Moderate demand",
                    color: "#1d4ed8",
                  },
                  {
                    label: "Price Growth",
                    value: Math.min(100, Math.max(0, 50 + market.yoyChange * 4)),
                    desc: `${market.yoyChange}% appreciation over 12 months`,
                    color: "#16a34a",
                  },
                  {
                    label: "Inventory Tightness",
                    value: Math.max(10, 100 - market.inventory * 1.2),
                    desc: market.inventory < 20 ? "Very limited supply" : market.inventory < 40 ? "Below-average supply" : "Adequate supply",
                    color: "#d97706",
                  },
                  {
                    label: "Investment Score",
                    value: Math.min(100, Math.max(20, 100 - market.priceToRentRatio * 2.5)),
                    desc: market.priceToRentRatio < 20 ? "Strong rental yield" : "Moderate rental yield",
                    color: "#7c3aed",
                  },
                ].map((ind) => (
                  <div key={ind.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-foreground">{ind.label}</span>
                      <span className="font-bold text-foreground">{Math.round(ind.value)}/100</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden mb-1">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: ind.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${ind.value}%` }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground">{ind.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Buy vs Rent calculator */}
          <BuyVsRentCalc market={market} />

        </motion.div>
      </div>
    </div>
  );
}
