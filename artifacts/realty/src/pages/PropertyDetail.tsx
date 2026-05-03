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
  const alert = getAlertForProperty(property.id);

  return (
    <div className="pt-20 min-h-screen bg-background">
      <div className="relative h-[55vh] overflow-hidden">
        <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
        <div className="absolute top-6 left-6">
          <Link href="/properties">
            <Button variant="secondary" className="rounded-full shadow-lg"><ArrowLeft size={16} className="mr-2" />Back</Button>
          </Link>
        </div>
        <div className="absolute top-6 right-6 flex gap-3">
          <button onClick={() => navigator.share?.({ title: property.title, url: window.location.href })} className="h-11 w-11 rounded-full bg-background/90 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-background transition-colors" aria-label="Share property"><Share2 size={16} /></button>
          <button onClick={() => toggleSavedProperty(property.id)} className="h-11 w-11 rounded-full bg-background/90 backdrop-blur border border-border flex items-center justify-center text-foreground hover:bg-background transition-colors" aria-label={isPropertySaved(property.id) ? "Remove from saved" : "Save property"}><Heart size={16} className={isPropertySaved(property.id) ? "fill-red-500 text-red-500" : ""} /></button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="container mx-auto max-w-6xl text-white">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${property.status === "sale" ? "bg-blue-500 text-white" : "bg-amber-500 text-white"}`}>{property.status === "sale" ? "For Sale" : "For Rent"}</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur">{property.propertyType}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-3">{property.title}</h1>
            <p className="text-white/85 text-lg md:text-xl mb-4 flex items-center gap-2"><MapPin size={18} />{property.location}</p>
            <div className="flex flex-wrap items-center gap-6 text-sm text-white/90">
              <span className="flex items-center gap-2"><Bed size={16} />{property.beds} Beds</span>
              <span className="flex items-center gap-2"><Bath size={16} />{property.baths} Baths</span>
              <span className="flex items-center gap-2"><Square size={16} />{property.sqft.toLocaleString()} Sq Ft</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6"><VirtualTourButton onClick={() => setTourOpen(true)} /></div>
      </div>

      <div className="container mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-wider text-muted-foreground mb-1">Listing Price</p>
                <div className="flex items-end gap-3"><h2 className="text-4xl font-extrabold text-foreground">${property.price.toLocaleString()}</h2>{property.priceChange && <span className="text-sm font-semibold text-green-600">{property.priceChange}</span>}</div>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => setActiveModal("contact")} className="rounded-full bg-primary text-white">Contact Owner</Button>
                <Button onClick={() => setActiveModal("schedule")} variant="outline" className="rounded-full">Book Viewing</Button>
              </div>
            </div>
            {alert && <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900 text-sm flex items-center gap-2"><Bell size={14} />Price alert active: {alert.dropPercent}% drop from your saved threshold.</div>}
            <p className="text-muted-foreground leading-7 text-base">{property.description}</p>
          </section>

          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Beds", value: property.beds, icon: Bed },
              { label: "Baths", value: property.baths, icon: Bath },
              { label: "Square Feet", value: property.sqft.toLocaleString(), icon: Square },
              { label: "Views", value: property.views?.toLocaleString() ?? "24k", icon: Star },
            ].map((item) => (
              <div key={item.label} className="bg-card rounded-2xl border border-border p-5 shadow-sm">
                <item.icon size={18} className="text-primary mb-3" />
                <div className="text-2xl font-extrabold text-foreground">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </section>

          <section className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-foreground mb-6">Neighborhood Insights</h3>
            <NeighborhoodInsights city={property.city} />
          </section>

          <section className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-foreground mb-6">Home Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AMENITIES.map((amenity) => <div key={amenity.label} className="flex items-center gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3"><span className="text-lg">{amenity.icon}</span><span className="text-sm font-medium text-foreground">{amenity.label}</span></div>)}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="bg-card rounded-3xl border border-border p-6 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold text-foreground mb-4">Mortgage Calculator</h3>
            <MortgageCalculator price={property.price} />
          </section>

          <section className="bg-card rounded-3xl border border-border p-6 shadow-sm">
            <h3 className="text-xl font-bold text-foreground mb-4">Direct Owner Contact</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3"><Phone size={16} className="text-primary" /><span>+1 (800) PROPVAULT</span></div>
              <div className="flex items-center gap-3"><Mail size={16} className="text-primary" /><span>owner@propvault.com</span></div>
              <p className="text-xs">Full address is shared when you book a viewing</p>
            </div>
          </section>
        </aside>
      </div>

      <section className="container mx-auto max-w-6xl px-6 pb-16">
        <h3 className="text-2xl font-bold text-foreground mb-6">Similar Properties</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{similar.map((item) => <PropertyCard key={item.id} property={item} />)}</div>
      </section>

      <AnimatePresence>
        {activeModal && <ContactModal type={activeModal} propertyTitle={property.title} onClose={() => setActiveModal(null)} />}
        {alertOpen && <PriceAlertModal property={property} onClose={() => setAlertOpen(false)} />}
        {tourOpen && <VirtualTourModal property={property} onClose={() => setTourOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
