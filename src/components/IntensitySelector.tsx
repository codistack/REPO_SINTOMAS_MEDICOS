import React from 'react';
import { Intensity } from '../types';

interface IntensitySelectorProps {
  selectedIntensity: Intensity;
  onChange: (intensity: Intensity) => void;
  disabled?: boolean;
}

const INTENSITY_OPTIONS: { value: Intensity; label: string; activeClass: string; dotClass: string }[] = [
  {
    value: 'Leve',
    label: 'Leve',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-sm font-semibold',
    dotClass: 'bg-emerald-500',
  },
  {
    value: 'Moderado',
    label: 'Moderado',
    activeClass: 'bg-amber-500 text-white border-amber-500 shadow-sm font-semibold',
    dotClass: 'bg-amber-500',
  },
  {
    value: 'Severo',
    label: 'Severo',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-sm font-semibold',
    dotClass: 'bg-rose-600',
  },
];

export const IntensitySelector: React.FC<IntensitySelectorProps> = ({
  selectedIntensity,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Intensidad del síntoma
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            selectedIntensity === 'Leve'
              ? 'bg-emerald-100 text-emerald-800'
              : selectedIntensity === 'Moderado'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-rose-100 text-rose-800'
          }`}
        >
          {selectedIntensity}
        </span>
      </div>

      {/* Horizontal Radio Button Group */}
      <div
        className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200"
        role="radiogroup"
        aria-label="Selección de intensidad"
      >
        {INTENSITY_OPTIONS.map((option) => {
          const isSelected = selectedIntensity === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange(option.value)}
              className={`
                min-h-[44px] py-2 px-3 rounded-lg text-sm transition-all duration-150 flex items-center justify-center gap-1.5
                touch-manipulation select-none active:scale-95
                ${
                  isSelected
                    ? option.activeClass
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isSelected ? 'bg-white' : option.dotClass
                }`}
              />
              <span className="truncate">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
