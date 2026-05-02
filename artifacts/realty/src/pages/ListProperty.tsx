import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Home, Building, Hotel, Mountain, Trees, CheckCircle,
  ChevronRight, ChevronLeft, Tag, Key, Bed, Bath, Square,
  DollarSign, MapPin, FileText, Sparkles, Lock, Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/AuthModal";

/* ─── Types ───────────────────────────────────────────── */
type TransactionType = "sale" | "rent" | "";
type PropType = "house" | "apartment" | "villa" | "penthouse" | "cabin" | "townhouse" | "";

interface ListingForm {
  transactionType: TransactionType;
  propertyType: PropType;
  title: string;
  city: string;
  address: string;
  description: string;
  beds: string;
  baths: string;
  sqft: string;
  price: string;
  amenities: string[];
}

const INITIAL: ListingForm = {
  transactionType: "", propertyType: "", title: "", city: "", address: "",
  description: "", beds: "", baths: "", sqft: "", price: "", amenities: [],
};

/* ─── Static data ─────────────────────────────────────── */
const PROP_TYPES = [
  { value: "house", label: "House", icon: Home, desc: "Single-family residential" },
  { value: "apartment", label: "Apartment", icon: Building, desc: "Unit in a building" },
  { value: "villa", label: "Villa", icon: Hotel, desc: "Luxury standalone home" },
  { value: "penthouse", label: "Penthouse", icon: Building, desc: "Top-floor luxury unit" },
  { value: "cabin", label: "Cabin", icon: Mountain, desc: "Rustic retreat or chalet" },
  { value: "townhouse", label: "Townhouse", icon: Trees, desc: "Multi-level row house" },
] as const;

const CITIES = ["Malibu", "New York", "Miami", "Aspen", "Jackson Hole", "Boston", "San Diego", "Chicago", "Los Angeles", "San Francisco", "Austin", "Seattle"];

const AMENITIES_LIST = [
  "Swimming Pool", "Home Theater", "Smart Home System", "Wine Cellar",
  "Gym & Fitness Room", "Gourmet Kitchen", "Outdoor Entertaining", "3-Car Garage",
  "Solar Panels", "Security System", "Private Garden", "Fireplace",
  "Elevator", "Ocean View", "Mountain View", "City View",
];

const STEPS = [
  { num: 1, label: "Property Type", icon: Home },
  { num: 2, label: "Location", icon: MapPin },
  { num: 3, label: "Details & Pricing", icon: DollarSign },
  { num: 4, label: "Review", icon: CheckCircle },
];

