import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Trash2, GitCompare, X, Bed, Bath, Square, MapPin,
  Tag, Key, Home, Building, Mountain, Trees, Hotel, ArrowRight,
  LogIn, BookmarkX, CheckSquare, Square as SquareIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { properties as allProperties } from "@/data/properties";
import { Property, PropertyType } from "@/types";

const propertyTypeIcons: Record<PropertyType, React.ElementType> = {
  apartment: Building,
  villa: Hotel,
  penthouse: Home,
  house: Home,
  cabin: Mountain,
  townhouse: Trees,
};

function formatPrice(price: number, type: "sale" | "rent") {
  if (type === "rent") return `$${price.toLocaleString()}/mo`;
  if (price >= 1_000_000) return `$${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M`;
  return `$${price.toLocaleString()}`;
}

const COMPARE_ROWS: { label: string; key: keyof Property | "listing" }[] = [
  { label: "Price", key: "price" },
  { label: "Listing Type", key: "listing" },
  { label: "City", key: "city" },
  { label: "Bedrooms", key: "beds" },
  { label: "Bathrooms", key: "baths" },
  { label: "Size (sq ft)", key: "sqft" },
  { label: "Property Type", key: "propertyType" },
];

function getCellValue(prop: Property, key: typeof COMPARE_ROWS[0]["key"]) {
  if (key === "price") return formatPrice(prop.price, prop.type);
  if (key === "listing") return prop.type === "sale" ? "For Sale" : "For Rent";
  if (key === "sqft") return prop.sqft.toLocaleString();
  if (key === "propertyType") return prop.propertyType.charAt(0).toUpperCase() + prop.propertyType.slice(1);
  if (key === "beds") return String(prop.beds);
  if (key === "baths") return String(prop.baths);
  if (key === "city") return prop.city;
  return "—";
}

