import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, Globe, Award, Users, ArrowRight } from "lucide-react";
import { avatar1Img, avatar2Img, avatar3Img } from "@/assets/images";
import { Button } from "@/components/ui/button";

const team = [
  {
    name: "Alexandra Chen",
    role: "Co-Founder & CEO",
    bio: "Former Goldman Sachs analyst turned real estate visionary. Alexandra has closed over $2B in luxury transactions.",
    avatar: avatar1Img,
  },
  {
    name: "Marcus Okafor",
    role: "Chief Technology Officer",
    bio: "Built platforms at Google and Airbnb before joining PropVault to reinvent how the world finds property.",
    avatar: avatar2Img,
  },
  {
    name: "Sofia Hartmann",
    role: "Head of Client Experience",
    bio: "With 15 years in luxury hospitality, Sofia ensures every PropVault interaction exceeds expectations.",
    avatar: avatar3Img,
  },
];

const values = [
  { icon: Shield, title: "Integrity First", desc: "Every listing is verified. Every transaction is transparent. We earn trust through consistency." },
  { icon: Globe, title: "Global Reach", desc: "Our network spans 48 cities across 12 countries, connecting buyers and sellers worldwide." },
  { icon: Award, title: "Curated Excellence", desc: "We don't just list properties — we curate extraordinary opportunities for extraordinary people." },
  { icon: Users, title: "Client-Centered", desc: "Every decision starts with a simple question: what's best for our client?" },
];

const milestones = [
  { year: "2018", event: "PropVault founded in San Francisco with a vision to transform luxury real estate" },
  { year: "2019", event: "Expanded to 12 major cities across the United States" },
  { year: "2021", event: "Reached $1 billion in total property transactions" },
  { year: "2023", event: "Launched international operations across Europe and Asia" },
  { year: "2024", event: "Named #1 luxury real estate platform by Architectural Digest" },
];

export default function About() {
  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* ...existing content... */}
      <section className="py-20 px-6 bg-primary" aria-labelledby="cta-heading">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.div>
            <h2 id="cta-heading" className="text-3xl md:text-5xl font-extrabold text-white mb-4">Ready to Find Your Next Home?</h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">Join over 1,800 happy clients who have found their perfect property through PropVault.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties"><Button className="rounded-full bg-white text-primary hover:bg-white/90 font-bold px-10 h-13 text-base shadow-lg">Browse All Properties</Button></Link>
              <Link href="/list-property"><Button variant="outline" className="rounded-full border-white/40 text-white hover:bg-white/10 font-bold px-10 h-13 text-base">List Your Property</Button></Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
