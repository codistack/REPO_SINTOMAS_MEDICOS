import React from 'react';
import { X, UserCheck, Bed, ShieldAlert } from 'lucide-react';
import { Patient } from '../types';

interface PatientSwitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  patients: Patient[];
  selectedPatientId: string;
  onSelectPatient: (patient: Patient) => void;
}

export const PatientSwitchModal: React.FC<PatientSwitchModalProps> = ({
  isOpen,
  onClose,
  patients,
  selectedPatientId,
  onSelectPatient,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold">Seleccionar Paciente de Planta</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 bg-slate-50 flex-1">
          <p className="text-xs text-slate-500 font-medium">
            Selecciona el paciente al que realizarás el registro rápido de síntomas en su historia clínica:
          </p>

          {patients.map((patient) => {
            const isCurrent = patient.id === selectedPatientId;
            return (
              <div
                key={patient.id}
                onClick={() => {
                  onSelectPatient(patient);
                  onClose();
                }}
                className={`
                  p-4 rounded-2xl border cursor-pointer transition-all duration-150 touch-manipulation select-none
                  ${
                    isCurrent
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-100/60'
                  }
                `}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{patient.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold mt-0.5">
                      <span className="flex items-center gap-1 bg-emerald-100 px-2 py-0.5 rounded-md">
                        <Bed className="w-3.5 h-3.5 text-emerald-700" />
                        {patient.room} • {patient.bed}
                      </span>
                      <span className="text-slate-500 font-mono">{patient.nhc}</span>
                    </div>
                  </div>

                  {isCurrent && (
                    <span className="px-2.5 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg">
                      Activo
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 mt-2 line-clamp-1">
                  <span className="font-semibold text-slate-700">Diag:</span> {patient.diagnosis}
                </p>

                {patient.allergies.length > 0 && (
                  <p className="text-[11px] text-rose-700 font-semibold mt-1 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                    Alergias: {patient.allergies.join(', ')}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-3 bg-white border-t border-slate-200 text-right">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-4 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};