/* ─── Stepper progress ────────────────────────────────── */
function StepProgress({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map((s, i) => (
        <div key={s.num} className="flex items-center flex-1 last:flex-none">
          <div className={`relative flex flex-col items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm transition-all duration-300 z-10 ${
              step > s.num ? "bg-primary text-white" : step === s.num ? "bg-primary text-white ring-4 ring-primary/20" : "bg-muted text-muted-foreground"
            }`}>
              {step > s.num ? <CheckCircle size={16} /> : s.num}
            </div>
            <p className={`text-[11px] font-semibold mt-1.5 hidden sm:block text-center leading-tight ${step >= s.num ? "text-primary" : "text-muted-foreground"}`}>
              {s.label}
            </p>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`h-1 flex-1 mx-1 rounded-full transition-all duration-500 ${step > s.num ? "bg-primary" : "bg-muted"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Stepper component ────────────────────────────────── */
function Stepper({ value, min = 0, max = 20, onChange }: { value: string; min?: number; max?: number; onChange: (v: string) => void }) {
  const n = Number(value) || 0;
  return (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => onChange(String(Math.max(min, n - 1)))}
        className="w-9 h-9 rounded-xl border-2 border-border hover:border-primary bg-background font-bold text-lg flex items-center justify-center transition-colors disabled:opacity-40"
        disabled={n <= min}>−</button>
      <span className="w-10 text-center text-xl font-extrabold text-foreground">{value || "0"}</span>
      <button type="button" onClick={() => onChange(String(Math.min(max, n + 1)))}
        className="w-9 h-9 rounded-xl border-2 border-border hover:border-primary bg-background font-bold text-lg flex items-center justify-center transition-colors disabled:opacity-40"
        disabled={n >= max}>+</button>
    </div>
  );
}

/* ─── formatPrice ─────────────────────────────────────── */
function formatPrice(val: string, type: TransactionType) {
  const n = Number(val.replace(/,/g, ""));
  if (!n) return "—";
  if (type === "rent") return `$${n.toLocaleString()} / month`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 2)}M`;
  return `$${n.toLocaleString()}`;
}

/* ─── Main page ───────────────────────────────────────── */
export default function ListProperty() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ListingForm>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const refNum = `PV-${Math.floor(100000 + Math.random() * 900000)}`;

  function set<K extends keyof ListingForm>(key: K, value: ListingForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  }

  function toggleAmenity(a: string) {
    set("amenities", form.amenities.includes(a) ? form.amenities.filter((x) => x !== a) : [...form.amenities, a]);
  }

  function validate(s: number): boolean {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!form.transactionType) e.transactionType = "Select a transaction type";
      if (!form.propertyType) e.propertyType = "Select a property type";
    }
    if (s === 2) {
      if (!form.title.trim() || form.title.length < 5) e.title = "Title must be at least 5 characters";
      if (!form.city) e.city = "Select a city";
      if (!form.description.trim() || form.description.length < 20) e.description = "Description must be at least 20 characters";
    }
    if (s === 3) {
      if (!form.beds || form.beds === "0") e.beds = "Add number of bedrooms";
      if (!form.baths || form.baths === "0") e.baths = "Add number of bathrooms";
      if (!form.sqft || Number(form.sqft) < 100) e.sqft = "Enter a valid size";
      if (!form.price || Number(form.price.replace(/,/g, "")) < 1) e.price = "Enter a valid price";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate(step)) setStep((s) => s + 1);
  }
  function back() { setStep((s) => s - 1); }

  function handleSubmit() {
    if (!user) { setShowAuth(true); return; }
    setSubmitted(true);
  }

  /* ─── Success screen ── */
  if (submitted) {
    return (
      <div className="pt-20 min-h-screen bg-background flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="text-center max-w-lg"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle size={44} className="text-primary" />
          </motion.div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">Listing Submitted!</h1>
          <p className="text-muted-foreground mb-6">Your property has been received and will go live within 24 hours after verification by our team.</p>
          <div className="bg-card border border-border rounded-2xl p-6 mb-8 text-left">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Reference Number</p>
            <p className="text-2xl font-extrabold text-primary">{refNum}</p>
            <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm text-foreground">
              <div className="flex justify-between"><span className="text-muted-foreground">Property</span><span className="font-semibold">{form.title}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">City</span><span className="font-semibold">{form.city}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Listing Price</span><span className="font-semibold">{formatPrice(form.price, form.transactionType)}</span></div>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/properties" className="flex-1">
              <Button className="w-full rounded-xl bg-primary text-white font-bold">Browse Listings</Button>
            </Link>
            <Link href="/profile" className="flex-1">
              <Button variant="outline" className="w-full rounded-xl font-bold">My Dashboard</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero bar */}
      <div className="bg-card border-b border-border px-6 py-8">
        <div className="container mx-auto max-w-3xl">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground">List Your Property</h1>
          </div>
          <p className="text-muted-foreground text-sm ml-12">Your listing goes live to thousands of qualified buyers within 24 hours.</p>
        </div>
      </div>

      <div className="container mx-auto max-w-3xl px-6 py-10">
        <StepProgress step={step} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >

            {/* ─── Step 1 ─── */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-extrabold text-foreground mb-1">What are you listing?</h2>
                <p className="text-muted-foreground text-sm mb-6">Choose the listing type and property category.</p>

                {/* Transaction type */}
                <div className="mb-8">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 block">Listing Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      { value: "sale", label: "For Sale", icon: Tag, desc: "Selling your property", color: "blue" },
                      { value: "rent", label: "For Rent", icon: Key, desc: "Renting / leasing out", color: "amber" },
                    ] as const).map((opt) => {
                      const active = form.transactionType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => set("transactionType", opt.value)}
                          className={`p-5 rounded-2xl border-2 text-left transition-all ${active ? (opt.color === "blue" ? "border-blue-600 bg-blue-50" : "border-amber-500 bg-amber-50") : "border-border hover:border-primary/40 bg-card"}`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${active ? (opt.color === "blue" ? "bg-blue-600 text-white" : "bg-amber-500 text-white") : "bg-muted text-muted-foreground"}`}>
                            <opt.icon size={18} />
                          </div>
                          <p className={`font-bold text-sm ${active ? "text-foreground" : "text-foreground"}`}>{opt.label}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                  {errors.transactionType && <p className="text-red-500 text-xs mt-2">{errors.transactionType}</p>}
                </div>

                {/* Property type */}
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 block">Property Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {PROP_TYPES.map((pt) => {
                      const active = form.propertyType === pt.value;
                      return (
                        <button
                          key={pt.value}
                          type="button"
                          onClick={() => set("propertyType", pt.value)}
                          className={`p-4 rounded-2xl border-2 text-left transition-all ${active ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/40 bg-card"}`}
                        >
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${active ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                            <pt.icon size={16} />
                          </div>
                          <p className={`font-bold text-sm ${active ? "text-primary" : "text-foreground"}`}>{pt.label}</p>
                          <p className="text-[11px] text-muted-foreground">{pt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                  {errors.propertyType && <p className="text-red-500 text-xs mt-2">{errors.propertyType}</p>}
                </div>
              </div>
            )}

            {/* ─── Step 2 ─── */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-foreground mb-1">Location & Description</h2>
                  <p className="text-muted-foreground text-sm">Tell buyers where it is and what makes it special.</p>
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Listing Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Stunning Oceanfront Villa with Private Pool"
                    value={form.title}
                    onChange={(e) => set("title", e.target.value)}
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">City *</label>
                    <select
                      value={form.city}
                      onChange={(e) => set("city", e.target.value)}
                      className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none transition-colors text-sm"
                    >
                      <option value="">Select a city…</option>
                      {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Street Address (optional)</label>
                    <input
                      type="text"
                      placeholder="Street address or neighborhood"
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">
                    Description * <span className="text-muted-foreground font-normal normal-case">({form.description.length} chars)</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your property's standout features, recent renovations, views, and lifestyle it offers…"
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm resize-none"
                  />
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                </div>

                <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                  <Camera size={18} className="text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-foreground">Photos & Virtual Tour</p>
                    <p className="text-xs text-muted-foreground">Photo upload and virtual tour creation are set up after submission by your listing agent.</p>
                  </div>
                </div>
              </div>
            )}

            {/* ─── Step 3 ─── */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-foreground mb-1">Property Details & Pricing</h2>
                  <p className="text-muted-foreground text-sm">Specific details help buyers find and compare your property.</p>
                </div>

                {/* Beds / Baths */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                      <Bed size={13} /> Bedrooms *
                    </label>
                    <Stepper value={form.beds} min={0} max={20} onChange={(v) => set("beds", v)} />
                    {errors.beds && <p className="text-red-500 text-xs mt-2">{errors.beds}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 block flex items-center gap-1.5">
                      <Bath size={13} /> Bathrooms *
                    </label>
                    <Stepper value={form.baths} min={0} max={20} onChange={(v) => set("baths", v)} />
                    {errors.baths && <p className="text-red-500 text-xs mt-2">{errors.baths}</p>}
                  </div>
                </div>

                {/* Sqft + Price */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                      <Square size={13} /> Size (sq ft) *
                    </label>
                    <input
                      type="number" min="100"
                      placeholder="e.g. 3500"
                      value={form.sqft}
                      onChange={(e) => set("sqft", e.target.value)}
                      className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                    />
                    {errors.sqft && <p className="text-red-500 text-xs mt-1">{errors.sqft}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                      <DollarSign size={13} /> {form.transactionType === "rent" ? "Monthly Rent" : "Asking Price"} *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">$</span>
                      <input
                        type="text"
                        placeholder={form.transactionType === "rent" ? "e.g. 5000" : "e.g. 2500000"}
                        value={form.price}
                        onChange={(e) => set("price", e.target.value.replace(/[^0-9]/g, ""))}
                        className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-7 pr-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                      />
                    </div>
                    {form.price && <p className="text-xs text-primary font-semibold mt-1">{formatPrice(form.price, form.transactionType)}</p>}
                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 block">
                    Amenities <span className="font-normal normal-case text-muted-foreground">({form.amenities.length} selected)</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {AMENITIES_LIST.map((a) => {
                      const on = form.amenities.includes(a);
                      return (
                        <button
                          key={a}
                          type="button"
                          onClick={() => toggleAmenity(a)}
                          className={`flex items-center gap-2 text-xs font-semibold px-3 py-2.5 rounded-xl border-2 transition-all text-left ${on ? "border-primary bg-primary/8 text-primary" : "border-border bg-card text-foreground hover:border-primary/40"}`}
                        >
                          {on ? <CheckCircle size={12} className="text-primary flex-shrink-0" /> : <div className="w-3 h-3 rounded-full border-2 border-muted-foreground flex-shrink-0" />}
                          {a}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ─── Step 4 — Review ─── */}
            {step === 4 && (
              <div>
                <h2 className="text-xl font-extrabold text-foreground mb-1">Review Your Listing</h2>
                <p className="text-muted-foreground text-sm mb-6">Everything look right? You can go back to make changes.</p>

                <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-primary to-primary/80 p-5 text-white">
                    <div className="flex items-center gap-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${form.transactionType === "sale" ? "bg-blue-200 text-blue-900" : "bg-amber-200 text-amber-900"}`}>
                        {form.transactionType === "sale" ? "For Sale" : "For Rent"}
                      </div>
                      <div className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 capitalize">{form.propertyType}</div>
                    </div>
                    <h3 className="text-xl font-extrabold mt-3 leading-tight">{form.title || "—"}</h3>
                    <p className="text-white/80 text-sm mt-1 flex items-center gap-1"><MapPin size={12} />{form.city}{form.address ? `, ${form.address}` : ""}</p>
                  </div>

                  <div className="p-5 space-y-4">
                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { icon: DollarSign, label: "Price", value: formatPrice(form.price, form.transactionType) },
                        { icon: Bed, label: "Beds", value: form.beds || "—" },
                        { icon: Bath, label: "Baths", value: form.baths || "—" },
                        { icon: Square, label: "Sq Ft", value: form.sqft ? Number(form.sqft).toLocaleString() : "—" },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="text-center bg-muted/50 rounded-xl py-3">
                          <Icon size={14} className="text-muted-foreground mx-auto mb-1" />
                          <p className="text-sm font-extrabold text-foreground">{value}</p>
                          <p className="text-[11px] text-muted-foreground">{label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Description preview */}
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5"><FileText size={11} />Description</p>
                      <p className="text-sm text-foreground leading-relaxed line-clamp-3">{form.description || "—"}</p>
                    </div>

                    {/* Amenities */}
                    {form.amenities.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Amenities ({form.amenities.length})</p>
                        <div className="flex flex-wrap gap-1.5">
                          {form.amenities.map((a) => (
                            <span key={a} className="text-xs font-semibold bg-primary/8 text-primary px-2.5 py-1 rounded-full">{a}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Auth gate notice */}
                {!user && (
                  <div className="flex items-center gap-3 p-4 bg-amber-50 border-2 border-amber-200 rounded-2xl mb-4">
                    <Lock size={16} className="text-amber-600 flex-shrink-0" />
                    <p className="text-sm text-amber-800 font-semibold">You need to be signed in to publish this listing.</p>
                  </div>
                )}
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={back}
            disabled={step === 1}
            className="rounded-xl px-6 h-11 flex items-center gap-2 font-bold disabled:opacity-0"
          >
            <ChevronLeft size={16} /> Back
          </Button>
          {step < 4 ? (
            <Button onClick={next} className="rounded-xl px-8 h-11 bg-primary text-white font-bold hover:bg-primary/90 flex items-center gap-2">
              Continue <ChevronRight size={16} />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="rounded-xl px-8 h-11 bg-primary text-white font-bold hover:bg-primary/90 flex items-center gap-2">
              <Sparkles size={14} /> Submit Listing
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} defaultTab="signin" />}
      </AnimatePresence>
    </div>
  );
}
