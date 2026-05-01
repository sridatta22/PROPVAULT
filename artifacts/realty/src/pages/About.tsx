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
  { year: "2026", event: "$4.2 billion in transactions. 48 cities. Still growing." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <div className="pt-20 min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto relative z-10 max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-4">Our Story</p>
            <h1 className="text-6xl md:text-8xl font-extrabold text-foreground leading-[0.9] mb-8">
              We Believe<br />
              <span className="text-primary">Everyone</span><br />
              Deserves<br />
              the Best
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              PropVault was founded on a simple belief: finding an extraordinary property should be an extraordinary experience. We built the platform we always wished existed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission split */}
      <section className="py-20 px-6 bg-card/20 border-y border-white/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-4">Our Mission</p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
                Connecting People with Properties That Move Them
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Real estate is one of the most significant decisions in a person's life. At PropVault, we treat it with the seriousness and sophistication it deserves. No gimmicks, no clutter — just the world's best properties, presented beautifully.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                From a first apartment in Chicago to a beachfront villa in Malibu, we believe every property transaction should feel seamless, transparent, and worthy of the milestone it represents.
              </p>
            </motion.div>

            {/* Milestone timeline */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="space-y-4"
            >
              {milestones.map((m) => (
                <motion.div
                  key={m.year}
                  variants={itemVariants}
                  className="flex items-start gap-5"
                >
                  <div className="flex-shrink-0 w-16 text-right">
                    <span className="text-primary font-bold text-sm">{m.year}</span>
                  </div>
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary mt-0.5" />
                    <div className="w-px flex-1 bg-white/10 mt-2" />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pb-4">{m.event}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">What Drives Us</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">Our Values</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={itemVariants}
                className="bg-card border border-white/5 hover:border-primary/30 rounded-2xl p-8 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <v.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-card/20 border-y border-white/5">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Leadership</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground">The Team Behind PropVault</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-2 border-white/10 group-hover:border-primary/50 transition-colors duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-4">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6">
              Ready to Work<br />
              <span className="text-primary">with PropVault?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Whether you're searching for a new home or ready to list yours, we're here to make it extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-10 h-14 text-lg flex items-center gap-2">
                  Browse Properties <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/sell">
                <Button variant="outline" className="rounded-full border-white/20 text-foreground hover:bg-white/5 font-bold px-10 h-14 text-lg">
                  List Your Property
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
