import { Link } from "wouter";
import { Home, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#151C2F] text-white/80 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Home size={16} className="text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Prop<span className="text-blue-400">Vault</span>
              </span>
            </Link>
            <p className="text-white/60 max-w-xs text-sm leading-relaxed mb-6">
              The premier destination for buying, renting, and selling extraordinary properties. Real estate made simple.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Phone size={14} className="text-blue-400" />
                <span>+1 (800) PROPVAULT</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Mail size={14} className="text-blue-400" />
                <span>hello@propvault.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60">
                <MapPin size={14} className="text-blue-400" />
                <span>San Francisco, CA 94105</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              <li><Link href="/properties?type=sale" className="text-white/60 hover:text-white transition-colors text-sm">Properties for Sale</Link></li>
              <li><Link href="/properties?type=rent" className="text-white/60 hover:text-white transition-colors text-sm">Properties for Rent</Link></li>
              <li><Link href="/properties" className="text-white/60 hover:text-white transition-colors text-sm">All Listings</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/60 hover:text-white transition-colors text-sm">About PropVault</Link></li>
              <li><Link href="/sell" className="text-white/60 hover:text-white transition-colors text-sm">List Your Property</Link></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} PropVault. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Accessible. Transparent. Trusted.
          </p>
        </div>
      </div>
    </footer>
  );
}
