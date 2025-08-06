import React from 'react';
import { cn } from '@/lib/utils';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
  className?: string;
}

export function ToggleSwitch({ checked, onChange, label, className }: ToggleSwitchProps) {
  return (
    <div className={cn("flex items-center space-x-3", className)}>
      {label && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={cn(
          "group relative inline-flex h-7 w-12 items-center rounded-full border-2 border-transparent transition-all duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 transform hover:scale-105",
          checked 
            ? "bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 shadow-lg shadow-blue-400/20 dark:shadow-blue-500/20" 
            : "bg-gray-300 dark:bg-gray-600 shadow-md shadow-gray-400/20 dark:shadow-gray-600/20"
        )}
      >
        {/* Background glow effect */}
        <span className={cn(
          "absolute inset-0 rounded-full opacity-50 blur-sm transition-all duration-500",
          checked 
            ? "bg-gradient-to-r from-blue-300 to-blue-400" 
            : "bg-transparent"
        )} />
        
        {/* Toggle knob */}
        <span
          className={cn(
            "relative inline-block h-5 w-5 transform rounded-full bg-white transition-all duration-500 ease-in-out shadow-lg ring-0 group-hover:shadow-xl",
            checked 
              ? "translate-x-6 shadow-blue-200 dark:shadow-blue-900" 
              : "translate-x-1 shadow-gray-300 dark:shadow-gray-600"
          )}
        >
          {/* Inner gradient */}
          <span className={cn(
            "absolute inset-0.5 rounded-full transition-all duration-300",
            checked
              ? "bg-gradient-to-br from-blue-50 to-blue-100"
              : "bg-gradient-to-br from-gray-50 to-gray-100"
          )} />
          
          {/* Icon indicators */}
          <span className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-300",
            checked ? "opacity-0 rotate-180 scale-0" : "opacity-100 rotate-0 scale-100"
          )}>
            <div className="h-2 w-2 rounded-full bg-gray-400" />
          </span>
          <span className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-300",
            checked ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-0"
          )}>
            <svg className="h-3 w-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </span>
        </span>
      </button>
    </div>
  );
}
