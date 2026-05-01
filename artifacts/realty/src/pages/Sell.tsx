import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, DollarSign, Zap, CheckCircle, Building, Home, Trees, Hotel, Mountain, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: Building, title: "Describe", desc: "Tell us about your property — type, size, features, and what makes it special." },
  { icon: Camera, title: "Photos", desc: "Upload high-quality photos or let our professional photographers capture your property." },
  { icon: DollarSign, title: "Set Price", desc: "Set your asking price. We'll show you market comps to help you decide." },
  { icon: Zap, title: "Go Live", desc: "Your listing goes live and reaches thousands of qualified buyers within hours." },
];

const propertyTypes = [
  { icon: Home, label: "House" },
  { icon: Building, label: "Apartment" },
  { icon: Hotel, label: "Villa" },
  { icon: Building, label: "Penthouse" },
  { icon: Mountain, label: "Cabin" },
  { icon: Trees, label: "Townhouse" },
];

const benefits = [
  "Listed within 24 hours",
  "Reach thousands of qualified buyers",
  "Professional photography support",
  "Dedicated listing agent",
  "Virtual tour creation",
  "Market pricing analysis",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Sell() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedType, setSelectedType] = useState("House");
  const [listingType, setListingType] = useState<"sale" | "rent">("sale");
  const [form, setForm] = useState({
    address: "", city: "", price: "", beds: "", baths: "",
    sqft: "", description: "", name: "", email: "", phone: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center px-6">
        <motion.div
          className="text-center max-w-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} className="text-primary" />
          </div>
          <h2 className="text-4xl font-extrabold text-foreground mb-4">Listing Submitted</h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Your property has been submitted for review. Our team will contact you within 24 hours to finalize your listing.
          </p>
          <div className="bg-card border border-white/5 rounded-2xl p-6 mb-8 text-left space-y-3">
            {[
              "Review your listing details",
              "Professional photography coordination",
              "Set your listing live",
              "Begin receiving inquiries",
            ].map((s, i) => (
              <div key={s} className="flex items-center gap-3 text-muted-foreground">
                <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
                  {i + 1}
                </div>
                {s}
              </div>
            ))}
          </div>
          <Button
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-primary text-white font-bold px-10 h-12"
          >
            Submit Another Property
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-4">List With PropVault</p>
              <h1 className="text-5xl md:text-7xl font-extrabold text-foreground leading-[0.9] mb-6">
                Sell Faster.<br />
                <span className="text-primary">Earn More.</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Join thousands of property owners who chose PropVault to sell or rent their property at the best possible price.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {b}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Steps */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-4"
            >
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  className="flex items-start gap-5 bg-card border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <step.icon size={22} className="text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest">Step {i + 1}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Listing Form */}
      <section className="py-20 px-6 bg-card/20 border-y border-white/5">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Get Started</p>
            <h2 className="text-4xl font-extrabold text-foreground">Submit Your Property</h2>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-card border border-white/5 rounded-3xl p-8 md:p-12 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Listing type */}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-3 block">Listing Purpose</label>
              <div className="flex gap-2">
                {(["sale", "rent"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setListingType(t)}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                      listingType === t ? "bg-primary text-white" : "border border-white/10 text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`listing-type-${t}`}
                  >
                    {t === "sale" ? "For Sale" : "For Rent"}
                  </button>
                ))}
              </div>
            </div>

            {/* Property type */}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-3 block">Property Type</label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {propertyTypes.map((pt) => (
                  <button
                    key={pt.label}
                    type="button"
                    onClick={() => setSelectedType(pt.label)}
                    className={`flex flex-col items-center gap-2 py-4 rounded-xl text-xs font-semibold transition-all ${
                      selectedType === pt.label
                        ? "bg-primary/20 border border-primary/50 text-primary"
                        : "border border-white/5 text-muted-foreground hover:border-white/20 hover:text-foreground"
                    }`}
                    data-testid={`prop-type-${pt.label.toLowerCase()}`}
                  >
                    <pt.icon size={22} />
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Street Address</label>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="123 Ocean Drive"
                  className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">City</label>
                <input
                  required
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Malibu, CA"
                  className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                />
              </div>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { key: "price", label: listingType === "sale" ? "Asking Price ($)" : "Monthly Rent ($)", placeholder: listingType === "sale" ? "1,500,000" : "5,000" },
                { key: "beds", label: "Bedrooms", placeholder: "4" },
                { key: "baths", label: "Bathrooms", placeholder: "3" },
                { key: "sqft", label: "Square Feet", placeholder: "2,800" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">{field.label}</label>
                  <input
                    type="number"
                    required
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Property Description</label>
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe your property — unique features, renovations, views, neighborhood highlights..."
                className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm resize-none"
              />
            </div>

            {/* Contact */}
            <div>
              <p className="text-sm font-semibold text-foreground mb-4">Your Contact Information</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { key: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                  { key: "email", label: "Email", type: "email", placeholder: "john@example.com" },
                  { key: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">{field.label}</label>
                    <input
                      required
                      type={field.type}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full bg-background/60 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-14 text-lg flex items-center justify-center gap-2"
              data-testid="submit-listing"
            >
              <TrendingUp size={20} />
              Submit Your Listing
            </Button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
