"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Input, Textarea } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Stepper } from "@/components/ui/Stepper";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";

type FieldErrors = Partial<Record<"name" | "phone" | "adults", string>>;

export function RSVPForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [guestNames, setGuestNames] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const totalGuests = attending === "yes" ? adults + children : 0;

  const additionalNameFields = useMemo(
    () => Math.max(0, totalGuests - 1),
    [totalGuests]
  );

  const updateGuestName = (index: number, value: string) => {
    setGuestNames((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your full name";
    if (!/^[0-9+\-\s()]{7,20}$/.test(phone.trim())) next.phone = "Please enter a valid phone number";
    if (attending === "yes" && adults + children < 1) next.adults = "Please add at least one guest";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerError(null);

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          attending,
          adults,
          children,
          guestNames: guestNames.slice(0, additionalNameFields),
          message,
          company,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setReferenceId(data.referenceId);
      setStatus("done");
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div
          key="confirmation"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 py-8 text-center"
        >
          <Monogram size={48} />
          <p className="font-display text-2xl italic text-ink">Thank you, {name.split(" ")[0]}</p>
          <p className="max-w-xs font-body text-sm text-ink-soft">
            {attending === "yes"
              ? `We've reserved ${totalGuests === 1 ? "a place for you" : `${totalGuests} places, including you`} at the reception. We look forward to celebrating with you.`
              : "Thank you for letting us know. We will keep you in our prayers."}
          </p>
          {referenceId && (
            <p className="font-body text-[11px] uppercase tracking-[0.15em] text-ink-soft/70">
              Reference {referenceId}
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form
          key="form"
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6"
        >
          <Input
            id="rsvp-name"
            label="Full Name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            required
          />
          <Input
            id="rsvp-phone"
            label="Phone Number"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={errors.phone}
            required
          />

          <SegmentedControl
            label="Will you be attending?"
            value={attending}
            onChange={(v) => setAttending(v as "yes" | "no")}
            options={[
              { value: "yes", label: "Joyfully Yes" },
              { value: "no", label: "Regretfully No" },
            ]}
          />

          {attending === "yes" && (
            <>
              <p className="-mb-2 font-body text-sm text-ink-soft">
                How many people are attending, <strong className="font-medium text-ink">including yourself</strong>?
              </p>
              <Stepper label="Adults (incl. you)" value={adults} onChange={setAdults} min={1} />
              <Stepper label="Children" value={children} onChange={setChildren} min={0} />

              <div className="flex items-center justify-between border-t border-ink/10 pt-4">
                <span className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                  Total, including you
                </span>
                <span className="font-display text-lg">{totalGuests}</span>
              </div>
              {errors.adults && (
                <p role="alert" className="-mt-4 text-xs text-red-800">
                  {errors.adults}
                </p>
              )}

              {additionalNameFields > 0 && (
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                    Additional Guest Names
                  </span>
                  {Array.from({ length: additionalNameFields }).map((_, i) => (
                    <Input
                      key={i}
                      id={`guest-${i}`}
                      label={`Guest ${i + 2}`}
                      value={guestNames[i] ?? ""}
                      onChange={(e) => updateGuestName(i, e.target.value)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          <Textarea
            id="rsvp-message"
            label="Message (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {/* honeypot — hidden from real guests, visible to bots that fill every field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          {serverError && (
            <p role="alert" className="text-sm text-red-800">
              {serverError}
            </p>
          )}

          <Button type="submit" disabled={status === "submitting"} className="mt-2">
            {status === "submitting" ? "Sending…" : "Confirm RSVP"}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
