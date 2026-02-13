import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export function Select({ options = [], value, onChange, placeholder = "Select...", className = "" }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const handleToggle = () => setIsOpen((v) => !v);

  const handleSelect = (newValue) => {
    onChange(newValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={`relative ${className}`} ref={selectRef}>
      {/* Trigger */}
      <button
        type="button"
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex h-9 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="block truncate">{selectedOption?.label || placeholder}</span>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </button>

      {/* Dropdown content */}
      {isOpen && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-auto rounded-md border border-gray-300 bg-white py-1 text-gray-900 shadow-lg focus:outline-none sm:text-sm"
        >
          {options.map(({ value: optValue, label }) => {
            const isSelected = optValue === value;
            return (
              <li
                key={optValue}
                role="option"
                aria-selected={isSelected}
                tabIndex={0}
                onClick={() => handleSelect(optValue)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(optValue);
                  }
                }}
                className={`cursor-pointer select-none py-2 px-3 text-sm ${
                  isSelected ? "font-semibold bg-blue-100" : "hover:bg-blue-100 focus:bg-blue-100"
                }`}
              >
                {label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
