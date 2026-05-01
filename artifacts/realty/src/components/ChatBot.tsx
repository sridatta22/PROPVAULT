import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Home, Search, Bot, User as UserIcon, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { properties } from "@/data/properties";
import { useAuth } from "@/context/AuthContext";

interface Message {
  id: string;
  role: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
  quickReplies?: string[];
}

const QUICK_REPLIES_INITIAL = [
  "Browse all properties",
  "Properties for sale",
  "Properties for rent",
  "How do I list my property?",
  "How does PropVault work?",
];

function getBotResponse(input: string, isSignedIn: boolean): Message {
  const q = input.toLowerCase().trim();
  const id = `bot_${Date.now()}`;

  if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q === "start") {
    return {
      id, role: "bot",
      text: `Hello! 👋 I'm PropBot, your PropVault assistant. I can help you find properties, understand the buying or renting process, and answer questions about listings.\n\nWhat would you like to do?`,
      quickReplies: QUICK_REPLIES_INITIAL,
    };
  }

  if (q.includes("browse all") || q === "browse all properties" || q.includes("all listings") || q.includes("all properties")) {
    return {
      id, role: "bot",
      text: `We currently have **${properties.length} properties** available across multiple cities. You can filter by type, price, and number of bedrooms.`,
      links: [{ label: "Browse All Properties →", href: "/properties" }],
      quickReplies: ["Properties for sale", "Properties for rent", "Most affordable listings"],
    };
  }

  if (q.includes("for sale") || q.includes("buy") || q.includes("purchase") || q === "properties for sale") {
    const forSale = properties.filter((p) => p.type === "sale");
    return {
      id, role: "bot",
      text: `There are **${forSale.length} properties for sale** right now, ranging from $${Math.min(...forSale.map(p => p.price)).toLocaleString()} to $${Math.max(...forSale.map(p => p.price)).toLocaleString()}.\n\nSome highlights include ${forSale.slice(0, 2).map(p => p.title).join(" and ")}.`,
      links: [{ label: "See All Properties For Sale →", href: "/properties?type=sale" }],
      quickReplies: ["How do I make an offer?", "What's the buying process?", "Do I need a mortgage?"],
    };
  }

  if (q.includes("for rent") || q.includes("rent") || q === "properties for rent") {
    const forRent = properties.filter((p) => p.type === "rent");
    return {
      id, role: "bot",
      text: `We have **${forRent.length} rental properties** available, with monthly rents from $${Math.min(...forRent.map(p => p.price)).toLocaleString()} to $${Math.max(...forRent.map(p => p.price)).toLocaleString()}.`,
      links: [{ label: "See All Rental Listings →", href: "/properties?type=rent" }],
      quickReplies: ["What documents do I need to rent?", "How do I schedule a viewing?", "Most affordable listings"],
    };
  }

  if (q.includes("affordable") || q.includes("cheap") || q.includes("low price") || q.includes("cheapest")) {
    const cheapest = [...properties].sort((a, b) => a.price - b.price).slice(0, 3);
    return {
      id, role: "bot",
      text: `Here are our most affordable listings right now:\n• **${cheapest[0].title}** — $${cheapest[0].price.toLocaleString()} (${cheapest[0].type === "rent" ? "/month" : ""})\n• **${cheapest[1].title}** — $${cheapest[1].price.toLocaleString()}\n• **${cheapest[2].title}** — $${cheapest[2].price.toLocaleString()}`,
      links: [{ label: "Browse Sorted by Price →", href: "/properties" }],
      quickReplies: ["Tell me more about Malibu listings", "How do I contact an owner?"],
    };
  }

  if (q.includes("featured") || q.includes("best") || q.includes("top") || q.includes("luxury")) {
    const featured = properties.filter((p) => p.featured);
    return {
      id, role: "bot",
      text: `Our **${featured.length} featured properties** are hand-picked for quality and value:\n${featured.map(p => `• **${p.title}** in ${p.city}`).join("\n")}`,
      links: featured.slice(0, 2).map(p => ({ label: `View ${p.title} →`, href: `/property/${p.id}` })),
      quickReplies: ["How are featured properties chosen?", "Properties for sale", "Schedule a viewing"],
    };
  }

  if (q.includes("how") && q.includes("work") || q.includes("process") || q.includes("how does propvault")) {
    return {
      id, role: "bot",
      text: `PropVault works in 4 simple steps:\n\n**1. Search** — Browse properties by location, price, and type.\n**2. Explore** — View photos, descriptions, and details online.\n**3. Contact** — Message the owner directly or book a viewing.\n**4. Move** — Our team guides you through the rest.\n\nNo middlemen, no hidden fees!`,
      quickReplies: ["How do I contact an owner?", "Properties for sale", "Properties for rent"],
    };
  }

  if (q.includes("list") || q.includes("sell") || q.includes("my property") || q.includes("how do i list")) {
    return {
      id, role: "bot",
      text: `Listing your property on PropVault is free and fast:\n\n**1. Describe** your property — type, size, and special features.\n**2. Photos** — upload your own or book our pro photographers.\n**3. Set price** — we provide market comparison data.\n**4. Go live** — your listing reaches thousands within 24 hours.`,
      links: [{ label: "Start Listing My Property →", href: "/sell" }],
      quickReplies: ["How much does it cost to list?", "How quickly will I get offers?"],
    };
  }

  if (q.includes("contact") && (q.includes("owner") || q.includes("seller") || q.includes("landlord"))) {
    return {
      id, role: "bot",
      text: `On every property page you'll find three ways to reach the owner:\n\n• **Contact Owner** — send a message directly\n• **Schedule Viewing** — book a date and time\n• **Make an Offer** — submit a formal offer\n\nAll messages go directly to the owner — no middleman involved.`,
      quickReplies: ["Browse all properties", "How do I make an offer?"],
    };
  }

  if (q.includes("offer") || q.includes("make an offer")) {
    return {
      id, role: "bot",
      text: `To make an offer:\n\n1. Open the property page you're interested in\n2. Click **"Make an Offer"** in the sidebar\n3. Enter your offer amount and a message\n4. Submit — the owner is notified immediately\n\nYou can also use the mortgage calculator on each page to estimate your monthly payments before making an offer.`,
      quickReplies: ["Browse properties for sale", "How does the mortgage calculator work?"],
    };
  }

  if (q.includes("mortgage") || q.includes("calculator") || q.includes("monthly payment") || q.includes("loan")) {
    return {
      id, role: "bot",
      text: `Each for-sale property page has a **Mortgage Calculator** built in. Just enter:\n\n• **Down payment %** (slider)\n• **Interest rate** (slider)\n• **Loan term** (10, 15, 20, or 30 years)\n\nAnd it instantly shows your estimated monthly payment, total interest, and full cost. Great for budgeting before you commit!`,
      links: [{ label: "View a Property with Calculator →", href: "/property/1" }],
      quickReplies: ["Browse properties for sale", "How do I make an offer?"],
    };
  }

  if (q.includes("schedule") || q.includes("viewing") || q.includes("visit") || q.includes("tour")) {
    return {
      id, role: "bot",
      text: `To schedule a viewing:\n\n1. Go to any property page\n2. Click **"Schedule a Viewing"**\n3. Enter your contact details and preferred date\n4. The owner will confirm your booking\n\nAll viewings are arranged directly with the owner — no agency delays.`,
      quickReplies: ["Browse properties", "How do I contact an owner?"],
    };
  }

  if (q.includes("document") || q.includes("rent") && q.includes("need") || q.includes("what do i need")) {
    return {
      id, role: "bot",
      text: `For renting, landlords typically require:\n\n• **ID** (passport or driver's license)\n• **Proof of income** (last 2 pay stubs or bank statements)\n• **References** (previous landlord or employer)\n• **First month + security deposit** at signing\n\nRequirements vary by owner — check with them directly.`,
      quickReplies: ["Properties for rent", "How do I contact an owner?"],
    };
  }

  if (q.includes("cost") || q.includes("fee") || q.includes("how much does it cost")) {
    return {
      id, role: "bot",
      text: `**Browsing and contacting owners is completely free.**\n\nThere are no hidden fees for buyers or renters. For sellers, listing your property is free — we only succeed when you do.\n\nWe believe real estate should be transparent.`,
      quickReplies: ["List my property", "Browse all properties"],
    };
  }

  if (q.includes("city") || q.includes("where") || q.includes("location") || q.includes("which city")) {
    const cities = [...new Set(properties.map(p => p.city))];
    return {
      id, role: "bot",
      text: `We have properties in **${cities.length} cities** across the US:\n\n${cities.map(c => `• ${c}`).join("\n")}\n\nYou can filter by city on the properties page.`,
      links: [{ label: "Browse Properties by Location →", href: "/properties" }],
      quickReplies: ["Properties for sale", "Properties for rent"],
    };
  }

  if (q.includes("account") || q.includes("sign") || q.includes("login") || q.includes("register")) {
    if (isSignedIn) {
      return {
        id, role: "bot",
        text: `You're already signed in! 🎉 With your account you can save properties and manage your preferences. Click the user icon in the top navbar to access your account settings.`,
        quickReplies: ["Browse properties", "List my property"],
      };
    }
    return {
      id, role: "bot",
      text: `Creating a free PropVault account lets you:\n\n• ❤️ Save properties to your wishlist\n• 📧 Track your enquiries\n• 🏠 Manage your listings\n\nClick **"Sign In"** in the top navigation to sign in or create an account.`,
      quickReplies: ["Browse all properties", "How do I list my property?"],
    };
  }

  if (q.includes("malibu") || q.includes("new york") || q.includes("miami") || q.includes("aspen") || q.includes("chicago") || q.includes("boston")) {
    const city = properties.find(p => p.city.toLowerCase().includes(q.split(" ").find(w => ["malibu","new york","miami","aspen","chicago","boston"].includes(w)) || ""));
    return {
      id, role: "bot",
      text: city
        ? `Great choice! We have listings in ${city.city}. Check out **${city.title}** — ${city.type === "sale" ? `listed at $${city.price.toLocaleString()}` : `renting at $${city.price.toLocaleString()}/month`}.`
        : `We have properties in several major cities. Head to Browse Properties and search by city name.`,
      links: [{ label: "Browse Properties →", href: "/properties" }],
      quickReplies: ["Properties for sale", "Properties for rent"],
    };
  }

  if (q.includes("thank") || q.includes("thanks") || q.includes("great") || q.includes("perfect")) {
    return {
      id, role: "bot",
      text: `You're welcome! 😊 Is there anything else I can help you with? I'm here whenever you need guidance.`,
      quickReplies: QUICK_REPLIES_INITIAL,
    };
  }

  if (q.includes("bye") || q.includes("goodbye") || q.includes("see you")) {
    return {
      id, role: "bot",
      text: `Goodbye! 👋 Come back anytime — I'm always here to help you find your perfect property. Good luck with your search!`,
      quickReplies: [],
    };
  }

  return {
    id, role: "bot",
    text: `I'm not sure I understood that completely, but I'm happy to help! Here are some things I can assist with:`,
    quickReplies: QUICK_REPLIES_INITIAL,
  };
}

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "bot",
  text: "Hi there! 👋 I'm **PropBot**, your PropVault assistant. Ask me anything about properties, buying, renting, or listing.\n\nHow can I help you today?",
  quickReplies: QUICK_REPLIES_INITIAL,
};

