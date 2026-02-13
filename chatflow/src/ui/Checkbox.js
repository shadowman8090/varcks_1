import React from "react";
import { Check } from "lucide-react";

export function Checkbox({ checked, onCheckedChange, className = "", disabled = false }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => !disabled && onCheckedChange(!checked)}
      disabled={disabled}
      className={`peer h-4 w-4 shrink-0 rounded-sm border border-border shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? 'bg-primary text-primary-foreground' : 'bg-background'
      } ${className}`}
    >
      {checked && <Check className="h-3 w-3" />}
    </button>
  );
}
