export type Intensity = 'Leve' | 'Moderado' | 'Severo';

export type SymptomCategory = 
  | 'Todos'
  | 'Frecuentes'
  | 'Dolor'
  | 'Respiratorio'
  | 'Digestivo'
  | 'Neurológico'
  | 'General';

export interface Symptom {
  id: string;
  name: string;
  category: SymptomCategory;
  description?: string;
  isCommon?: boolean;
}

export interface SymptomSelection {
  symptomId: string;
  intensity: Intensity;
  notes?: string;
  timeframe?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Otro';
  room: string;
  bed: string;
  nhc: string; // Número de Historia Clínica
  diagnosis: string;
  allergies: string[];
  vitals?: {
    bp: string;      // p.ej., "120/80"
    hr: number;      // p.ej., 74 lpm
    temp: number;    // p.ej., 36.6 °C
    spo2: number;    // p.ej., 98%
  };
  attendingNurse?: string;
}

export interface RegisteredLog {
  id: string;
  patientId: string;
  patientName: string;
  room: string;
  bed: string;
  timestamp: Date;
  nurseName: string;
  symptoms: {
    symptomId: string;
    symptomName: string;
    intensity: Intensity;
    notes?: string;
  }[];
  generalObservation?: string;
}