function formatText(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part.split("\n").map((line, j, arr) =>
      j < arr.length - 1 ? [line, <br key={`${i}-${j}`} />] : line
    )
  );
}

export function ChatBot() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [messages, open]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = { id: `user_${Date.now()}`, role: "user", text };
    const botReply = getBotResponse(text, !!user);
    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  const unread = !open && messages.length > 1;

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:bg-primary/90 flex items-center justify-center transition-colors"
        aria-label={open ? "Close chat" : "Open PropBot chat assistant"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative">
              <MessageCircle size={24} />
              {unread && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white" aria-label="New messages" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-[360px] max-h-[540px] flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="PropBot chat"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3.5 flex items-center gap-3 flex-shrink-0">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-none mb-0.5">PropBot</p>
                <p className="text-white/70 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Online · PropVault Assistant
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                aria-label="Close chat"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth min-h-0">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  {/* Avatar */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "bot" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}>
                    {msg.role === "bot" ? <Bot size={14} /> : <UserIcon size={14} />}
                  </div>

                  <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    {/* Bubble */}
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-tr-sm"
                        : "bg-muted text-foreground rounded-tl-sm"
                    }`}>
                      {formatText(msg.text)}
                    </div>

                    {/* Links */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-col gap-1 w-full">
                        {msg.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline bg-primary/8 border border-primary/20 rounded-lg px-3 py-2 transition-colors hover:bg-primary/12"
                          >
                            <Home size={12} />
                            {link.label}
                            <ChevronRight size={11} className="ml-auto" />
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Quick replies */}
                    {msg.quickReplies && msg.quickReplies.length > 0 && msg.id === messages[messages.length - 1].id && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {msg.quickReplies.map((qr) => (
                          <button
                            key={qr}
                            onClick={() => sendMessage(qr)}
                            className="text-xs bg-card border border-border hover:border-primary/40 hover:bg-primary/5 text-foreground px-3 py-1.5 rounded-full transition-all font-medium"
                          >
                            {qr}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-border flex-shrink-0">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-muted border-2 border-transparent focus:border-primary rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors"
                  aria-label="Type your message"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl bg-primary disabled:opacity-40 flex items-center justify-center text-white transition-opacity hover:bg-primary/90"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
              <p className="text-center text-[10px] text-muted-foreground mt-2">
                Try: "Properties for rent" or "How does PropVault work?"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
