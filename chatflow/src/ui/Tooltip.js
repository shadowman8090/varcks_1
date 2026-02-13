import React, { useState } from "react";

export function Tooltip({ children, content, side = "top" }) {
  const [isVisible, setIsVisible] = useState(false);

  const positions = {
    top: "bottom-full mb-2 left-1/2 transform -translate-x-1/2",
    bottom: "top-full mt-2 left-1/2 transform -translate-x-1/2",
    left: "right-full mr-2 top-1/2 transform -translate-y-1/2",
    right: "left-full ml-2 top-1/2 transform -translate-y-1/2"
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={`absolute z-50 px-2 py-1 text-xs text-popover-foreground bg-popover border border-border rounded whitespace-nowrap shadow-md ${positions[side]}`}>
          {content}
        </div>
      )}
    </div>
  );
}
