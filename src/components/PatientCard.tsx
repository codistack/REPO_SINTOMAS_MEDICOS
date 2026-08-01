import React, { useState } from 'react';
import { User, Bed, AlertTriangle, Heart, Thermometer, ChevronDown, ChevronUp, RefreshCw, ShieldAlert } from 'lucide-react';
import { Patient } from '../types';

interface PatientCardProps {
  patient: Patient;
  onSwitchPatient?: () => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({
  patient,
  onSwitchPatient,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white border-b border-slate-200 shadow-xs sticky z-20 top-[61px] sm:top-[65px]">
      <div className="px-3.5 py-3 sm:px-4">
        {/* Main Fixed Row with Patient Name & Room / Bed Number */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Patient Avatar / Icon */}
            <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-2xs">
              <User className="w-6 h-6 stroke-[2.2]" />
            </div>

            <div className="min-w-0">
              {/* Patient Name */}
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug truncate">
                  {patient.name}
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                  {patient.age} años ({patient.gender})
                </span>
              </div>

              {/* Room & Bed Number - REQUIRED SPECIFICATION ITEM #2 */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 mt-0.5 flex-wrap">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900">
                  <Bed className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>
                    {patient.room} • {patient.bed}
                  </span>
                </div>

                <span className="text-slate-400 font-mono text-xs">{patient.nhc}</span>
              </div>
            </div>
          </div>

          {/* Controls: Expand details or Switch patient */}
          <div className="flex items-center gap-1 flex-shrink-0 pt-0.5">
            {onSwitchPatient && (
              <button
                type="button"
                onClick={onSwitchPatient}
                title="Seleccionar otro paciente de la planta"
                className="p-2 rounded-xl text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition-colors touch-manipulation flex items-center gap-1 text-xs font-semibold"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden xs:inline">Cambiar</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? 'Ocultar datos clínicos' : 'Ver datos clínicos'}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors touch-manipulation flex items-center justify-center"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Diagnosis & Allergies pill summary bar */}
        <div className="mt-2.5 flex items-center gap-2 text-xs flex-wrap">
          <div className="truncate max-w-full text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
            <span className="font-semibold text-slate-700">Diag: </span>
            <span>{patient.diagnosis}</span>
          </div>

          {patient.allergies.length > 0 && (
            <div className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 font-semibold">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
              <span>Alergias: {patient.allergies.join(', ')}</span>
            </div>
          )}
        </div>

        {/* Collapsible Expanded Clinical Info & Vitals */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-2 xs:grid-cols-4 gap-2 text-xs animate-fadeIn">
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Tensión Art.</span>
              <span className="font-bold text-slate-800 text-sm">{patient.vitals?.bp || '120/80'}</span>
            </div>
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold flex items-center gap-0.5">
                <Heart className="w-3 h-3 text-rose-500" /> Frec. Cardíaca
              </span>
              <span className="font-bold text-slate-800 text-sm">{patient.vitals?.hr} lpm</span>
            </div>
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold flex items-center gap-0.5">
                <Thermometer className="w-3 h-3 text-amber-500" /> Temperatura
              </span>
              <span className="font-bold text-slate-800 text-sm">{patient.vitals?.temp} °C</span>
            </div>
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Sat. Oxígeno</span>
              <span className="font-bold text-emerald-700 text-sm">{patient.vitals?.spo2}% SpO₂</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
