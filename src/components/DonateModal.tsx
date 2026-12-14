import { useState, type FormEvent } from "react";
import { CheckCircle2, Smartphone, CreditCard, X } from "lucide-react";

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
}

const presetAmountsGHS = [25, 50, 120, 300];
const presetAmountsUSD = [10, 25, 50, 100];

export function DonateModal({ open, onClose }: DonateModalProps) {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [currency, setCurrency] = useState<"GHS" | "USD">("GHS");
  const [amount, setAmount] = useState<number>(50);
  const [method, setMethod] = useState<"momo" | "card">("momo");
  const [network, setNetwork] = useState<"MTN MoMo" | "Telecel Cash" | "AT Money">("MTN MoMo");
  const [done, setDone] = useState(false);

  if (!open) return null;

  const presets = currency === "GHS" ? presetAmountsGHS : presetAmountsUSD;
  const symbol = currency === "GHS" ? "₵" : "$";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  function handleResetAndClose() {
    setDone(false);
    onClose();
  }

  const freqOptions = [
    { id: "once", label: "One-time" },
    { id: "monthly", label: "Give Monthly" },
  ] as const;

  const currOptions = ["GHS", "USD"] as const;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-[2rem] bg-surface p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 rounded-full p-2 text-text-muted hover:bg-surface-muted hover:text-text transition-colors"
          aria-label="Close donation modal"
        >
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-8 text-center fade-in">
            <div className="mx-auto h-16 w-16 rounded-full bg-success-light flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
            <h3
              id="donate-modal-title"
              className="font-display text-2xl font-bold text-text"
            >
              Thank You for Your Kindness!
            </h3>
            <p className="mt-3 text-sm text-text-muted max-w-xs mx-auto">
              Your {frequency === "monthly" ? "monthly" : "one-time"} pledge of{" "}
              <span className="font-semibold text-text">
                {symbol}
                {amount}
                {frequency === "monthly" ? "/mo" : ""}
              </span>
              via{" "}
              <span className="font-semibold text-text">
                {method === "momo" ? network : "Card"}
              </span>
              helps fund hot meals and youth outreach in Ghana.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-8 w-full rounded-xl bg-success py-3.5 text-sm font-semibold text-white hover:bg-success/90 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-success">
                Street Kindness Ghana
              </p>
              <h3 id="donate-modal-title" className="font-display text-2xl font-bold text-text">
                Make a Donation
              </h3>
            </div>

            <div className="flex rounded-xl bg-surface-muted p-1">
              {freqOptions.map((freq) => (
                <button
                  key={freq.id}
                  type="button"
                  onClick={() => setFrequency(freq.id)}
                  className={`flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    frequency === freq.id
                      ? "bg-surface text-text shadow-sm"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {freq.label}
                </button>
              ))}
            </div>

            <div className="flex rounded-xl bg-surface-muted p-1">
              {currOptions.map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => {
                    setCurrency(curr);
                    setAmount(curr === "GHS" ? 50 : 25);
                  }}
                  className={`flex-1 cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    currency === curr
                      ? "bg-surface text-text shadow-sm"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {curr === "GHS" ? "Ghana Cedis" : "US Dollars"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {presets.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`cursor-pointer rounded-xl border py-2.5 text-sm font-semibold transition-colors ${
                    amount === val
                      ? "border-brand bg-brand-light text-brand"
                      : "border-border text-text-muted hover:border-brand"
                  }`}
                >
                  {symbol}{val}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMethod("momo")}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold ${
                  method === "momo"
                    ? "border-brand bg-brand-light text-brand"
                    : "border-border text-text-muted hover:border-brand"
                }`}
              >
                <Smartphone className="h-4 w-4" />
                Mobile Money
              </button>
              <button
                type="button"
                onClick={() => setMethod("card")}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold ${
                  method === "card"
                    ? "border-brand bg-brand-light text-brand"
                    : "border-border text-text-muted hover:border-brand"
                }`}
              >
                <CreditCard className="h-4 w-4" />
                Debit / Credit Card
              </button>
            </div>

            {method === "momo" && (
              <div className="space-y-2">
                <label htmlFor="momo-network" className="label-field">
                  Select Network
                </label>
                <select
                  id="momo-network"
                  value={network}
                  onChange={(e) =>
                    setNetwork(
                      e.target.value as "MTN MoMo" | "Telecel Cash" | "AT Money"
                    )
                  }
                  className="select-field"
                >
                  <option value="MTN MoMo">MTN MoMo</option>
                  <option value="Telecel Cash">Telecel Cash</option>
                  <option value="AT Money">AT Money</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              className="mt-1 w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-text shadow-sm transition-all hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Give {symbol}{amount}
              {frequency === "monthly" ? "/month" : ""} Now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
