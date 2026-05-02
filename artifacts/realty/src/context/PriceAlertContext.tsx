import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";

export interface PriceAlert {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  currentPrice: number;
  targetPrice: number;
  listingType: "sale" | "rent";
  createdAt: number;
}

export interface AlertNotification {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  originalPrice: number;
  simulatedPrice: number;
  targetPrice: number;
  listingType: "sale" | "rent";
  drop: number;
}

interface PriceAlertContextValue {
  alerts: PriceAlert[];
  notifications: AlertNotification[];
  setAlert: (params: {
    propertyId: string;
    propertyTitle: string;
    propertyImage: string;
    currentPrice: number;
    targetPrice: number;
    listingType: "sale" | "rent";
  }) => void;
  removeAlert: (propertyId: string) => void;
  dismissNotification: (id: string) => void;
  getAlertForProperty: (propertyId: string) => PriceAlert | undefined;
}

const PriceAlertContext = createContext<PriceAlertContextValue | null>(null);

function storageKey(userId: string) {
  return `propvault_alerts_${userId}`;
}

export function PriceAlertProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [notifications, setNotifications] = useState<AlertNotification[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  /* Load alerts from localStorage when user changes */
  useEffect(() => {
    if (!user) { setAlerts([]); return; }
    try {
      const stored = localStorage.getItem(storageKey(user.id));
      setAlerts(stored ? JSON.parse(stored) : []);
    } catch {
      setAlerts([]);
    }
  }, [user?.id]);

  function persist(next: PriceAlert[]) {
    if (!user) return;
    localStorage.setItem(storageKey(user.id), JSON.stringify(next));
    setAlerts(next);
  }

  /* Schedule simulated price-drop notification for a pending alert */
  const scheduleSimulation = useCallback((alert: PriceAlert) => {
    const existing = timersRef.current.get(alert.id);
    if (existing) clearTimeout(existing);

    const delay = 8000 + Math.random() * 7000; // 8–15 seconds
    const timer = setTimeout(() => {
      const dropPct = 0.03 + Math.random() * 0.05; // 3–8% simulated drop
      const simulatedPrice = Math.round(alert.currentPrice * (1 - dropPct));

      if (simulatedPrice <= alert.targetPrice) {
        fireNotification(alert, simulatedPrice);
      }
      timersRef.current.delete(alert.id);
    }, delay);

    timersRef.current.set(alert.id, timer);
  }, []);

  function fireNotification(alert: PriceAlert, simulatedPrice: number) {
    const drop = alert.currentPrice - simulatedPrice;
    const notif: AlertNotification = {
      id: `notif_${Date.now()}_${alert.propertyId}`,
      propertyId: alert.propertyId,
      propertyTitle: alert.propertyTitle,
      propertyImage: alert.propertyImage,
      originalPrice: alert.currentPrice,
      simulatedPrice,
      targetPrice: alert.targetPrice,
      listingType: alert.listingType,
      drop,
    };
    setNotifications((prev) => [notif, ...prev].slice(0, 5));
  }

  /* When alerts load, schedule simulations for pending ones */
  useEffect(() => {
    alerts.forEach((alert) => {
      if (alert.targetPrice < alert.currentPrice) {
        scheduleSimulation(alert);
      } else {
        // Target already at or below current price — fire immediately (1s delay for UX)
        const timer = setTimeout(() => fireNotification(alert, alert.currentPrice), 1200);
        timersRef.current.set(alert.id, timer);
      }
    });

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current.clear();
    };
  }, [alerts.map((a) => a.id).join(",")]);

  function setAlert(params: {
    propertyId: string;
    propertyTitle: string;
    propertyImage: string;
    currentPrice: number;
    targetPrice: number;
    listingType: "sale" | "rent";
  }) {
    if (!user) return;
    const existing = timersRef.current.get(params.propertyId);
    if (existing) clearTimeout(existing);

    const newAlert: PriceAlert = {
      id: `alert_${Date.now()}`,
      ...params,
      createdAt: Date.now(),
    };

    const next = [
      ...alerts.filter((a) => a.propertyId !== params.propertyId),
      newAlert,
    ];
    persist(next);
  }

  function removeAlert(propertyId: string) {
    const alert = alerts.find((a) => a.propertyId === propertyId);
    if (alert) {
      const t = timersRef.current.get(alert.id);
      if (t) { clearTimeout(t); timersRef.current.delete(alert.id); }
    }
    persist(alerts.filter((a) => a.propertyId !== propertyId));
  }

  function dismissNotification(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  function getAlertForProperty(propertyId: string) {
    return alerts.find((a) => a.propertyId === propertyId);
  }

  return (
    <PriceAlertContext.Provider
      value={{ alerts, notifications, setAlert, removeAlert, dismissNotification, getAlertForProperty }}
    >
      {children}
    </PriceAlertContext.Provider>
  );
}

export function usePriceAlerts() {
  const ctx = useContext(PriceAlertContext);
  if (!ctx) throw new Error("usePriceAlerts must be used inside PriceAlertProvider");
  return ctx;
}
