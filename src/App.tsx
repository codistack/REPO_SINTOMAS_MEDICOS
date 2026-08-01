import React, { useState } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { PatientCard } from './components/PatientCard';
import { SymptomList } from './components/SymptomList';
import { FloatingSubmitButton } from './components/FloatingSubmitButton';
import { ConfirmationModal } from './components/ConfirmationModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { PatientSwitchModal } from './components/PatientSwitchModal';
import { PATIENTS, SYMPTOMS_LIST } from './data/mockData';
import { Patient, Symptom, SymptomSelection, Intensity, RegisteredLog, SymptomCategory } from './types';
import { Smartphone, Monitor, Info, Check, RotateCcw } from 'lucide-react';

export default function App() {
  // State for active patient
  const [patientsList] = useState<Patient[]>(PATIENTS);
  const [currentPatient, setCurrentPatient] = useState<Patient>(PATIENTS[0]);

  // Symptoms list state (allows adding custom symptoms)
  const [symptoms, setSymptoms] = useState<Symptom[]>(SYMPTOMS_LIST);

  // Map of selected symptom ID to selection details (intensity, notes, timeframe)
  const [selections, setSelections] = useState<Map<string, SymptomSelection>>(new Map());

  // General nurse observation text
  const [generalObservation, setGeneralObservation] = useState('');

  // UI Modals and Drawers
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showClosedNotification, setShowClosedNotification] = useState(false);

  // Device view mode: 'handheld' (simulated medical touchscreen) vs 'responsive'
  const [deviceFrame, setDeviceFrame] = useState<'handheld' | 'responsive'>('handheld');

  // History of saved logs in EHR
  const [registeredLogs, setRegisteredLogs] = useState<RegisteredLog[]>([]);
  const [lastSubmittedLog, setLastSubmittedLog] = useState<RegisteredLog | null>(null);

  // Toggle symptom checkbox selection
  const handleToggleSymptom = (symptomId: string, isChecked: boolean) => {
    setSelections((prev) => {
      const next = new Map(prev);
      if (isChecked) {
        // Default intensity to 'Moderado' upon check
        next.set(symptomId, {
          symptomId,
          intensity: 'Moderado',
        });
      } else {
        next.delete(symptomId);
      }
      return next;
    });
  };

  // Change symptom intensity
  const handleIntensityChange = (symptomId: string, intensity: Intensity) => {
    setSelections((prev) => {
      const next = new Map(prev);
      const existing = next.get(symptomId);
      if (existing) {
        next.set(symptomId, { ...existing, intensity });
      }
      return next;
    });
  };

  // Change symptom notes
  const handleNotesChange = (symptomId: string, notes: string) => {
    setSelections((prev) => {
      const next = new Map(prev);
      const existing = next.get(symptomId);
      if (existing) {
        next.set(symptomId, { ...existing, notes });
      }
      return next;
    });
  };

  // Change symptom timeframe
  const handleTimeframeChange = (symptomId: string, timeframe: string) => {
    setSelections((prev) => {
      const next = new Map(prev);
      const existing = next.get(symptomId);
      if (existing) {
        next.set(symptomId, { ...existing, timeframe });
      }
      return next;
    });
  };

  // Clear all selections
  const handleClearAll = () => {
    setSelections(new Map());
    setGeneralObservation('');
  };

  // Add custom symptom
  const handleAddCustomSymptom = (name: string, category: SymptomCategory) => {
    const newId = `custom-${Date.now()}`;
    const newSym: Symptom = {
      id: newId,
      name,
      category,
      description: 'Síntoma no habitual registrado manualmente por enfermería',
      isCommon: false,
    };
    setSymptoms((prev) => [newSym, ...prev]);

    // Automatically check the newly created symptom
    setSelections((prev) => {
      const next = new Map(prev);
      next.set(newId, { symptomId: newId, intensity: 'Moderado' });
      return next;
    });
  };

  // Submit symptoms to Electronic Health Record (Historia Clínica)
  const handleSubmit = () => {
    if (selections.size === 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Map selections to log items
      const symptomsRecorded = Array.from(selections.values()).map((sel) => {
        const foundSymptom = symptoms.find((s) => s.id === sel.symptomId);
        return {
          symptomId: sel.symptomId,
          symptomName: foundSymptom?.name || 'Síntoma',
          intensity: sel.intensity,
          notes: sel.notes ? `${sel.timeframe ? `[${sel.timeframe}] ` : ''}${sel.notes}` : sel.timeframe,
        };
      });

      const newLog: RegisteredLog = {
        id: `log-${Date.now()}`,
        patientId: currentPatient.id,
        patientName: currentPatient.name,
        room: currentPatient.room,
        bed: currentPatient.bed,
        timestamp: new Date(),
        nurseName: currentPatient.attendingNurse || 'Enf. María Fernández',
        symptoms: symptomsRecorded,
        generalObservation: generalObservation.trim() || undefined,
      };

      setRegisteredLogs((prev) => [newLog, ...prev]);
      setLastSubmittedLog(newLog);
      setIsSubmitting(false);
      setIsConfirmationOpen(true);
    }, 600);
  };

  // Handle header close button (X)
  const handleClose = () => {
    setShowClosedNotification(true);
    setTimeout(() => setShowClosedNotification(false), 3500);
  };

  // Reset form after submission
  const handleStartNewRegistration = () => {
    setSelections(new Map());
    setGeneralObservation('');
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-800 flex flex-col items-center justify-start p-0 sm:p-4 md:p-6">
      {/* Top Device Bar Switcher (for desktop testing) */}
      <div className="w-full max-w-md mb-2 sm:mb-4 px-3 pt-2 sm:pt-0 flex items-center justify-between text-xs text-slate-300">
        <div className="flex items-center gap-1.5 font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Terminal Clínico Móvil</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => setDeviceFrame('handheld')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-colors ${
              deviceFrame === 'handheld' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Móvil Táctil</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceFrame('responsive')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold transition-colors ${
              deviceFrame === 'responsive' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Pantalla Completa</span>
          </button>
        </div>
      </div>

      {/* Main Container - Framed as Handheld PDA terminal or full responsive layout */}
      <main
        className={`
          w-full bg-slate-100 flex flex-col relative shadow-2xl overflow-hidden transition-all duration-300
          ${
            deviceFrame === 'handheld'
              ? 'max-w-md min-h-[100dvh] sm:min-h-[820px] sm:max-h-[900px] sm:rounded-[36px] sm:border-[8px] sm:border-slate-800 ring-1 ring-slate-700'
              : 'max-w-2xl min-h-[100dvh] sm:rounded-3xl sm:border border-slate-700'
          }
        `}
      >
        {/* Closed notification alert toast */}
        {showClosedNotification && (
          <div className="absolute top-16 left-4 right-4 z-50 bg-slate-900/95 text-white p-3.5 rounded-2xl border border-slate-700 shadow-xl flex items-center justify-between text-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Sesión activa en espera. No se han perdido tus cambios.</span>
            </div>
            <button
              type="button"
              onClick={() => setShowClosedNotification(false)}
              className="text-slate-400 hover:text-white font-bold ml-2"
            >
              ×
            </button>
          </div>
        )}

        {/* 1. Header Bar with Title "Registro Rápido de Síntomas" and Close (X) button */}
        <HeaderBar
          title="Registro Rápido de Síntomas"
          onClose={handleClose}
          onOpenHistory={() => setIsHistoryOpen(true)}
          onSwitchPatient={() => setIsPatientModalOpen(true)}
          savedLogsCount={registeredLogs.length}
        />

        {/* 2. Top Fixed Card with Patient Name & Bed / Room Number */}
        <PatientCard
          patient={currentPatient}
          onSwitchPatient={() => setIsPatientModalOpen(true)}
        />

        {/* 3 & 4. Vertical Scrollable Symptoms List with large touch checkboxes (min 48x48px) and horizontal intensity selectors */}
        <SymptomList
          symptoms={symptoms}
          selections={selections}
          onToggleSymptom={handleToggleSymptom}
          onIntensityChange={handleIntensityChange}
          onNotesChange={handleNotesChange}
          onTimeframeChange={handleTimeframeChange}
          onClearAll={handleClearAll}
          onAddCustomSymptom={handleAddCustomSymptom}
          generalObservation={generalObservation}
          onGeneralObservationChange={setGeneralObservation}
        />

        {/* 5. Fixed Full-Width Floating Bottom Button in Clinical Green (#059669) */}
        <FloatingSubmitButton
          selectedCount={selections.size}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      </main>

      {/* Confirmation Modal when symptoms are registered */}
      <ConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        registeredLog={lastSubmittedLog}
        patient={currentPatient}
        onStartNewRegistration={handleStartNewRegistration}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      {/* History Drawer to view previously saved logs */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        patient={currentPatient}
        logs={registeredLogs.filter((l) => l.patientId === currentPatient.id)}
        onClearHistory={() => setRegisteredLogs([])}
      />

      {/* Patient Switcher Modal */}
      <PatientSwitchModal
        isOpen={isPatientModalOpen}
        onClose={() => setIsPatientModalOpen(false)}
        patients={patientsList}
        selectedPatientId={currentPatient.id}
        onSelectPatient={(p) => {
          setCurrentPatient(p);
          handleClearAll();
        }}
      />
    </div>
  );
}
