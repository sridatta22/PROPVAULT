import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { ListingType, PropertyType } from "@/types";

const propertyTypes: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "house", label: "House" },
  { value: "cabin", label: "Cabin" },
  { value: "townhouse", label: "Townhouse" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Properties() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialType = (searchParams.get("type") as ListingType | null) || "all";
  const initialQ = searchParams.get("q") || "";

  const [listingType, setListingType] = useState<ListingType | "all">(initialType as ListingType | "all");
  const [propType, setPropType] = useState<PropertyType | "all">("all");
  const [searchQ, setSearchQ] = useState(initialQ);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBeds, setMinBeds] = useState("0");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (listingType !== "all" && p.type !== listingType) return false;
      if (propType !== "all" && p.propertyType !== propType) return false;
      if (searchQ && !p.city.toLowerCase().includes(searchQ.toLowerCase()) && !p.title.toLowerCase().includes(searchQ.toLowerCase())) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (minBeds !== "0" && p.beds < Number(minBeds)) return false;
      return true;
    });
  }, [listingType, propType, searchQ, minPrice, maxPrice, minBeds]);

  function clearFilters() {
    setListingType("all");
    setPropType("all");
    setSearchQ("");
    setMinPrice("");
    setMaxPrice("");
    setMinBeds("0");
  }

  const hasFilters = listingType !== "all" || propType !== "all" || searchQ || minPrice || maxPrice || minBeds !== "0";

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <div className="px-6 py-12 border-b border-white/5">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">All Listings</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">Browse Properties</h1>
            <p className="text-muted-foreground">{filtered.length} properties found</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-white/5 rounded-2xl p-4 mb-8"
        >
          <div className="flex flex-wrap gap-3 items-center">
            {/* Search */}
            <div className="flex items-center gap-2 bg-background/60 rounded-xl px-4 py-2.5 flex-1 min-w-[200px]">
              <Search size={16} className="text-primary flex-shrink-0" />
              <input
                type="text"
                placeholder="Search city or title..."
                className="bg-transparent flex-1 text-foreground placeholder:text-muted-foreground outline-none text-sm"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                data-testid="properties-search"
              />
            </div>

            {/* Listing type */}
            <div className="flex gap-1 bg-background/60 rounded-xl p-1">
              {(["all", "sale", "rent"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setListingType(t)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    listingType === t ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`filter-listing-${t}`}
                >
                  {t === "all" ? "All" : t === "sale" ? "For Sale" : "For Rent"}
                </button>
              ))}
            </div>

            {/* Toggle more filters */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                showFilters ? "border-primary text-primary bg-primary/10" : "border-white/10 text-muted-foreground hover:text-foreground"
              }`}
              data-testid="toggle-filters"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive transition-colors ml-auto"
                data-testid="clear-filters"
              >
                <X size={14} /> Clear all
              </button>
            )}
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {/* Property type */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Property Type</label>
                <select
                  value={propType}
                  onChange={(e) => setPropType(e.target.value as PropertyType | "all")}
                  className="w-full bg-background/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-foreground outline-none"
                  data-testid="filter-property-type"
                >
                  {propertyTypes.map((pt) => (
                    <option key={pt.value} value={pt.value}>{pt.label}</option>
                  ))}
                </select>
              </div>

              {/* Min price */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Min Price</label>
                <input
                  type="number"
                  placeholder="No min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-background/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>

              {/* Max price */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Max Price</label>
                <input
                  type="number"
                  placeholder="No max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-background/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>

              {/* Beds */}
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">Min Bedrooms</label>
                <select
                  value={minBeds}
                  onChange={(e) => setMinBeds(e.target.value)}
                  className="w-full bg-background/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-foreground outline-none"
                >
                  {["0", "1", "2", "3", "4", "5"].map((n) => (
                    <option key={n} value={n}>{n === "0" ? "Any" : `${n}+`}</option>
                  ))}
                </select>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-6xl mb-6">0</p>
            <p className="text-2xl font-bold text-foreground mb-3">No properties found</p>
            <p className="text-muted-foreground mb-6">Try adjusting your filters</p>
            <Button onClick={clearFilters} className="rounded-full bg-primary text-white px-8">
              Clear Filters
            </Button>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {filtered.map((property) => (
              <motion.div key={property.id} variants={itemVariants}>
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
