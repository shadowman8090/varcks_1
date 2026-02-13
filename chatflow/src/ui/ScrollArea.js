import React from "react";

export function ScrollArea({ children, className = "", ...props }) {
  return (
    <div 
      className={`relative overflow-hidden ${className}`} 
      {...props}
    >
      <div className="h-full w-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
