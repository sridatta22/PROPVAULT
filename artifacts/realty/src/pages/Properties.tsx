import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X, Tag, Key, Grid3X3, List, ChevronDown, Home, Building, Mountain, Trees, Hotel, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { ListingType, PropertyType } from "@/types";

const PROPERTY_TYPES = [
  { value: "all" as const, label: "All Types", icon: Home },
  { value: "apartment" as const, label: "Apartment", icon: Building },
  { value: "villa" as const, label: "Villa", icon: Hotel },
  { value: "penthouse" as const, label: "Penthouse", icon: Home },
  { value: "house" as const, label: "House", icon: Home },
  { value: "cabin" as const, label: "Cabin", icon: Mountain },
  { value: "townhouse" as const, label: "Townhouse", icon: Trees },
];

const SORT_OPTIONS = [
  { value: "default", label: "Default Order" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "beds_desc", label: "Most Bedrooms" },
  { value: "sqft_desc", label: "Largest First" },
];

type SortKey = "default" | "price_asc" | "price_desc" | "beds_desc" | "sqft_desc";

function ActiveFilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/25 text-xs font-semibold px-3 py-1.5 rounded-full"
    >
      {label}
      <button
        onClick={onRemove}
        className="hover:text-primary/70 transition-colors"
        aria-label={`Remove filter: ${label}`}
      >
        <X size={12} />
      </button>
    </motion.span>
  );
}

