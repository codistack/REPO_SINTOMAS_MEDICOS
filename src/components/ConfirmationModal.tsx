import React from 'react';
import { CheckCircle2, X, FileCheck, User, Calendar, Clock, ArrowRight, Printer } from 'lucide-react';
import { Patient, RegisteredLog } from '../types';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  registeredLog: RegisteredLog | null;
  patient: Patient;
  onStartNewRegistration: () => void;
  onOpenHistory: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  registeredLog,
  patient,
  onStartNewRegistration,
  onOpenHistory,
}) => {
  if (!isOpen || !registeredLog) return null;

  const formattedTime = new Date(registeredLog.timestamp).toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const formattedDate = new Date(registeredLog.timestamp).toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/75 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Banner Header */}
        <div className="bg-[#059669] text-white p-5 text-center relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 border border-white/30">
            <CheckCircle2 className="w-9 h-9 text-white stroke-[2.5]" />
          </div>
          <h2 className="text-xl font-bold">¡Registro Exitoso!</h2>
          <p className="text-xs text-emerald-100 mt-1">
            Los síntomas han sido archivados en la Historia Clínica
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs sm:text-sm">
          {/* Patient Card Summary */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 text-base flex items-center gap-1.5">
                <User className="w-4 h-4 text-emerald-600" />
                {registeredLog.patientName}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs">
                {registeredLog.room} - {registeredLog.bed}
              </span>
            </div>
            <div className="text-slate-500 flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1 font-mono font-semibold text-slate-700">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formattedTime}
              </span>
            </div>
          </div>

          {/* Symptoms List Recorded */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Síntomas Registrados ({registeredLog.symptoms.length})
            </h3>
            <div className="space-y-2">
              {registeredLog.symptoms.map((item) => (
                <div
                  key={item.symptomId}
                  className="p-3 bg-white rounded-xl border border-slate-200 flex items-start justify-between gap-2"
                >
                  <div>
                    <span className="font-bold text-slate-800 block">{item.symptomName}</span>
                    {item.notes && (
                      <p className="text-xs text-slate-500 italic mt-0.5">"{item.notes}"</p>
                    )}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-bold text-xs flex-shrink-0 ${
                      item.intensity === 'Leve'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.intensity === 'Moderado'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {item.intensity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {registeredLog.generalObservation && (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
              <span className="font-bold block mb-0.5">Observación General:</span>
              <span>{registeredLog.generalObservation}</span>
            </div>
          )}

          {/* Electronic Signature / Nurse ID */}
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Firma enfermería:</span>
            <span className="font-semibold text-slate-700">{registeredLog.nurseName}</span>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartNewRegistration();
            }}
            className="w-full py-3 px-4 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>Realizar otro registro</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenHistory();
              }}
              className="py-2.5 px-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold rounded-xl flex items-center justify-center gap-1.5"
            >
              <FileCheck className="w-4 h-4 text-emerald-600" />
              <span>Ver Historial HC</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="py-2.5 px-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold rounded-xl flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Imprimir Ficha</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
