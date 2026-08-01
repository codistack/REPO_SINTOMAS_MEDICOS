import React, { useState } from 'react';
import { Check, MessageSquare, Clock } from 'lucide-react';
import { Symptom, Intensity, SymptomSelection } from '../types';
import { IntensitySelector } from './IntensitySelector';

interface SymptomItemProps {
  symptom: Symptom;
  selection?: SymptomSelection;
  onToggle: (symptomId: string, isChecked: boolean) => void;
  onIntensityChange: (symptomId: string, intensity: Intensity) => void;
  onNotesChange: (symptomId: string, notes: string) => void;
  onTimeframeChange?: (symptomId: string, timeframe: string) => void;
}

const TIMEFRAMES = ['Reciente (<2h)', 'Desde hoy', 'Continuo (24h+)', 'Intermitente'];

export const SymptomItem: React.FC<SymptomItemProps> = ({
  symptom,
  selection,
  onToggle,
  onIntensityChange,
  onNotesChange,
  onTimeframeChange,
}) => {
  const isChecked = !!selection;
  const [showNoteInput, setShowNoteInput] = useState(false);

  return (
    <div
      className={`
        rounded-2xl transition-all duration-200 border bg-white overflow-hidden shadow-xs
        ${
          isChecked
            ? 'border-emerald-500 bg-emerald-50/20 ring-2 ring-emerald-500/20'
            : 'border-slate-200 hover:border-slate-300'
        }
      `}
    >
      {/* Main Touch Row - Checkbox + Label */}
      <div
        onClick={() => onToggle(symptom.id, !isChecked)}
        className="p-3.5 sm:p-4 flex items-start gap-3.5 cursor-pointer touch-manipulation select-none"
      >
        {/* Large Tactile Checkbox: minimum 48x48 px touch hit area */}
        <div className="flex-shrink-0 flex items-center justify-center pt-0.5">
          <div
            id={`checkbox-container-${symptom.id}`}
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-150
              border-2 touch-manipulation
              ${
                isChecked
                  ? 'bg-[#059669] border-[#059669] text-white shadow-md scale-105'
                  : 'bg-slate-50 border-slate-300 text-transparent hover:border-slate-400 hover:bg-slate-100'
              }
            `}
            role="checkbox"
            aria-checked={isChecked}
            aria-label={`Seleccionar síntoma ${symptom.name}`}
          >
            <Check className={`w-7 h-7 stroke-[3] transition-transform ${isChecked ? 'scale-100' : 'scale-75'}`} />
          </div>
        </div>

        {/* Symptom Info */}
        <div className="flex-1 min-w-0 pr-1">
          <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
            <h3 className={`text-base sm:text-lg font-bold leading-snug ${isChecked ? 'text-slate-900' : 'text-slate-800'}`}>
              {symptom.name}
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
              {symptom.category}
            </span>
          </div>

          {symptom.description && (
            <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-normal">
              {symptom.description}
            </p>
          )}

          {/* Quick Indicator Badge when checked */}
          {isChecked && (
            <div className="mt-2 flex items-center gap-2 text-xs font-medium text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Seleccionado para registro</span>
            </div>
          )}
        </div>
      </div>

      {/* Expanded Controls when Checked */}
      {isChecked && (
        <div className="px-3.5 pb-3.5 pt-1 sm:px-4 sm:pb-4 border-t border-emerald-100 bg-emerald-50/40 space-y-3 animate-fadeIn">
          {/* Intensity Picker */}
          <IntensitySelector
            selectedIntensity={selection?.intensity || 'Moderado'}
            onChange={(newIntensity) => onIntensityChange(symptom.id, newIntensity)}
          />

          {/* Optional Quick Timeframe / Onset selector */}
          <div className="pt-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Evolución / Inicio</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TIMEFRAMES.map((tf) => {
                const isTfSelected = selection?.timeframe === tf;
                return (
                  <button
                    key={tf}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onTimeframeChange?.(symptom.id, isTfSelected ? '' : tf);
                    }}
                    className={`
                      px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors touch-manipulation
                      ${
                        isTfSelected
                          ? 'bg-emerald-700 text-white border-emerald-700 font-semibold'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }
                    `}
                  >
                    {tf}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes Toggle & Input */}
          <div className="pt-1">
            {!showNoteInput && !selection?.notes ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNoteInput(true);
                }}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 py-1 hover:underline touch-manipulation"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>+ Agregar nota aclaratoria del síntoma</span>
              </button>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    Observación sobre {symptom.name}:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNoteInput(false);
                      onNotesChange(symptom.id, '');
                    }}
                    className="text-slate-400 hover:text-slate-600 text-xs"
                  >
                    Borrar
                  </button>
                </div>
                <textarea
                  id={`symptom-notes-${symptom.id}`}
                  rows={2}
                  value={selection?.notes || ''}
                  onChange={(e) => onNotesChange(symptom.id, e.target.value)}
                  placeholder="Ej. Refiere dolor punzante tras ingesta de líquidos, no irradia..."
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
