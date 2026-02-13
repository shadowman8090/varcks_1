import React, { useState, useRef, useEffect } from "react";

export function Popover({ children, open, onOpenChange }) {
  const popoverRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        if (onOpenChange) onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onOpenChange]);

  return (
    <div className="relative inline-block" ref={popoverRef}>
      {children}
    </div>
  );
}

export function PopoverTrigger({ children, asChild, onClick, ...props }) {
  return (
    <div onClick={onClick} {...props}>
      {children}
    </div>
  );
}

export function PopoverContent({ children, className = "", align = "center", open }) {
  if (!open) return null;
  
  const alignClasses = {
    start: "left-0",
    center: "left-1/2 transform -translate-x-1/2",
    end: "right-0"
  };

  return (
    <div className={`absolute z-50 mt-2 bg-popover border border-border rounded-md shadow-lg p-4 ${alignClasses[align]} ${className}`}>
      {children}
    </div>
  );
}
