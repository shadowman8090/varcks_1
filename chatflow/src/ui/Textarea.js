import React from "react";

export function Textarea({ 
  className = "", 
  placeholder,
  value,
  onChange,
  disabled = false,
  rows = 3,
  ...props 
}) {
  return (
    <textarea
      className={`flex min-h-[60px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      rows={rows}
      {...props}
    />
  );
}
