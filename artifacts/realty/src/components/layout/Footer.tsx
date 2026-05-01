import React from "react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-foreground mb-6 block">
              Prop<span className="text-primary">Vault</span>
            </Link>
            <p className="text-muted-foreground max-w-md text-lg">
              The premier destination for extraordinary properties. Discover, buy, and sell the world's most spectacular real estate.
            </p>
          </div>
          
          <div>
            <h4 className="text-foreground font-semibold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/properties?type=sale" className="text-muted-foreground hover:text-primary transition-colors">Properties for Sale</Link></li>
              <li><Link href="/properties?type=rent" className="text-muted-foreground hover:text-primary transition-colors">Properties for Rent</Link></li>
              <li><Link href="/properties" className="text-muted-foreground hover:text-primary transition-colors">All Listings</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-foreground font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/sell" className="text-muted-foreground hover:text-primary transition-colors">List Your Property</Link></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} PropVault. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
