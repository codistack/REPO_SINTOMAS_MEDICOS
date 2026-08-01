import React from 'react';
import { X, Clock, FileText, User, Calendar, Trash2 } from 'lucide-react';
import { RegisteredLog, Patient } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  patient: Patient;
  logs: RegisteredLog[];
  onClearHistory?: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  patient,
  logs,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              <span>Historial de Síntomas - HC</span>
            </h2>
            <p className="text-xs text-slate-400">
              {patient.name} ({patient.room} • {patient.bed})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
          {logs.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-2">
              <Clock className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-600">
                No hay registros previos en esta sesión
              </p>
              <p className="text-xs text-slate-400">
                Al guardar síntomas mediante el botón inferior, aparecerán consignados aquí con fecha y hora.
              </p>
            </div>
          ) : (
            logs.map((log) => {
              const formattedDate = new Date(log.timestamp).toLocaleString('es-ES', {
                dateStyle: 'medium',
                timeStyle: 'short',
              });

              return (
                <div key={log.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
                    <span className="font-mono font-bold text-slate-700 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {formattedDate}
                    </span>
                    <span className="text-[11px] text-slate-400">Reg: {log.nurseName}</span>
                  </div>

                  <div className="space-y-1.5">
                    {log.symptoms.map((s) => (
                      <div key={s.symptomId} className="flex items-start justify-between text-xs gap-2">
                        <div>
                          <span className="font-bold text-slate-800">{s.symptomName}</span>
                          {s.notes && <p className="text-[11px] text-slate-500 italic">"{s.notes}"</p>}
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-md font-bold text-[11px] ${
                            s.intensity === 'Leve'
                              ? 'bg-emerald-100 text-emerald-800'
                              : s.intensity === 'Moderado'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {s.intensity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {log.generalObservation && (
                    <div className="bg-slate-50 p-2 rounded-lg text-xs text-slate-600 border border-slate-200">
                      <span className="font-semibold block text-[11px] text-slate-700">Nota:</span>
                      {log.generalObservation}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          {logs.length > 0 && onClearHistory && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1 p-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Limpiar historial</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto py-2 px-4 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
