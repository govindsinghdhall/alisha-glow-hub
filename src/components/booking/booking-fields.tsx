import { serviceCategories, servicesByCategory, TIME_SLOTS } from "@/lib/services";
import { formatLongDate } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function StepHeading({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-sm text-gold">
        {step}
      </span>
      <div>
        <span className="block text-[0.6rem] tracking-[0.28em] text-muted-foreground uppercase">
          Step {step}
        </span>
        <h2 className="text-xl text-foreground">{title}</h2>
      </div>
    </div>
  );
}

export function ServiceSelector({
  value,
  onChange,
  id,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  id: string;
  error?: string | undefined;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-foreground">
        Service <span className="text-gold">*</span>
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground"
        aria-invalid={Boolean(error)}
      >
        <option value="">Choose a service</option>
        {serviceCategories.map((cat) => (
          <optgroup key={cat} label={cat}>
            {servicesByCategory(cat).map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function DateSelector({
  value,
  onChange,
  id,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  id: string;
  error?: string | undefined;
}) {
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-foreground">
        Date <span className="text-gold">*</span>
      </label>
      <input
        id={id}
        type="date"
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground [color-scheme:dark]"
        aria-invalid={Boolean(error)}
      />
      {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function TimeSlotSelector({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm text-foreground">
        Preferred Time <span className="text-gold">*</span>
      </legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {TIME_SLOTS.map((slot) => (
          <button
            key={slot}
            type="button"
            onClick={() => onChange(slot)}
            aria-pressed={value === slot}
            className={cn(
              "rounded-xl border px-2 py-3 text-sm transition-colors",
              value === slot
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-border text-muted-foreground hover:border-gold/60 hover:text-foreground",
            )}
          >
            {slot}
          </button>
        ))}
      </div>
      {error ? <p className="mt-2 text-xs text-destructive">{error}</p> : null}
    </fieldset>
  );
}

export function BookingSummary({
  service,
  date,
  time,
}: {
  service: string;
  date: string;
  time: string;
}) {
  if (!service && !date && !time) return null;
  return (
    <div className="rounded-2xl border border-gold/40 bg-gold/5 p-6">
      <span className="label-caps">Your Appointment</span>
      <p className="mt-4 font-[family-name:var(--font-display)] text-2xl text-gold-light">
        {service || "Service not selected"}
      </p>
      <p className="mt-2 text-sm text-foreground">
        {date ? formatLongDate(date) : "Date not selected"}
      </p>
      <p className="mt-1 text-lg text-gold">{time || "Time not selected"}</p>
    </div>
  );
}
