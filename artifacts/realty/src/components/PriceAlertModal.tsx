import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, TrendingDown, DollarSign, Check, Trash2, AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePriceAlerts } from "@/context/PriceAlertContext";
import { useAuth } from "@/context/AuthContext";

interface PriceAlertModalProps {
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  currentPrice: number;
  listingType: "sale" | "rent";
  onClose: () => void;
}

function formatPrice(price: number, type: "sale" | "rent") {
  if (type === "rent") return `$${price.toLocaleString()}/mo`;
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(2)}M`;
  return `$${price.toLocaleString()}`;
}

export function PriceAlertModal({
  propertyId,
  propertyTitle,
  propertyImage,
  currentPrice,
  listingType,
  onClose,
}: PriceAlertModalProps) {
  const { user } = useAuth();
  const { setAlert, removeAlert, getAlertForProperty } = usePriceAlerts();
  const existing = getAlertForProperty(propertyId);

  const defaultTarget = Math.round(currentPrice * (listingType === "rent" ? 0.9 : 0.92));
  const [rawInput, setRawInput] = useState(
    existing ? String(existing.targetPrice) : String(defaultTarget)
  );
  const [saved, setSaved] = useState(false);
  const [removed, setRemoved] = useState(false);

  const targetPrice = parseInt(rawInput.replace(/[^0-9]/g, ""), 10) || 0;
  const isBelow = targetPrice < currentPrice;
  const diff = currentPrice - targetPrice;
  const diffPct = currentPrice > 0 ? ((diff / currentPrice) * 100).toFixed(1) : "0";
  const isValid = targetPrice > 0 && targetPrice < currentPrice * 2;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  function handleSave() {
    if (!isValid || !user) return;
    setAlert({ propertyId, propertyTitle, propertyImage, currentPrice, targetPrice, listingType });
    setSaved(true);
    setTimeout(onClose, 1400);
  }

  function handleRemove() {
    removeAlert(propertyId);
    setRemoved(true);
    setTimeout(onClose, 1200);
  }

  function handleInput(val: string) {
    const digits = val.replace(/[^0-9]/g, "");
    setRawInput(digits);
  }

  const presets = listingType === "rent"
    ? [0.95, 0.9, 0.85, 0.8]
    : [0.97, 0.95, 0.92, 0.88];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative bg-card w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 16 }}
        transition={{ type: "spring", damping: 24, stiffness: 260 }}
        role="dialog"
        aria-modal="true"
        aria-label="Set price alert"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center">
              <Bell size={20} className="text-amber-500" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-foreground">Price Alert</h2>
              <p className="text-xs text-muted-foreground">Get notified when the price drops</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-muted hover:bg-secondary flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X size={16} className="text-foreground" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Not signed in */}
          {!user && (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center">
                <Lock size={22} className="text-muted-foreground" />
              </div>
              <p className="font-semibold text-foreground">Sign in to set price alerts</p>
              <p className="text-sm text-muted-foreground">Create a free account to track prices and get notified of drops.</p>
            </div>
          )}

          {user && !saved && !removed && (
            <>
              {/* Property preview */}
              <div className="flex items-center gap-3 bg-muted rounded-2xl p-3">
                <img
                  src={propertyImage}
                  alt={propertyTitle}
                  className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-bold text-foreground text-sm line-clamp-1">{propertyTitle}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Listed at <span className="font-semibold text-foreground">{formatPrice(currentPrice, listingType)}</span>
                  </p>
                </div>
              </div>

              {/* Existing alert notice */}
              {existing && (
                <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs text-amber-700">
                  <AlertCircle size={13} />
                  Alert already set at <strong>{formatPrice(existing.targetPrice, listingType)}</strong> — update it below
                </div>
              )}

              {/* Target price input */}
              <div>
                <label htmlFor="target-price" className="block text-sm font-semibold text-foreground mb-2">
                  Alert me when price drops to or below
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg pointer-events-none">$</div>
                  <input
                    id="target-price"
                    type="text"
                    inputMode="numeric"
                    value={rawInput ? parseInt(rawInput).toLocaleString() : ""}
                    onChange={(e) => handleInput(e.target.value)}
                    className="w-full pl-8 pr-4 py-3.5 text-lg font-extrabold text-foreground bg-background border-2 border-border rounded-2xl focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter target price"
                    aria-describedby="price-hint"
                  />
                </div>

                {/* Savings indicator */}
                <AnimatePresence>
                  {targetPrice > 0 && (
                    <motion.div
                      id="price-hint"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`mt-2 text-xs font-medium px-3 py-2 rounded-xl flex items-center gap-2 ${
                        isBelow
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : "bg-red-50 text-red-600 border border-red-200"
                      }`}
                    >
                      {isBelow ? (
                        <>
                          <TrendingDown size={13} />
                          You save <strong>{formatPrice(diff, listingType)}</strong> ({diffPct}% off listed price)
                        </>
                      ) : (
                        <>
                          <AlertCircle size={13} />
                          Target must be below the listed price ({formatPrice(currentPrice, listingType)})
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick presets */}
              <div>
                <p className="text-xs text-muted-foreground font-medium mb-2">Quick presets</p>
                <div className="flex gap-2 flex-wrap">
                  {presets.map((pct) => {
                    const price = Math.round(currentPrice * pct);
                    const label = `${Math.round((1 - pct) * 100)}% off`;
                    return (
                      <button
                        key={pct}
                        onClick={() => setRawInput(String(price))}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full border-2 transition-all ${
                          targetPrice === price
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <Button
                  onClick={handleSave}
                  disabled={!isValid || !isBelow}
                  className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-11 flex items-center gap-2 justify-center disabled:opacity-40"
                >
                  <Bell size={16} />
                  {existing ? "Update Alert" : "Set Alert"}
                </Button>
                {existing && (
                  <Button
                    onClick={handleRemove}
                    variant="outline"
                    className="rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 font-bold h-11 px-4"
                    aria-label="Remove alert"
                  >
                    <Trash2 size={16} />
                  </Button>
                )}
              </div>
            </>
          )}

          {/* Success states */}
          {saved && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                <Check size={28} className="text-green-600" />
              </div>
              <p className="font-extrabold text-foreground text-lg">Alert set!</p>
              <p className="text-sm text-muted-foreground">
                We'll notify you when this property drops to <strong>{formatPrice(targetPrice, listingType)}</strong> or below.
              </p>
            </motion.div>
          )}

          {removed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                <Trash2 size={24} className="text-muted-foreground" />
              </div>
              <p className="font-bold text-foreground">Alert removed</p>
              <p className="text-sm text-muted-foreground">You won't receive further alerts for this property.</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
