import React, { useState, useRef, useEffect } from "react";

export function DropdownMenu({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { isOpen, setIsOpen })
      )}
    </div>
  );
}

export function DropdownMenuTrigger({ children, isOpen, setIsOpen }) {
  return (
    <div onClick={() => setIsOpen(!isOpen)}>
      {children}
    </div>
  );
}

export function DropdownMenuContent({ children, isOpen, className = "" }) {
  return isOpen ? (
    <div className={`absolute right-0 mt-2 bg-popover border border-border rounded-md shadow-lg py-1 z-50 min-w-[160px] ${className}`}>
      {children}
    </div>
  ) : null;
}

export function DropdownMenuItem({ children, onClick, className = "" }) {
  return (
    <div 
      onClick={onClick}
      className={`px-4 py-2 text-sm hover:bg-accent cursor-pointer ${className}`}
    >
      {children}
    </div>
  );
}

export function DropdownMenuSeparator({ className = "" }) {
  return <div className={`h-px bg-border my-1 ${className}`} />;
}
