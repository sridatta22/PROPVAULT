import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Bell, Heart, Activity, Settings, LogOut, ChevronRight,
  Edit2, Check, X, Eye, EyeOff, Trash2, TrendingDown, Tag, Key,
  MapPin, Bed, Bath, Square, ArrowRight, ShieldCheck, Clock,
  Star, Home, MessageSquare, Calendar, AlertCircle, Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, getInitials } from "@/context/AuthContext";
import { usePriceAlerts } from "@/context/PriceAlertContext";
import { properties as allProperties } from "@/data/properties";

type Tab = "overview" | "alerts" | "saved" | "activity" | "settings";

function formatPrice(price: number, type: "sale" | "rent") {
  if (type === "rent") return `$${price.toLocaleString()}/mo`;
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M`;
  return `$${price.toLocaleString()}`;
}

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (m < 2) return "just now";
  if (m < 60) return `${m}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${d}d ago`;
}

/* ---------- sub-sections ---------- */

function StatCard({ icon, label, value, sub, color }: {
  icon: React.ReactNode; label: string; value: string | number; sub?: string; color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4"
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-foreground leading-none">{value}</p>
        <p className="text-sm font-semibold text-foreground mt-0.5">{label}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  );
}

function AlertRow({ alert, onRemove }: { alert: ReturnType<typeof usePriceAlerts>["alerts"][0]; onRemove: () => void }) {
  const drop = alert.currentPrice - alert.targetPrice;
  const dropPct = ((drop / alert.currentPrice) * 100).toFixed(1);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12, transition: { duration: 0.2 } }}
      className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl"
    >
      <Link href={`/property/${alert.propertyId}`}>
        <img src={alert.propertyImage} alt={alert.propertyTitle} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 hover:opacity-90 transition-opacity" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/property/${alert.propertyId}`}>
          <p className="font-bold text-foreground text-sm line-clamp-1 hover:text-primary transition-colors">{alert.propertyTitle}</p>
        </Link>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          <span className="text-sm text-muted-foreground">
            Listed: <span className="font-semibold text-foreground">{formatPrice(alert.currentPrice, alert.listingType)}</span>
          </span>
          <span className="text-xs text-muted-foreground">→</span>
          <span className="text-sm text-primary font-bold">
            Target: {formatPrice(alert.targetPrice, alert.listingType)}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
            <TrendingDown size={10} />
            Save {dropPct}% (${drop.toLocaleString()})
          </span>
          <span className="text-[11px] text-muted-foreground flex items-center gap-1">
            <Clock size={10} />
            {timeAgo(alert.createdAt)}
          </span>
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <Link href={`/property/${alert.propertyId}`}>
          <button className="w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors" aria-label="View property">
            <ArrowRight size={14} className="text-primary" />
          </button>
        </Link>
        <button
          onClick={onRemove}
          className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors"
          aria-label="Remove alert"
        >
          <Trash2 size={14} className="text-red-500" />
        </button>
      </div>
    </motion.div>
  );
}

