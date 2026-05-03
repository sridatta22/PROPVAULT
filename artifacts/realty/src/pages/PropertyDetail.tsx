import { useEffect, useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Bath, Square, MapPin, ArrowLeft, X, Phone, Mail, Calendar, DollarSign, Heart, Share2, CheckCircle, Tag, Key, Star, ShieldCheck, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { PriceAlertModal } from "@/components/PriceAlertModal";
import { usePriceAlerts } from "@/context/PriceAlertContext";
import { useAuth } from "@/context/AuthContext";
import { NeighborhoodInsights } from "@/components/NeighborhoodInsights";
import { VirtualTourModal, VirtualTourButton } from "@/components/VirtualTour";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";

type ModalType = "contact" | "schedule" | "offer" | null;

const AMENITIES = [
  { icon: "🍳", label: "Gourmet Kitchen" },
  { icon: "🏠", label: "Smart Home System" },
  { icon: "🏊", label: "Private Pool" },
  { icon: "🎬", label: "Home Theater" },
  { icon: "🍷", label: "Wine Cellar" },
  { icon: "🏋️", label: "Gym & Fitness Room" },
  { icon: "🌿", label: "Outdoor Entertaining" },
  { icon: "🚗", label: "3-Car Garage" },
  { icon: "☀️", label: "Solar Panels" },
  { icon: "🔒", label: "Security System" },
];

function ContactModal({ type, propertyTitle, onClose }: { type: ModalType; propertyTitle: string; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const config: Record<Exclude<ModalType, null>, { title: string; cta: string; icon: React.ElementType }> = {
    contact: { title: "Contact the Owner", cta: "Send Message", icon: Mail },
    schedule: { title: "Book a Viewing", cta: "Confirm Booking", icon: Calendar },
    offer: { title: "Make an Offer", cta: "Submit My Offer", icon: DollarSign },
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!type) return null;

  const { title, cta, icon: Icon } = config[type];

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div className="relative bg-card border border-border rounded-3xl p-8 w-full max-w-lg z-10 shadow-2xl" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}>
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors" aria-label="Close dialog">
          <X size={18} />
        </button>
        {submitted ? (
          <div className="text-center py-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
              <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-600" />
              </div>
            </motion.div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Request Sent!</h3>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">We'll connect you with the owner of <strong className="text-foreground">{propertyTitle}</strong> within 24 hours.</p>
            <Button onClick={onClose} className="rounded-full bg-primary text-white px-10 h-11">Done</Button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><Icon size={20} className="text-primary" /></div>
              <div><h3 id="modal-title" className="text-xl font-bold text-foreground">{title}</h3><p className="text-muted-foreground text-xs line-clamp-1">{propertyTitle}</p></div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label htmlFor="modal-name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Full Name <span className="text-destructive">*</span></label><input id="modal-name" required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm" data-testid="modal-name" /></div>
                <div><label htmlFor="modal-phone" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Phone</label><input id="modal-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000" className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm" /></div>
              </div>
              <div><label htmlFor="modal-email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Email Address <span className="text-destructive">*</span></label><input id="modal-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm" data-testid="modal-email" /></div>
              {type === "offer" && <div><label htmlFor="modal-offer" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Your Offer Amount ($)</label><input id="modal-offer" type="number" placeholder="Enter your offer amount in USD" className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm" /><p className="text-xs text-muted-foreground mt-1">Your offer will be reviewed by the owner</p></div>}
              {type === "schedule" && <div><label htmlFor="modal-date" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Your Preferred Viewing Date</label><input id="modal-date" type="date" min={new Date().toISOString().split("T")[0]} className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none transition-colors text-sm" /></div>}
              <div><label htmlFor="modal-message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Message</label><textarea id="modal-message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Tell us about yourself and your interest in this property..." className="w-full bg-background border-2 border-border focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm resize-none" data-testid="modal-message" /></div>
              <Button type="submit" className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-12 text-base" data-testid="modal-submit">{cta}</Button>
              <p className="text-center text-xs text-muted-foreground"><ShieldCheck size={12} className="inline mr-1" />Your details are private and secure</p>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function PropertyDetail() {
  const params = useParams<{ id: string }>();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [alertOpen, setAlertOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const { user, toggleSavedProperty, isPropertySaved } = useAuth();
  const { getAlertForProperty } = usePriceAlerts();
  const { addViewed } = useRecentlyViewed();

  const property = properties.find((p) => p.id === params.id);

  useEffect(() => {
    if (property) addViewed(property.id);
  }, [property?.id, addViewed]);

  if (!property) {
    return (
      <div className="pt-32 text-center min-h-screen bg-background px-6">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6"><MapPin size={32} className="text-muted-foreground" /></div>
        <h2 className="text-3xl font-bold text-foreground mb-3">Property Not Found</h2>
        <p className="text-muted-foreground mb-6">This listing may have been removed or is no longer available.</p>
        <Link href="/properties"><Button className="rounded-full bg-primary text-white px-8">Browse All Listings</Button></Link>
      </div>
    );
  }

  const similar = properties.filter((p) => p.id !== property.id && p.propertyType === property.propertyType).slice(0, 3);

  return (
    <div className="pt-20 min-h-screen bg-background">
