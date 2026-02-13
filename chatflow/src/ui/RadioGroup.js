import React from "react";

export function RadioGroup({ children, value, onValueChange, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { 
          groupValue: value, 
          onGroupValueChange: onValueChange 
        })
      )}
    </div>
  );
}

export function RadioGroupItem({ value, id, groupValue, onGroupValueChange, className = "" }) {
  const isChecked = groupValue === value;
  
  return (
    <button
      type="button"
      id={id}
      role="radio"
      aria-checked={isChecked}
      onClick={() => onGroupValueChange(value)}
      className={`aspect-square h-4 w-4 rounded-full border border-border text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${
        isChecked ? 'bg-primary' : 'bg-background'
      } ${className}`}
    >
      {isChecked && (
        <div className="flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-background" />
        </div>
      )}
    </button>
  );
}
