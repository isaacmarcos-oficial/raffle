import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type ListFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  hint: string;
  error?: string;
  onChange: (value: string) => void;
};

export function ListField({ id, label, value, placeholder, hint, error, onChange }: ListFieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-forest">{label}</label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={6}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
        className="min-h-36 w-full resize-y rounded-2xl border border-input bg-white px-4 py-3 text-base leading-6 text-foreground shadow-xs outline-none transition placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 aria-invalid:border-destructive"
      />
      <p id={`${id}-hint`} className="text-xs leading-5 text-muted-foreground">{hint}</p>
      {error ? <p id={`${id}-error`} className="text-sm font-medium text-destructive">{error}</p> : null}
    </div>
  );
}

export type IntegerFieldProps = {
  id: string;
  label: string;
  value: string;
  min?: number;
  max?: number;
  hint?: string;
  error?: string;
  onChange: (value: string) => void;
};

export function IntegerField({ id, label, value, min, max, hint, error, onChange }: IntegerFieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-forest">{label}</label>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        step="1"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={[hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined}
        className="h-12 rounded-2xl bg-white px-4 text-base"
      />
      {hint ? <p id={`${id}-hint`} className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
      {error ? <p id={`${id}-error`} className="text-sm font-medium text-destructive">{error}</p> : null}
    </div>
  );
}

export function ActionButton({ animating, children }: { animating: boolean; children: string }) {
  return (
    <Button type="submit" size="lg" disabled={animating} className="h-12 w-full rounded-full bg-forest px-6 text-base font-bold text-white hover:bg-forest-deep sm:w-auto">
      {animating ? "Sorteando…" : children}
    </Button>
  );
}