export default function Properties() {
  const searchParams = new URLSearchParams(window.location.search);

  const [listingType, setListingType] = useState<ListingType | "all">(
    (searchParams.get("type") as ListingType | null) || "all"
  );
  const [propType, setPropType] = useState<PropertyType | "all">(
    (searchParams.get("propertyType") as PropertyType | null) || "all"
  );
  const [searchQ, setSearchQ] = useState(searchParams.get("q") || "");
  const [minBeds, setMinBeds] = useState("0");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("default");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filtered = useMemo(() => {
    let result = properties.filter((p) => {
      if (listingType !== "all" && p.type !== listingType) return false;
      if (propType !== "all" && p.propertyType !== propType) return false;
      if (searchQ && !p.city.toLowerCase().includes(searchQ.toLowerCase()) && !p.title.toLowerCase().includes(searchQ.toLowerCase())) return false;
      if (minBeds !== "0" && p.beds < Number(minBeds)) return false;
      if (minPrice && p.price < Number(minPrice.replace(/,/g, ""))) return false;
      if (maxPrice && p.price > Number(maxPrice.replace(/,/g, ""))) return false;
      return true;
    });

    switch (sortBy) {
      case "price_asc": result = [...result].sort((a, b) => a.price - b.price); break;
      case "price_desc": result = [...result].sort((a, b) => b.price - a.price); break;
      case "beds_desc": result = [...result].sort((a, b) => b.beds - a.beds); break;
      case "sqft_desc": result = [...result].sort((a, b) => b.sqft - a.sqft); break;
    }
    return result;
  }, [listingType, propType, searchQ, minBeds, minPrice, maxPrice, sortBy]);

  const hasFilters = listingType !== "all" || propType !== "all" || searchQ !== "" || minBeds !== "0" || minPrice !== "" || maxPrice !== "";

  function clearAll() {
    setListingType("all");
    setPropType("all");
    setSearchQ("");
    setMinBeds("0");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  }

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label || "Sort";

  return (
    <div className="pt-20 min-h-screen bg-background">

      {/* ── PAGE HEADER ── */}
      <div className="bg-card border-b border-border px-6 py-10">
        <div className="container mx-auto">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-3" aria-label="Breadcrumb">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <span>/</span>
            <span className="text-foreground font-medium">Browse Properties</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-1">Browse Properties</h1>
          <p className="text-muted-foreground">
            Showing <strong className="text-foreground">{filtered.length}</strong> of {properties.length} properties
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">

        {/* ── FILTER BAR ── */}
        <div className="bg-card border border-border rounded-2xl p-4 mb-6 shadow-sm">

          {/* Main row */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* Search input */}
            <div className="flex items-center gap-2 border-2 border-border focus-within:border-primary rounded-xl px-4 py-2.5 flex-1 min-w-[220px] transition-colors bg-background/60">
              <Search size={16} className="text-primary flex-shrink-0" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search by city or property name..."
                className="bg-transparent flex-1 text-foreground placeholder:text-muted-foreground outline-none text-sm"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                data-testid="properties-search"
                aria-label="Search properties"
              />
              {searchQ && (
                <button onClick={() => setSearchQ("")} className="text-muted-foreground hover:text-foreground" aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Listing type tabs */}
            <div className="flex gap-1 bg-muted p-1 rounded-xl" role="group" aria-label="Filter by listing type">
              {([
                { id: "all", label: "All" },
                { id: "sale", label: "For Sale", icon: Tag },
                { id: "rent", label: "For Rent", icon: Key },
              ] as const).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setListingType(id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    listingType === id
                      ? id === "sale" ? "bg-blue-600 text-white shadow-sm"
                        : id === "rent" ? "bg-amber-500 text-white shadow-sm"
                        : "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`filter-listing-${id}`}
                  aria-pressed={listingType === id}
                >
                  {Icon && <Icon size={13} />}
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortMenu(!showSortMenu)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
                  aria-label="Sort properties"
                  aria-expanded={showSortMenu}
                  aria-haspopup="listbox"
                >
                  <ArrowUpDown size={15} />
                  <span className="hidden sm:inline">{activeSortLabel}</span>
                  <ChevronDown size={14} className={`transition-transform ${showSortMenu ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showSortMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-card border border-border rounded-xl shadow-lg z-30 overflow-hidden"
                      role="listbox"
                      aria-label="Sort options"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => { setSortBy(opt.value as SortKey); setShowSortMenu(false); }}
                          className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                            sortBy === opt.value ? "bg-primary/10 text-primary font-semibold" : "text-foreground hover:bg-muted"
                          }`}
                          role="option"
                          aria-selected={sortBy === opt.value}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* More filters toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  showFilters || hasFilters
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-foreground hover:bg-muted"
                }`}
                aria-expanded={showFilters}
                data-testid="toggle-filters"
              >
                <SlidersHorizontal size={15} />
                <span className="hidden sm:inline">More Filters</span>
                {hasFilters && <span className="w-2 h-2 rounded-full bg-primary" aria-label="Filters active" />}
              </button>

              {/* View toggle */}
              <div className="flex bg-muted p-1 rounded-xl" role="group" aria-label="View mode">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                >
                  <Grid3X3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Expanded filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">Property Type</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {PROPERTY_TYPES.map((pt) => (
                      <button
                        key={pt.value}
                        onClick={() => setPropType(pt.value)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                          propType === pt.value
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-foreground hover:border-primary/40 hover:bg-primary/5"
                        }`}
                        aria-pressed={propType === pt.value}
                        data-testid={`prop-type-${pt.value}`}
                      >
                        <pt.icon size={15} />
                        {pt.label}
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">Price Range</p>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-bold">$</span>
                      <input
                        type="text"
                        placeholder="Min price"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value.replace(/[^0-9]/g, ""))}
                        className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-7 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors"
                        aria-label="Minimum price"
                      />
                    </div>
                    <span className="text-muted-foreground font-bold">—</span>
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-bold">$</span>
                      <input
                        type="text"
                        placeholder="Max price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value.replace(/[^0-9]/g, ""))}
                        className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-7 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors"
                        aria-label="Maximum price"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">Minimum Bedrooms</p>
                  <div className="flex gap-2">
                    {["0", "1", "2", "3", "4", "5"].map((n) => (
                      <button
                        key={n}
                        onClick={() => setMinBeds(n)}
                        className={`w-11 h-11 rounded-xl text-sm font-bold border-2 transition-all ${
                          minBeds === n
                            ? "border-primary bg-primary text-white"
                            : "border-border text-foreground hover:border-primary/40"
                        }`}
                        aria-label={n === "0" ? "Any number of bedrooms" : `At least ${n} bedrooms`}
                        aria-pressed={minBeds === n}
                      >
                        {n === "0" ? "Any" : `${n}+`}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active filter chips */}
          <AnimatePresence>
            {hasFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border items-center overflow-hidden"
              >
                <span className="text-xs text-muted-foreground font-medium">Active filters:</span>
                {listingType !== "all" && <ActiveFilterChip label={listingType === "sale" ? "For Sale" : "For Rent"} onRemove={() => setListingType("all")} />}
                {propType !== "all" && <ActiveFilterChip label={PROPERTY_TYPES.find(p => p.value === propType)?.label || propType} onRemove={() => setPropType("all")} />}
                {searchQ && <ActiveFilterChip label={`"${searchQ}"`} onRemove={() => setSearchQ("")} />}
                {minBeds !== "0" && <ActiveFilterChip label={`${minBeds}+ Beds`} onRemove={() => setMinBeds("0")} />}
                <button
                  onClick={clearAll}
                  className="text-xs text-muted-foreground hover:text-destructive font-medium ml-1 transition-colors underline"
                  data-testid="clear-filters"
                >
                  Clear all
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── RESULTS ── */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24 bg-card border border-border rounded-2xl"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-5">
              <Search size={28} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No Properties Found</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              We couldn't find properties matching your current filters. Try adjusting or clearing them.
            </p>
            <Button onClick={clearAll} className="rounded-full bg-primary text-white font-semibold px-8">
              Clear All Filters
            </Button>
          </motion.div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