function ComparePanel({
  selected,
  allSaved,
  onClose,
  onRemoveFromCompare,
}: {
  selected: string[];
  allSaved: Property[];
  onClose: () => void;
  onRemoveFromCompare: (id: string) => void;
}) {
  const compared = selected.map((id) => allSaved.find((p) => p.id === id)).filter(Boolean) as Property[];

  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "100%" }}
      transition={{ type: "spring", damping: 28, stiffness: 280 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Compare properties"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card w-full sm:w-auto sm:max-w-5xl max-h-[90vh] sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <GitCompare size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-foreground text-lg">Compare Properties</h2>
              <p className="text-xs text-muted-foreground">{compared.length} of 3 selected</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-muted hover:bg-secondary flex items-center justify-center transition-colors"
            aria-label="Close comparison"
          >
            <X size={18} className="text-foreground" />
          </button>
        </div>

        <div className="overflow-auto flex-1">
          <table className="w-full min-w-[600px]">
            {/* Property images / headers */}
            <thead>
              <tr>
                <th className="w-36 p-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider sticky left-0 bg-card border-r border-border">
                  Feature
                </th>
                {compared.map((prop) => (
                  <th key={prop.id} className="p-4 min-w-[200px]">
                    <div className="rounded-2xl overflow-hidden border border-border">
                      <div className="relative aspect-[4/3]">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        <span className={`absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                          prop.type === "sale" ? "bg-blue-600/90 text-white" : "bg-amber-500/90 text-white"
                        }`}>
                          {prop.type === "sale" ? <Tag size={9} /> : <Key size={9} />}
                          {prop.type === "sale" ? "For Sale" : "For Rent"}
                        </span>
                        <button
                          onClick={() => onRemoveFromCompare(prop.id)}
                          className="absolute top-2 right-2 w-6 h-6 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
                          aria-label={`Remove ${prop.title} from comparison`}
                        >
                          <X size={12} className="text-white" />
                        </button>
                      </div>
                      <div className="p-3 bg-muted/50 text-left">
                        <p className="font-bold text-foreground text-sm leading-tight line-clamp-1">{prop.title}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <MapPin size={10} /> {prop.city}
                        </p>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Comparison rows */}
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr key={row.key} className={i % 2 === 0 ? "bg-muted/30" : "bg-card"}>
                  <td className="px-4 py-3.5 text-sm font-semibold text-muted-foreground sticky left-0 border-r border-border" style={{ background: i % 2 === 0 ? "hsl(var(--muted) / 0.3)" : "hsl(var(--card))" }}>
                    {row.label}
                  </td>
                  {compared.map((prop) => (
                    <td key={prop.id} className="px-4 py-3.5 text-sm font-semibold text-foreground text-center">
                      {row.key === "price" ? (
                        <span className="text-primary font-extrabold">{getCellValue(prop, row.key)}</span>
                      ) : row.key === "listing" ? (
                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                          prop.type === "sale" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                        }`}>
                          {prop.type === "sale" ? <Tag size={10} /> : <Key size={10} />}
                          {getCellValue(prop, row.key)}
                        </span>
                      ) : (
                        getCellValue(prop, row.key)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer with view links */}
        <div className="border-t border-border px-6 py-4 flex gap-3 flex-shrink-0 flex-wrap">
          {compared.map((prop) => (
            <Link key={prop.id} href={`/property/${prop.id}`}>
              <Button
                className="rounded-xl bg-primary text-white font-semibold h-10 px-5 text-sm flex items-center gap-2"
                onClick={onClose}
              >
                View {prop.title.split(" ").slice(0, 2).join(" ")}
                <ArrowRight size={14} />
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function SavedCard({
  property,
  isSelected,
  onToggleCompare,
  onRemove,
  compareCount,
}: {
  property: Property;
  isSelected: boolean;
  onToggleCompare: (id: string) => void;
  onRemove: (id: string) => void;
  compareCount: number;
}) {
  const TypeIcon = propertyTypeIcons[property.propertyType] || Home;
  const canSelect = isSelected || compareCount < 3;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={`card-interactive overflow-hidden flex flex-col group relative ${
        isSelected ? "ring-2 ring-primary ring-offset-2" : ""
      }`}
    >
      {/* Compare checkbox overlay */}
      <button
        onClick={() => onToggleCompare(property.id)}
        disabled={!canSelect}
        aria-pressed={isSelected}
        aria-label={isSelected ? `Remove ${property.title} from comparison` : `Add ${property.title} to comparison`}
        className={`absolute top-3 left-3 z-20 flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-full border-2 transition-all duration-200 shadow-md ${
          isSelected
            ? "bg-primary border-primary text-white"
            : canSelect
            ? "bg-white/90 border-white/50 text-foreground/70 hover:border-primary hover:text-primary"
            : "bg-white/50 border-white/30 text-foreground/30 cursor-not-allowed"
        }`}
      >
        {isSelected ? <CheckSquare size={13} /> : <SquareIcon size={13} />}
        Compare
      </button>

      {/* Remove button */}
      <button
        onClick={() => onRemove(property.id)}
        aria-label={`Remove ${property.title} from saved`}
        className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 border border-white/50 hover:bg-red-50 hover:border-red-400 hover:text-red-500 text-foreground/60 flex items-center justify-center transition-all duration-200 shadow-md"
      >
        <Trash2 size={14} />
      </button>

      {/* Image */}
      <Link href={`/property/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0">
          <img
            src={property.image}
            alt={`${property.title} in ${property.city}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />

          {property.featured && (
            <div className="absolute top-12 left-3 z-10 flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              <span>★</span><span>Featured</span>
            </div>
          )}

          <div className="absolute bottom-3 left-3 z-10 flex gap-2 flex-wrap">
            <span className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm ${
              property.type === "sale" ? "bg-blue-600/90 text-white" : "bg-amber-500/90 text-white"
            }`}>
              {property.type === "sale" ? <Tag size={12} /> : <Key size={12} />}
              {property.type === "sale" ? "For Sale" : "For Rent"}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-black/50 text-white backdrop-blur-sm shadow-sm">
              <TypeIcon size={12} />
              {property.propertyType.charAt(0).toUpperCase() + property.propertyType.slice(1)}
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-base font-bold text-foreground leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={13} className="text-primary flex-shrink-0" />
            <span>{property.city}</span>
          </div>
        </div>

        <div className="mb-4">
          {property.type === "rent" ? (
            <span>
              <span className="text-2xl font-extrabold text-foreground">${property.price.toLocaleString()}</span>
              <span className="text-sm font-normal text-muted-foreground"> / month</span>
            </span>
          ) : property.price >= 1_000_000 ? (
            <span className="text-2xl font-extrabold text-foreground">
              ${(property.price / 1_000_000).toFixed(property.price % 1_000_000 === 0 ? 0 : 1)}M
            </span>
          ) : (
            <span className="text-2xl font-extrabold text-foreground">${property.price.toLocaleString()}</span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="stat-pill" aria-label={`${property.beds} bedrooms`}>
            <Bed size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">{property.beds}</span>
            <span className="text-[11px] text-muted-foreground">Beds</span>
          </div>
          <div className="stat-pill" aria-label={`${property.baths} bathrooms`}>
            <Bath size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">{property.baths}</span>
            <span className="text-[11px] text-muted-foreground">Baths</span>
          </div>
          <div className="stat-pill" aria-label={`${property.sqft.toLocaleString()} square feet`}>
            <Square size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">
              {property.sqft >= 1000 ? `${(property.sqft / 1000).toFixed(1)}k` : property.sqft}
            </span>
            <span className="text-[11px] text-muted-foreground">sq ft</span>
          </div>
        </div>

        <Link href={`/property/${property.id}`} className="mt-auto">
          <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold h-11 flex items-center gap-2 justify-center">
            View Details
            <ArrowRight size={15} />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function SavedProperties() {
  const { user, toggleSavedProperty } = useAuth();
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const savedProperties = user
    ? allProperties.filter((p) => user.savedProperties.includes(p.id))
    : [];

  function handleToggleCompare(id: string) {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  }

  function handleRemoveCompare(id: string) {
    setCompareIds((prev) => prev.filter((x) => x !== id));
    if (compareIds.length <= 1) setShowCompare(false);
  }

  function handleRemoveSaved(id: string) {
    toggleSavedProperty(id);
    setCompareIds((prev) => prev.filter((x) => x !== id));
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/8 via-background to-accent/5 border-b border-border">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Heart size={20} className="text-primary" />
                </div>
                <h1 className="text-3xl font-extrabold text-foreground">Saved Properties</h1>
              </div>
              <p className="text-muted-foreground">
                {user
                  ? savedProperties.length > 0
                    ? `${savedProperties.length} propert${savedProperties.length === 1 ? "y" : "ies"} saved to your list`
                    : "Your saved list is empty — start browsing to add properties"
                  : "Sign in to save and manage your favourite properties"}
              </p>
            </div>

            {user && compareIds.length >= 2 && (
              <Button
                onClick={() => setShowCompare(true)}
                className="rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold h-12 px-6 flex items-center gap-2 shadow-md"
              >
                <GitCompare size={18} />
                Compare {compareIds.length} Properties
              </Button>
            )}
          </div>

          {/* Compare hint */}
          {user && savedProperties.length >= 2 && compareIds.length === 0 && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm text-muted-foreground bg-primary/5 border border-primary/20 rounded-xl px-4 py-2.5 inline-flex items-center gap-2"
            >
              <GitCompare size={14} className="text-primary" />
              Tip: click <strong>Compare</strong> on any card to compare up to 3 properties side-by-side
            </motion.p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-6 py-10">
        {/* Not signed in */}
        {!user && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6">
              <LogIn size={36} className="text-primary" />
            </div>
            <h2 className="text-2xl font-extrabold text-foreground mb-3">Sign in to see your saved properties</h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Create a free account to save properties, get alerts, and compare listings side-by-side.
            </p>
            <Link href="/properties">
              <Button className="rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 flex items-center gap-2">
                Browse Properties
                <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Signed in, empty list */}
        {user && savedProperties.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mb-6">
              <BookmarkX size={36} className="text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-extrabold text-foreground mb-3">No saved properties yet</h2>
            <p className="text-muted-foreground max-w-sm mb-8">
              Tap the heart icon on any property listing to save it here for easy access.
            </p>
            <Link href="/properties">
              <Button className="rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 flex items-center gap-2">
                Explore Properties
                <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Property grid */}
        {user && savedProperties.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {savedProperties.map((property, i) => (
                <SavedCard
                  key={property.id}
                  property={property}
                  isSelected={compareIds.includes(property.id)}
                  onToggleCompare={handleToggleCompare}
                  onRemove={handleRemoveSaved}
                  compareCount={compareIds.length}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Floating compare bar */}
      <AnimatePresence>
        {compareIds.length > 0 && !showCompare && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-foreground text-background rounded-2xl shadow-2xl px-5 py-3 flex items-center gap-4 border border-foreground/10"
          >
            <div className="flex items-center gap-2">
              <GitCompare size={16} className="text-primary" />
              <span className="text-sm font-bold">
                {compareIds.length === 1 ? "1 selected — pick 1 or 2 more" : `${compareIds.length} selected`}
              </span>
            </div>

            {compareIds.length >= 2 && (
              <Button
                onClick={() => setShowCompare(true)}
                className="rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-9 px-5 text-sm"
              >
                Compare Now
              </Button>
            )}

            <button
              onClick={() => setCompareIds([])}
              className="w-7 h-7 rounded-full bg-background/20 hover:bg-background/30 flex items-center justify-center transition-colors ml-1"
              aria-label="Clear selection"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare panel */}
      <AnimatePresence>
        {showCompare && (
          <ComparePanel
            selected={compareIds}
            allSaved={savedProperties}
            onClose={() => setShowCompare(false)}
            onRemoveFromCompare={handleRemoveCompare}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
