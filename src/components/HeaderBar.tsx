import React from 'react';
import { X, Activity, Wifi, Battery, FileText, UserCheck } from 'lucide-react';

interface HeaderBarProps {
  title?: string;
  onClose?: () => void;
  onOpenHistory?: () => void;
  onSwitchPatient?: () => void;
  savedLogsCount?: number;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title = "Registro Rápido de Síntomas",
  onClose,
  onOpenHistory,
  onSwitchPatient,
  savedLogsCount = 0,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-md border-b border-slate-800">
      {/* Handheld Device Status Strip */}
      <div className="bg-slate-950 px-4 py-1 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            HC-CONECTADA
          </span>
          <span className="text-slate-600">|</span>
          <span className="truncate max-w-[120px] sm:max-w-none">Planta 3ª - Unidad Hospitalización</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden xs:inline text-slate-400 font-mono">18:10</span>
          <Wifi className="w-3 h-3 text-emerald-400" />
          <div className="flex items-center gap-0.5 font-mono text-slate-300">
            <Battery className="w-3.5 h-3.5 text-emerald-400" />
            <span>94%</span>
          </div>
        </div>
      </div>

      {/* Primary Header Bar */}
      <div className="px-3.5 py-3 sm:px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-white truncate">
              {title}
            </h1>
            <p className="text-[11px] text-slate-300 truncate flex items-center gap-1">
              <span>Módulo de Enfermería</span>
              <span>•</span>
              <button
                type="button"
                onClick={onSwitchPatient}
                className="text-emerald-400 hover:underline font-medium inline-flex items-center gap-0.5"
              >
                <UserCheck className="w-3 h-3" />
                <span>Cambiar paciente</span>
              </button>
            </p>
          </div>
        </div>

        {/* Action Buttons: History and Close (X) */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              title="Ver registros anteriores de la Historia Clínica"
              className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors touch-manipulation flex items-center justify-center"
            >
              <FileText className="w-5 h-5 text-emerald-400" />
              {savedLogsCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.2 bg-emerald-500 text-slate-950 font-bold text-[10px] rounded-full border border-slate-900">
                  {savedLogsCount}
                </span>
              )}
            </button>
          )}

          {/* Close button (X) explicitly required in specification item #1 */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar registro rápido"
            title="Cerrar"
            id="btn-header-close"
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-rose-900/40 active:bg-rose-900/60 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-700/50 transition-colors touch-manipulation flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </header>
  );
};
