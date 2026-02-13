import React from "react";

export function Progress({ value = 0, max = 100, className = "" }) {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className={`relative h-2 w-full overflow-hidden rounded-full bg-muted ${className}`}>
      <div 
        className="h-full w-full flex-1 bg-primary transition-all duration-300"
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  );
}