function SavedPropertyRow({ prop }: { prop: ReturnType<typeof allProperties>[0] }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl group hover:border-primary/30 transition-colors"
    >
      <Link href={`/property/${prop.id}`}>
        <img src={prop.image} alt={prop.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 group-hover:opacity-90 transition-opacity" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/property/${prop.id}`}>
          <p className="font-bold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">{prop.title}</p>
        </Link>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
          <MapPin size={10} /> {prop.city}
        </p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-sm font-extrabold text-primary">{formatPrice(prop.price, prop.type)}</span>
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${prop.type === "sale" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>
            {prop.type === "sale" ? <Tag size={9} /> : <Key size={9} />}
            {prop.type === "sale" ? "For Sale" : "For Rent"}
          </span>
        </div>
      </div>
      <Link href={`/property/${prop.id}`}>
        <button className="w-8 h-8 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors flex-shrink-0">
          <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
        </button>
      </Link>
    </motion.div>
  );
}

type ActivityItem = {
  id: string;
  type: "view" | "save" | "alert" | "inquiry" | "signup" | "alert_triggered";
  label: string;
  sub: string;
  icon: React.ReactNode;
  color: string;
  ts: number;
};

function buildActivity(
  user: NonNullable<ReturnType<typeof useAuth>["user"]>,
  alerts: ReturnType<typeof usePriceAlerts>["alerts"],
  savedIds: string[]
): ActivityItem[] {
  const items: ActivityItem[] = [];

  // Account created
  const accountKey = `propvault_account_${user.email}`;
  const account = JSON.parse(localStorage.getItem(accountKey) || "{}");
  const createdAt = account.id ? parseInt(account.id.replace("user_", "")) : Date.now() - 86400000 * 7;
  items.push({
    id: "signup",
    type: "signup",
    label: "Account created",
    sub: "Welcome to PropVault!",
    icon: <Star size={14} />,
    color: "bg-primary/10 text-primary",
    ts: createdAt,
  });

  // Alerts
  alerts.forEach((a) => {
    items.push({
      id: `alert_${a.id}`,
      type: "alert",
      label: `Price alert set`,
      sub: a.propertyTitle,
      icon: <Bell size={14} />,
      color: "bg-amber-100 text-amber-600",
      ts: a.createdAt,
    });
  });

  // Saved properties — simulate timestamps relative to now
  savedIds.forEach((id, i) => {
    const prop = allProperties.find((p) => p.id === id);
    if (!prop) return;
    items.push({
      id: `save_${id}`,
      type: "save",
      label: "Property saved",
      sub: prop.title,
      icon: <Heart size={14} />,
      color: "bg-red-100 text-red-500",
      ts: Date.now() - (i + 1) * 3600000 * (1 + Math.random() * 4),
    });
  });

  // Simulated views
  const viewProps = allProperties.filter((p) => !savedIds.includes(p.id)).slice(0, 4);
  viewProps.forEach((p, i) => {
    items.push({
      id: `view_${p.id}`,
      type: "view",
      label: "Property viewed",
      sub: p.title,
      icon: <Eye size={14} />,
      color: "bg-muted text-muted-foreground",
      ts: Date.now() - (i + 2) * 3600000 * (2 + Math.random() * 6),
    });
  });

  return items.sort((a, b) => b.ts - a.ts).slice(0, 20);
}

/* ---------- Settings form ---------- */
function SettingsTab() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [nameLoading, setNameLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [nameMsg, setNameMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleName(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || name.trim() === user?.name) return;
    setNameLoading(true); setNameMsg(null);
    const res = await updateProfile({ name: name.trim() });
    setNameLoading(false);
    setNameMsg({ ok: res.success, text: res.success ? "Display name updated!" : res.error || "Failed to update." });
  }

  async function handlePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPw || !newPw) return setPwMsg({ ok: false, text: "Please fill in all password fields." });
    if (newPw.length < 6) return setPwMsg({ ok: false, text: "New password must be at least 6 characters." });
    if (newPw !== confirmPw) return setPwMsg({ ok: false, text: "Passwords don't match." });
    setPwLoading(true); setPwMsg(null);
    const res = await updateProfile({ currentPassword: currentPw, password: newPw });
    setPwLoading(false);
    if (res.success) { setCurrentPw(""); setNewPw(""); setConfirmPw(""); }
    setPwMsg({ ok: res.success, text: res.success ? "Password changed successfully!" : res.error || "Failed to update." });
  }

  return (
    <div className="space-y-6 max-w-xl">
      {/* Display name */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="font-bold text-foreground mb-1 flex items-center gap-2">
          <User size={16} className="text-primary" /> Display Name
        </h3>
        <p className="text-sm text-muted-foreground mb-4">This is how your name appears across PropVault.</p>
        <form onSubmit={handleName} className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-foreground font-semibold focus:outline-none focus:border-primary transition-colors"
            placeholder="Your full name"
          />
          <AnimatePresence>
            {nameMsg && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className={`text-sm font-medium flex items-center gap-2 ${nameMsg.ok ? "text-green-600" : "text-red-500"}`}>
                {nameMsg.ok ? <Check size={14} /> : <AlertCircle size={14} />}
                {nameMsg.text}
              </motion.p>
            )}
          </AnimatePresence>
          <Button type="submit" disabled={nameLoading || !name.trim() || name.trim() === user?.name}
            className="rounded-xl bg-primary text-white font-bold h-11 px-6 disabled:opacity-40">
            {nameLoading ? "Saving…" : "Save Name"}
          </Button>
        </form>
      </div>

      {/* Email — read only */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="font-bold text-foreground mb-1 flex items-center gap-2">
          <ShieldCheck size={16} className="text-primary" /> Email Address
        </h3>
        <p className="text-sm text-muted-foreground mb-4">Your email is your login identifier and cannot be changed.</p>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted border border-border">
          <Lock size={14} className="text-muted-foreground" />
          <span className="text-foreground font-semibold text-sm">{user?.email}</span>
          <span className="ml-auto text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">Verified</span>
        </div>
      </div>

      {/* Change password */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="font-bold text-foreground mb-1 flex items-center gap-2">
          <Lock size={16} className="text-primary" /> Change Password
        </h3>
        <p className="text-sm text-muted-foreground mb-4">Must be at least 6 characters.</p>
        <form onSubmit={handlePassword} className="space-y-3">
          {/* Current password */}
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
              placeholder="Current password"
            />
            <button type="button" onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
              {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* New password */}
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
              placeholder="New password"
            />
            <button type="button" onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
              {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* Confirm */}
          <div className="relative">
            <input
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border-2 bg-background text-foreground focus:outline-none transition-colors ${
                confirmPw && confirmPw !== newPw ? "border-red-300 focus:border-red-400" : "border-border focus:border-primary"
              }`}
              placeholder="Confirm new password"
            />
          </div>
          <AnimatePresence>
            {pwMsg && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                className={`text-sm font-medium flex items-center gap-2 ${pwMsg.ok ? "text-green-600" : "text-red-500"}`}>
                {pwMsg.ok ? <Check size={14} /> : <AlertCircle size={14} />}
                {pwMsg.text}
              </motion.p>
            )}
          </AnimatePresence>
          <Button type="submit" disabled={pwLoading || !currentPw || !newPw || !confirmPw}
            className="rounded-xl bg-primary text-white font-bold h-11 px-6 disabled:opacity-40">
            {pwLoading ? "Saving…" : "Update Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Main Dashboard ---------- */
export default function UserProfile() {
  const [, navigate] = useLocation();
  const { user, signOut } = useAuth();
  const { alerts, removeAlert } = usePriceAlerts();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const savedProperties = user
    ? allProperties.filter((p) => user.savedProperties.includes(p.id))
    : [];

  const activity = user ? buildActivity(user, alerts, user.savedProperties) : [];

  if (!user) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6">
          <User size={36} className="text-primary" />
        </div>
        <h2 className="text-2xl font-extrabold text-foreground mb-3">Sign in to view your dashboard</h2>
        <p className="text-muted-foreground max-w-sm mb-8">Manage your saved properties, price alerts, and account settings all in one place.</p>
        <Link href="/">
          <Button className="rounded-2xl bg-primary text-white font-bold h-12 px-8 flex items-center gap-2">
            <Home size={16} /> Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  const accountKey = `propvault_account_${user.email}`;
  const account = JSON.parse(localStorage.getItem(accountKey) || "{}");
  const joinedTs = account.id ? parseInt(account.id.replace("user_", "")) : Date.now();
  const joinedDate = new Date(joinedTs).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const tabs: { id: Tab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "overview", label: "Overview", icon: <Activity size={15} /> },
    { id: "alerts", label: "Alerts", icon: <Bell size={15} />, count: alerts.length },
    { id: "saved", label: "Saved", icon: <Heart size={15} />, count: savedProperties.length },
    { id: "activity", label: "Activity", icon: <Clock size={15} /> },
    { id: "settings", label: "Settings", icon: <Settings size={15} /> },
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Profile Header Banner */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-accent/5 border-b border-border">
        <div className="container mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center text-white text-2xl font-extrabold shadow-lg flex-shrink-0">
              {getInitials(user.name)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-extrabold text-foreground">{user.name}</h1>
              <p className="text-muted-foreground text-sm mt-0.5">{user.email}</p>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar size={11} /> Member since {joinedDate}
                </span>
                <span className="text-xs bg-primary/10 text-primary font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck size={11} /> Verified Account
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-shrink-0">
              <Button
                onClick={() => setActiveTab("settings")}
                variant="outline"
                className="rounded-xl border-2 border-border h-10 px-4 text-sm font-semibold flex items-center gap-1.5 hover:border-primary/40"
              >
                <Edit2 size={14} /> Edit Profile
              </Button>
              <Button
                onClick={() => { signOut(); navigate("/"); }}
                variant="outline"
                className="rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 h-10 px-4 text-sm font-semibold flex items-center gap-1.5"
              >
                <LogOut size={14} /> Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar tabs */}
          <aside className="lg:w-52 flex-shrink-0">
            <nav className="bg-card border border-border rounded-2xl overflow-hidden" aria-label="Dashboard sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold transition-colors border-b border-border last:border-0 ${
                    activeTab === tab.id
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:bg-muted hover:text-foreground"
                  }`}
                  aria-current={activeTab === tab.id ? "page" : undefined}
                >
                  <span className="flex items-center gap-2.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className={`text-xs font-extrabold px-1.5 py-0.5 rounded-full min-w-[18px] text-center ${activeTab === tab.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                        {tab.count}
                      </span>
                    )}
                    <ChevronRight size={14} className={`transition-transform ${activeTab === tab.id ? "text-primary" : "text-muted-foreground"}`} />
                  </span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">

              {/* OVERVIEW */}
              {activeTab === "overview" && (
                <motion.div key="overview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {/* Stats */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <StatCard icon={<Heart size={20} />} label="Saved" value={savedProperties.length} sub="properties" color="bg-red-100 text-red-500" />
                    <StatCard icon={<Bell size={20} />} label="Active Alerts" value={alerts.length} sub="price alerts" color="bg-amber-100 text-amber-500" />
                    <StatCard icon={<Eye size={20} />} label="Properties Viewed" value={allProperties.length} sub="this session" color="bg-blue-100 text-blue-600" />
                    <StatCard icon={<MessageSquare size={20} />} label="Inquiries" value={Math.max(0, savedProperties.length - 1)} sub="submitted" color="bg-green-100 text-green-600" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Recent alerts */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="font-bold text-foreground flex items-center gap-2"><Bell size={15} className="text-amber-500" /> Recent Alerts</h2>
                        <button onClick={() => setActiveTab("alerts")} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                          View all <ArrowRight size={12} />
                        </button>
                      </div>
                      {alerts.length === 0 ? (
                        <div className="bg-card border border-dashed border-border rounded-2xl p-6 text-center">
                          <Bell size={24} className="text-muted-foreground mx-auto mb-2 opacity-40" />
                          <p className="text-sm text-muted-foreground">No price alerts set yet</p>
                          <Link href="/properties"><p className="text-xs text-primary font-semibold mt-1 hover:underline">Browse listings to set alerts</p></Link>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {alerts.slice(0, 3).map((a) => (
                            <AlertRow key={a.id} alert={a} onRemove={() => removeAlert(a.propertyId)} />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Recent saves */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="font-bold text-foreground flex items-center gap-2"><Heart size={15} className="text-red-500" /> Saved Properties</h2>
                        <button onClick={() => setActiveTab("saved")} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                          View all <ArrowRight size={12} />
                        </button>
                      </div>
                      {savedProperties.length === 0 ? (
                        <div className="bg-card border border-dashed border-border rounded-2xl p-6 text-center">
                          <Heart size={24} className="text-muted-foreground mx-auto mb-2 opacity-40" />
                          <p className="text-sm text-muted-foreground">No saved properties yet</p>
                          <Link href="/properties"><p className="text-xs text-primary font-semibold mt-1 hover:underline">Browse listings to save</p></Link>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {savedProperties.slice(0, 3).map((p) => (
                            <SavedPropertyRow key={p.id} prop={p} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Recent activity preview */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="font-bold text-foreground flex items-center gap-2"><Activity size={15} className="text-primary" /> Recent Activity</h2>
                      <button onClick={() => setActiveTab("activity")} className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                        View all <ArrowRight size={12} />
                      </button>
                    </div>
                    <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden">
                      {activity.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                            {item.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground">{item.label}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{item.sub}</p>
                          </div>
                          <span className="text-xs text-muted-foreground flex-shrink-0">{timeAgo(item.ts)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ALERTS */}
              {activeTab === "alerts" && (
                <motion.div key="alerts" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                      <Bell size={18} className="text-amber-500" /> Price Alerts
                      <span className="text-sm font-normal text-muted-foreground ml-1">({alerts.length})</span>
                    </h2>
                    <Link href="/properties">
                      <Button className="rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold h-9 px-4 text-sm flex items-center gap-1.5 border-0">
                        <Bell size={14} /> Add Alert
                      </Button>
                    </Link>
                  </div>

                  {alerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-card border border-dashed border-border rounded-2xl">
                      <Bell size={36} className="text-muted-foreground opacity-30 mb-4" />
                      <p className="font-bold text-foreground mb-2">No price alerts yet</p>
                      <p className="text-sm text-muted-foreground mb-6 max-w-xs">Open any property listing and click "Set Price Alert" to start tracking.</p>
                      <Link href="/properties">
                        <Button className="rounded-xl bg-primary text-white font-bold h-10 px-6 text-sm">Browse Properties</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <AnimatePresence mode="popLayout">
                        {alerts.map((a) => (
                          <AlertRow key={a.id} alert={a} onRemove={() => removeAlert(a.propertyId)} />
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}

              {/* SAVED */}
              {activeTab === "saved" && (
                <motion.div key="saved" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                      <Heart size={18} className="text-red-500" /> Saved Properties
                      <span className="text-sm font-normal text-muted-foreground ml-1">({savedProperties.length})</span>
                    </h2>
                    <Link href="/saved">
                      <Button className="rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold h-9 px-4 text-sm flex items-center gap-1.5 border-0">
                        View Compare View <ArrowRight size={13} />
                      </Button>
                    </Link>
                  </div>

                  {savedProperties.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-card border border-dashed border-border rounded-2xl">
                      <Heart size={36} className="text-muted-foreground opacity-30 mb-4" />
                      <p className="font-bold text-foreground mb-2">No saved properties</p>
                      <p className="text-sm text-muted-foreground mb-6 max-w-xs">Tap the heart icon on any listing to save it here.</p>
                      <Link href="/properties">
                        <Button className="rounded-xl bg-primary text-white font-bold h-10 px-6 text-sm">Explore Listings</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {savedProperties.map((p) => (
                        <SavedPropertyRow key={p.id} prop={p} />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* ACTIVITY */}
              {activeTab === "activity" && (
                <motion.div key="activity" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2 mb-5">
                    <Activity size={18} className="text-primary" /> Activity History
                  </h2>
                  <div className="bg-card border border-border rounded-2xl overflow-hidden">
                    {activity.length === 0 ? (
                      <div className="py-16 text-center">
                        <Activity size={32} className="text-muted-foreground opacity-30 mx-auto mb-3" />
                        <p className="text-muted-foreground">No activity recorded yet</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-border">
                        {activity.map((item, i) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="flex items-center gap-4 px-5 py-4 hover:bg-muted/40 transition-colors"
                          >
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${item.color}`}>
                              {item.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-foreground">{item.label}</p>
                              <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{item.sub}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-xs text-muted-foreground">{timeAgo(item.ts)}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* SETTINGS */}
              {activeTab === "settings" && (
                <motion.div key="settings" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2 mb-5">
                    <Settings size={18} className="text-primary" /> Account Settings
                  </h2>
                  <SettingsTab />
                </motion.div>
              )}

            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
