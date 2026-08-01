import React from 'react';
import { Save, CheckCircle, AlertCircle } from 'lucide-react';

interface FloatingSubmitButtonProps {
  selectedCount: number;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

export const FloatingSubmitButton: React.FC<FloatingSubmitButtonProps> = ({
  selectedCount,
  onSubmit,
  isSubmitting = false,
}) => {
  const isDisabled = selectedCount === 0 || isSubmitting;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3.5 sm:p-4 bg-white/90 backdrop-blur-md border-t border-slate-200/80 shadow-lg transition-all duration-200">
      <div className="max-w-md mx-auto w-full">
        <button
          type="button"
          onClick={onSubmit}
          disabled={isDisabled}
          id="btn-submit-symptoms"
          className={`
            w-full py-4 px-5 rounded-2xl font-bold text-base sm:text-lg text-white shadow-lg
            flex items-center justify-center gap-3 transition-all duration-200
            touch-manipulation select-none
            ${
              isDisabled
                ? 'bg-slate-300 text-slate-500 shadow-none cursor-not-allowed opacity-80'
                : 'bg-[#059669] hover:bg-[#047857] active:bg-[#03543f] active:scale-[0.99] shadow-emerald-900/20 cursor-pointer'
            }
          `}
          aria-label="Registrar Síntomas en Historia Clínica"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Guardando en Historia Clínica...</span>
            </>
          ) : (
            <>
              <Save className="w-6 h-6 stroke-[2.2] flex-shrink-0" />
              <span className="truncate">Registrar Síntomas en Historia Clínica</span>
              {selectedCount > 0 && (
                <span className="ml-auto px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs sm:text-sm font-extrabold flex-shrink-0">
                  {selectedCount}
                </span>
              )}
            </>
          )}
        </button>

        {/* Small hint label */}
        <div className="text-center mt-1.5 text-[11px] text-slate-500 font-medium flex items-center justify-center gap-1">
          {selectedCount === 0 ? (
            <>
              <AlertCircle className="w-3 h-3 text-amber-500" />
              <span>Selecciona al menos 1 síntoma arriba para habilitar el registro</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3 h-3 text-emerald-600" />
              <span>{selectedCount} síntoma(s) listo(s) con intensidad para el expediente digital</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
