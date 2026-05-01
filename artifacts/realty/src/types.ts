export type PropertyType = "apartment" | "villa" | "penthouse" | "house" | "cabin" | "townhouse";
export type ListingType = "sale" | "rent";

export interface Property {
  id: string;
  title: string;
  price: number;
  type: ListingType;
  beds: number;
  baths: number;
  sqft: number;
  city: string;
  description: string;
  propertyType: PropertyType;
  featured: boolean;
  image: string;
}
