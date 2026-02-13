import React from "react";

export function Input({ 
  className = "", 
  type = "text",
  placeholder,
  value,
  onChange,
  onKeyPress,
  onFocus,
  disabled = false,
  ...props 
}) {
  return (
    <input
      type={type}
      className={`flex h-9 w-full rounded-md border border-border bg-input-background px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      onFocus={onFocus}
      disabled={disabled}
      {...props}
    />
  );
}
