import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingDown, X, ArrowRight, Bell } from "lucide-react";
import { Link } from "wouter";
import { usePriceAlerts, AlertNotification } from "@/context/PriceAlertContext";

function formatPrice(price: number, type: "sale" | "rent") {
  if (type === "rent") return `$${price.toLocaleString()}/mo`;
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(2)}M`;
  return `$${price.toLocaleString()}`;
}

function NotificationCard({ notif, onDismiss }: { notif: AlertNotification; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 9000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const dropPct = notif.originalPrice > 0
    ? ((notif.drop / notif.originalPrice) * 100).toFixed(1)
    : "0";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.92 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.92, transition: { duration: 0.25 } }}
      transition={{ type: "spring", damping: 22, stiffness: 260 }}
      className="w-80 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
      role="alert"
      aria-live="polite"
    >
      {/* Progress bar */}
      <motion.div
        className="h-1 bg-primary origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 9, ease: "linear" }}
      />

      <div className="p-4 flex gap-3">
        {/* Property image */}
        <div className="relative flex-shrink-0">
          <img
            src={notif.propertyImage}
            alt={notif.propertyTitle}
            className="w-14 h-14 rounded-xl object-cover"
          />
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-green-500 border-2 border-card flex items-center justify-center">
            <TrendingDown size={10} className="text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs font-bold text-green-600 flex items-center gap-1 uppercase tracking-wide">
              <Bell size={11} />
              Price Alert Triggered
            </p>
            <button
              onClick={onDismiss}
              className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-muted transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <X size={12} className="text-muted-foreground" />
            </button>
          </div>

          <p className="text-sm font-bold text-foreground line-clamp-1 mb-1.5">{notif.propertyTitle}</p>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(notif.originalPrice, notif.listingType)}
            </span>
            <span className="text-sm font-extrabold text-green-600">
              {formatPrice(notif.simulatedPrice, notif.listingType)}
            </span>
            <span className="text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">
              -{dropPct}%
            </span>
          </div>

          <p className="text-xs text-muted-foreground mt-1">
            Below your <strong className="text-foreground">{formatPrice(notif.targetPrice, notif.listingType)}</strong> target
          </p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <Link href={`/property/${notif.propertyId}`}>
          <button
            onClick={onDismiss}
            className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 rounded-xl py-2 transition-colors"
          >
            View Property
            <ArrowRight size={12} />
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

export function NotificationBanner() {
  const { notifications, dismissNotification } = usePriceAlerts();

  return (
    <div
      className="fixed top-20 right-4 z-[60] flex flex-col gap-3 pointer-events-none"
      aria-label="Price alert notifications"
    >
      <AnimatePresence mode="popLayout">
        {notifications.map((notif) => (
          <div key={notif.id} className="pointer-events-auto">
            <NotificationCard
              notif={notif}
              onDismiss={() => dismissNotification(notif.id)}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
