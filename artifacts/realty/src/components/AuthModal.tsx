import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Eye, EyeOff, CheckCircle, Home, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

interface AuthModalProps {
  initialTab?: "signin" | "signup";
  onClose: () => void;
}

export function AuthModal({ initialTab = "signin", onClose }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [tab, setTab] = useState<"signin" | "signup">(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = tab === "signin"
      ? await signIn(form.email, form.password)
      : await signUp(form.name, form.email, form.password);
    setLoading(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(onClose, 1200);
    } else {
      setError(result.error || "Something went wrong.");
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        className="relative bg-card border border-border rounded-3xl w-full max-w-md z-10 shadow-2xl overflow-hidden"
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        {/* Header */}
        <div className="bg-primary px-8 pt-8 pb-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Home size={18} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">PropVault</span>
          </div>
          <h2 id="auth-modal-title" className="text-2xl font-extrabold text-white">
            {tab === "signin" ? "Welcome back!" : "Create your account"}
          </h2>
          <p className="text-white/75 text-sm mt-1">
            {tab === "signin" ? "Sign in to save properties and contact owners." : "Join thousands of property seekers."}
          </p>
        </div>

        {/* Tab toggle */}
        <div className="flex border-b border-border">
          <button
            onClick={() => { setTab("signin"); setError(""); }}
            className={`flex-1 py-3.5 text-sm font-semibold transition-all ${
              tab === "signin" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
            }`}
            aria-selected={tab === "signin"}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab("signup"); setError(""); }}
            className={`flex-1 py-3.5 text-sm font-semibold transition-all ${
              tab === "signup" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
            }`}
            aria-selected={tab === "signup"}
          >
            Create Account
          </button>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <p className="text-xl font-bold text-foreground mb-1">
                  {tab === "signin" ? "Welcome back!" : "Account created!"}
                </p>
                <p className="text-muted-foreground text-sm">You're now signed in to PropVault.</p>
              </motion.div>
            ) : (
              <motion.form
                key={tab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                {/* Error */}
                {error && (
                  <div className="flex items-start gap-2.5 bg-destructive/8 border border-destructive/25 rounded-xl px-4 py-3 text-sm text-destructive" role="alert">
                    <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                    {error}
                  </div>
                )}

                {/* Name (signup only) */}
                {tab === "signup" && (
                  <div>
                    <label htmlFor="auth-name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        id="auth-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Jane Smith"
                        className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                        data-testid="auth-name"
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label htmlFor="auth-email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                      data-testid="auth-email"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="auth-password" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={form.password}
                      onChange={(e) => update("password", e.target.value)}
                      placeholder={tab === "signup" ? "At least 6 characters" : "Your password"}
                      className="w-full bg-background border-2 border-border focus:border-primary rounded-xl pl-10 pr-12 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors text-sm"
                      data-testid="auth-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-12 text-sm mt-2"
                  data-testid="auth-submit"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {tab === "signin" ? "Signing in..." : "Creating account..."}
                    </span>
                  ) : (
                    tab === "signin" ? "Sign In to PropVault" : "Create My Account"
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground pt-1">
                  {tab === "signin" ? (
                    <>No account yet?{" "}
                      <button type="button" onClick={() => { setTab("signup"); setError(""); }} className="text-primary font-semibold hover:underline">
                        Create one free
                      </button>
                    </>
                  ) : (
                    <>Already have an account?{" "}
                      <button type="button" onClick={() => { setTab("signin"); setError(""); }} className="text-primary font-semibold hover:underline">
                        Sign in here
                      </button>
                    </>
                  )}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
