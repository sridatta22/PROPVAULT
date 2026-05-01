import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingDown, Info } from "lucide-react";

interface MortgageCalculatorProps {
  propertyPrice: number;
  listingType: "sale" | "rent";
}

function calcMonthlyPayment(principal: number, annualRate: number, termYears: number): number {
  if (annualRate === 0) return principal / (termYears * 12);
  const r = annualRate / 100 / 12;
  const n = termYears * 12;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function fmtUSD(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

export function MortgageCalculator({ propertyPrice, listingType }: MortgageCalculatorProps) {
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.8);
  const [term, setTerm] = useState(30);

  const downAmount = Math.round(propertyPrice * downPct / 100);
  const principal = propertyPrice - downAmount;

  const monthly = useMemo(() => calcMonthlyPayment(principal, rate, term), [principal, rate, term]);
  const totalPaid = monthly * term * 12;
  const totalInterest = totalPaid - principal;

  if (listingType === "rent") {
    const income = propertyPrice;
    const mortgage = calcMonthlyPayment(propertyPrice * 0.8, rate, term);
    const cashFlow = income - mortgage;
    return (
      <section className="mt-8" aria-labelledby="rent-calc-heading">
        <h2 id="rent-calc-heading" className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
          <Calculator size={20} className="text-primary" />
          Rental Affordability Check
        </h2>
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-primary/8 rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1 font-medium">Monthly Rent</p>
              <p className="text-2xl font-extrabold text-primary">{fmtUSD(income)}</p>
            </div>
            <div className="bg-muted rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1 font-medium">Recommended Income</p>
              <p className="text-2xl font-extrabold text-foreground">{fmtUSD(income * 3)}</p>
              <p className="text-xs text-muted-foreground">per month (30% rule)</p>
            </div>
          </div>
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
            <Info size={15} className="mt-0.5 flex-shrink-0 text-amber-600" />
            <p>A common guideline is rent shouldn't exceed 30% of your gross monthly income. An income of <strong>{fmtUSD(income * 3)}/mo</strong> or more is recommended.</p>
          </div>
        </div>
      </section>
    );
  }

  const downPresets = [5, 10, 20, 25];
  const termOptions = [10, 15, 20, 30];

  return (
    <section className="mt-8" aria-labelledby="mortgage-calc-heading">
      <h2 id="mortgage-calc-heading" className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
        <Calculator size={20} className="text-primary" />
        Mortgage Calculator
      </h2>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {/* Result strip */}
        <div className="bg-primary px-6 py-5 flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center justify-between">
          <div>
            <p className="text-white/70 text-xs font-medium mb-1">Estimated Monthly Payment</p>
            <motion.p
              key={monthly}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-extrabold text-white"
            >
              {fmtUSD(monthly)}
              <span className="text-base font-normal text-white/70">/month</span>
            </motion.p>
          </div>
          <div className="flex gap-5 sm:gap-8">
            <div>
              <p className="text-white/60 text-xs mb-0.5">Total Interest</p>
              <p className="text-white font-bold text-sm">{fmtUSD(totalInterest)}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs mb-0.5">Total Cost</p>
              <p className="text-white font-bold text-sm">{fmtUSD(totalPaid)}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Down payment */}
          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="down-pct" className="text-sm font-semibold text-foreground flex items-center gap-2">
                <TrendingDown size={15} className="text-primary" />
                Down Payment
              </label>
              <span className="text-sm font-bold text-primary">{downPct}% — {fmtUSD(downAmount)}</span>
            </div>
            <input
              id="down-pct"
              type="range"
              min={3}
              max={50}
              step={1}
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
              aria-label="Down payment percentage"
              aria-valuetext={`${downPct}% — ${fmtUSD(downAmount)}`}
            />
            <div className="flex gap-2 mt-2.5">
              {downPresets.map((p) => (
                <button
                  key={p}
                  onClick={() => setDownPct(p)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    downPct === p ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/40"
                  }`}
                  aria-label={`Set down payment to ${p}%`}
                >
                  {p}%
                </button>
              ))}
            </div>
          </div>

          {/* Interest rate */}
          <div>
            <div className="flex justify-between mb-2">
              <label htmlFor="interest-rate" className="text-sm font-semibold text-foreground">Interest Rate</label>
              <span className="text-sm font-bold text-primary">{rate.toFixed(1)}%</span>
            </div>
            <input
              id="interest-rate"
              type="range"
              min={2}
              max={12}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
              aria-label="Annual interest rate"
              aria-valuetext={`${rate.toFixed(1)} percent`}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>2%</span>
              <span className="text-xs text-muted-foreground">Current avg: ~6.8%</span>
              <span>12%</span>
            </div>
          </div>

          {/* Loan term */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">Loan Term</p>
            <div className="grid grid-cols-4 gap-2">
              {termOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => setTerm(t)}
                  className={`py-2.5 rounded-xl text-sm font-bold transition-all border-2 ${
                    term === t ? "bg-primary text-white border-primary" : "border-border text-foreground hover:border-primary/40"
                  }`}
                  aria-pressed={term === t}
                  aria-label={`${t} year loan term`}
                >
                  {t} yr
                </button>
              ))}
            </div>
          </div>

          {/* Summary breakdown */}
          <div className="border-t border-border pt-5 space-y-2.5">
            {[
              { label: "Property Price", value: fmtUSD(propertyPrice) },
              { label: `Down Payment (${downPct}%)`, value: `− ${fmtUSD(downAmount)}` },
              { label: "Loan Amount", value: fmtUSD(principal), bold: true },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{row.label}</span>
                <span className={row.bold ? "font-extrabold text-foreground" : "text-foreground"}>{row.value}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground bg-muted rounded-xl px-4 py-3 leading-relaxed">
            <Info size={11} className="inline mr-1.5" aria-hidden="true" />
            This is an estimate for planning purposes. Actual rates depend on your credit score, lender, and market conditions. Consult a mortgage advisor for personalised advice.
          </p>
        </div>
      </div>
    </section>
  );
}
