import { Link } from "wouter";
import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin, Heart, Tag, Key, Home, Building, Mountain, Trees, Hotel } from "lucide-react";
import { Property, PropertyType } from "@/types";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const propertyTypeIcons: Record<PropertyType, React.ElementType> = {
  apartment: Building,
  villa: Hotel,
  penthouse: Home,
  house: Home,
  cabin: Mountain,
  townhouse: Trees,
};

const propertyTypeLabels: Record<PropertyType, string> = {
  apartment: "Apartment",
  villa: "Villa",
  penthouse: "Penthouse",
  house: "House",
  cabin: "Cabin",
  townhouse: "Townhouse",
};

function formatPrice(price: number, type: "sale" | "rent") {
  if (type === "rent") {
    return (
      <span>
        <span className="text-2xl font-extrabold text-foreground">${price.toLocaleString()}</span>
        <span className="text-sm font-normal text-muted-foreground"> / month</span>
      </span>
    );
  }
  if (price >= 1_000_000) {
    return (
      <span className="text-2xl font-extrabold text-foreground">
        ${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M
      </span>
    );
  }
  return <span className="text-2xl font-extrabold text-foreground">${price.toLocaleString()}</span>;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { user, toggleSavedProperty, isPropertySaved } = useAuth();
  const saved = isPropertySaved(property.id);
  const TypeIcon = propertyTypeIcons[property.propertyType] || Home;

  return (
    <motion.div
      className="card-interactive overflow-hidden flex flex-col group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0">
        <img
          src={property.image}
          alt={`${property.title} — ${propertyTypeLabels[property.propertyType]} in ${property.city}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient overlay for badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />

        {/* Save button — top right */}
        <button
          onClick={(e) => { e.preventDefault(); if (user) toggleSavedProperty(property.id); }}
          aria-label={saved ? "Remove from saved properties" : "Save this property"}
          aria-pressed={saved}
          title={!user ? "Sign in to save properties" : undefined}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            saved
              ? "bg-red-500 border-red-500 text-white shadow-md scale-110"
              : "bg-white/90 border-white/50 text-foreground/60 hover:border-red-400 hover:text-red-500"
          }`}
          data-testid="save-property"
        >
          <Heart size={15} className={saved ? "fill-current" : ""} />
        </button>

        {/* Featured badge */}
        {property.featured && (
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            <span>★</span>
            <span>Featured</span>
          </div>
        )}

        {/* Type badges — bottom of image */}
        <div className="absolute bottom-3 left-3 z-10 flex gap-2 flex-wrap">
          {/* Listing type — color + icon + text (accessible) */}
          <span
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm ${
              property.type === "sale"
                ? "bg-blue-600/90 text-white"
                : "bg-amber-500/90 text-white"
            }`}
            aria-label={property.type === "sale" ? "This property is for sale" : "This property is for rent"}
          >
            {property.type === "sale" ? <Tag size={12} /> : <Key size={12} />}
            {property.type === "sale" ? "For Sale" : "For Rent"}
          </span>

          {/* Property type — icon + text */}
          <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-black/50 text-white backdrop-blur-sm shadow-sm">
            <TypeIcon size={12} />
            {propertyTypeLabels[property.propertyType]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title & location */}
        <div className="mb-3">
          <h3 className="text-base font-bold text-foreground leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin size={13} className="text-primary flex-shrink-0" />
            <span>{property.city}</span>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          {formatPrice(property.price, property.type)}
        </div>

        {/* Stats — 3 pills */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="stat-pill" role="group" aria-label={`${property.beds} bedrooms`}>
            <Bed size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">{property.beds}</span>
            <span className="text-[11px] text-muted-foreground">Beds</span>
          </div>
          <div className="stat-pill" role="group" aria-label={`${property.baths} bathrooms`}>
            <Bath size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">{property.baths}</span>
            <span className="text-[11px] text-muted-foreground">Baths</span>
          </div>
          <div className="stat-pill" role="group" aria-label={`${property.sqft.toLocaleString()} square feet`}>
            <Square size={16} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground">{property.sqft >= 1000 ? `${(property.sqft/1000).toFixed(1)}k` : property.sqft}</span>
            <span className="text-[11px] text-muted-foreground">sq ft</span>
          </div>
        </div>

        {/* CTA button */}
        <Link href={`/property/${property.id}`} className="mt-auto">
          <Button
            className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold h-11 transition-all"
            data-testid={`view-property-${property.id}`}
            aria-label={`View details for ${property.title}`}
          >
            View Property Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
