import { useState, useEffect } from "react";
import { validateLicense, getStoredLicense, storeLicense } from "@/lib/license";
import { ShieldCheck, Lock, Phone, Globe, AlertCircle, Loader2 } from "lucide-react";

interface LicenseGateProps {
  children: React.ReactNode;
}

export function LicenseGate({ children }: LicenseGateProps) {
  const [status, setStatus] = useState<"checking" | "unlocked" | "locked">("checking");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function check() {
      const stored = getStoredLicense();
      if (stored) {
        const valid = await validateLicense(stored);
        setStatus(valid ? "unlocked" : "locked");
      } else {
        setStatus("locked");
      }
    }
    check();
  }, []);

  const handleActivate = async () => {
    setError("");
    setLoading(true);
    try {
      const valid = await validateLicense(input.trim());
      if (valid) {
        storeLicense(input.trim().toUpperCase());
        setStatus("unlocked");
      } else {
        setError("Invalid license key. Please contact FoobarDigital.");
      }
    } catch {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--app-bg)" }}>
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (status === "unlocked") {
    return <>{children}</>;
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "var(--app-bg)", color: "var(--text-primary)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-8 space-y-6"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--divider)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)"
        }}
      >
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Lock className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground">K9 HMS</h1>
          <p className="text-sm text-muted-foreground">VIP Dog Record Management System</p>
          <div
            className="mt-2 px-4 py-2 rounded-lg text-xs text-amber-500 flex items-center gap-2 justify-center"
            style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}
          >
            <ShieldCheck className="w-4 h-4 flex-shrink-0" />
            Licensed Software — Activation Required
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-muted-foreground block">
            Enter License Key
          </label>
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleActivate()}
            placeholder="FBHMS-XXXXXXXXXX-XXXXX"
            className="w-full px-4 py-3 rounded-lg text-sm font-mono tracking-widest outline-none transition-all"
            style={{
              background: "var(--surface-subtle)",
              border: `1px solid ${error ? "rgba(239,68,68,0.5)" : "var(--divider)"}`,
              color: "var(--text-primary)",
            }}
          />

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-400">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={handleActivate}
            disabled={loading || !input.trim()}
            className="w-full py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "var(--primary)",
              color: "white",
            }}
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</>
            ) : (
              <><ShieldCheck className="w-4 h-4" /> Activate</>
            )}
          </button>
        </div>

        <div
          className="pt-4 space-y-2 text-center"
          style={{ borderTop: "1px solid var(--divider)" }}
        >
          <p className="text-xs text-muted-foreground font-medium">Need a license key?</p>
          <p className="text-xs text-muted-foreground">
            Contact{" "}
            <span className="font-semibold" style={{ color: "var(--text-primary)" }}>FoobarDigital</span>
          </p>
          <div className="flex items-center justify-center gap-4 text-xs">
            <a
              href="tel:03156303830"
              className="flex items-center gap-1 text-primary hover:underline"
            >
              <Phone className="w-3 h-3" />
              03156303830
            </a>
            <a
              href="https://foobardigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary hover:underline"
            >
              <Globe className="w-3 h-3" />
              foobardigital.com
            </a>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted-foreground text-center">
        Developed & maintained by{" "}
        <span className="font-semibold">FoobarDigital</span>{" "}
        — Pakistan's trusted partner in web & app development, HMS, and POS solutions.
      </p>
    </div>
  );
}
