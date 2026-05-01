import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`}>
      <motion.div 
        className="group cursor-pointer rounded-2xl overflow-hidden bg-card border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,122,229,0.15)]"
        whileHover={{ y: -8 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 left-4 z-20 flex gap-2">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-background/80 backdrop-blur-md text-foreground rounded-full">
              For {property.type === "sale" ? "Sale" : "Rent"}
            </span>
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-primary text-white rounded-full">
              {property.propertyType}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
          </div>
          
          <p className="text-3xl font-bold text-foreground mb-6">
            ${property.price.toLocaleString()}
            {property.type === "rent" && <span className="text-sm font-normal text-muted-foreground"> /mo</span>}
          </p>
          
          <div className="flex items-center gap-4 text-muted-foreground text-sm border-t border-white/5 pt-4">
            <div className="flex items-center gap-1.5">
              <Bed size={16} className="text-primary" />
              <span>{property.beds}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath size={16} className="text-primary" />
              <span>{property.baths}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Square size={16} className="text-primary" />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <MapPin size={16} className="text-primary" />
              <span className="truncate max-w-[80px]">{property.city}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
