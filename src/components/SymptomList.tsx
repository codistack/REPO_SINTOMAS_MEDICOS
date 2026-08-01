import React, { useState } from 'react';
import { Search, Plus, RotateCcw, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { Symptom, SymptomCategory, Intensity, SymptomSelection } from '../types';
import { SymptomItem } from './SymptomItem';

interface SymptomListProps {
  symptoms: Symptom[];
  selections: Map<string, SymptomSelection>;
  onToggleSymptom: (symptomId: string, isChecked: boolean) => void;
  onIntensityChange: (symptomId: string, intensity: Intensity) => void;
  onNotesChange: (symptomId: string, notes: string) => void;
  onTimeframeChange: (symptomId: string, timeframe: string) => void;
  onClearAll: () => void;
  onAddCustomSymptom?: (name: string, category: SymptomCategory) => void;
  generalObservation: string;
  onGeneralObservationChange: (text: string) => void;
}

const CATEGORIES: SymptomCategory[] = [
  'Todos',
  'Frecuentes',
  'Dolor',
  'Respiratorio',
  'Digestivo',
  'Neurológico',
  'General',
];

export const SymptomList: React.FC<SymptomListProps> = ({
  symptoms,
  selections,
  onToggleSymptom,
  onIntensityChange,
  onNotesChange,
  onTimeframeChange,
  onClearAll,
  onAddCustomSymptom,
  generalObservation,
  onGeneralObservationChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SymptomCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [customName, setCustomName] = useState('');
  const [showAddCustom, setShowAddCustom] = useState(false);

  // Filter symptoms
  const filteredSymptoms = symptoms.filter((sym) => {
    // Search query match
    const matchesSearch =
      sym.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (sym.description && sym.description.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    // Category match
    if (selectedCategory === 'Todos') return true;
    if (selectedCategory === 'Frecuentes') return sym.isCommon;
    return sym.category === selectedCategory;
  });

  const selectedCount = selections.size;

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    onAddCustomSymptom?.(customName.trim(), selectedCategory === 'Todos' ? 'General' : selectedCategory);
    setCustomName('');
    setShowAddCustom(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-100 pb-28">
      {/* Category Tabs & Search Bar */}
      <div className="bg-white px-3.5 pt-3 pb-2.5 border-b border-slate-200 space-y-2.5 shadow-2xs">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar síntoma rápido (ej. Fiebre, Dolor, Disnea)..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              ×
            </button>
          )}
        </div>

        {/* Category Pills Horizontal Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none touch-pan-x">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150
                  touch-manipulation select-none flex-shrink-0
                  ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
                  }
                `}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Selected Count & Reset Action Header Bar */}
        <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-800">{filteredSymptoms.length}</span>
            <span>síntomas en vista</span>
            {selectedCount > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {selectedCount} seleccionados
              </span>
            )}
          </div>

          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-slate-500 hover:text-rose-600 font-semibold flex items-center gap-1 text-xs touch-manipulation"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Desmarcar todo</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Vertical Scrollable Symptoms List - REQUIRED SPECIFICATION ITEM #3 */}
      <div className="flex-1 p-3.5 sm:p-4 space-y-3">
        {filteredSymptoms.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">No se encontraron síntomas para "{searchQuery}"</p>
            <p className="text-xs text-slate-500">¿Deseas agregar este síntoma no catalogado?</p>
            <button
              type="button"
              onClick={() => {
                setCustomName(searchQuery);
                setShowAddCustom(true);
              }}
              className="px-4 py-2 bg-emerald-600 text-white font-semibold text-xs rounded-xl shadow-xs hover:bg-emerald-700"
            >
              + Agregar "{searchQuery}" como nuevo síntoma
            </button>
          </div>
        ) : (
          filteredSymptoms.map((symptom) => (
            <SymptomItem
              key={symptom.id}
              symptom={symptom}
              selection={selections.get(symptom.id)}
              onToggle={onToggleSymptom}
              onIntensityChange={onIntensityChange}
              onNotesChange={onNotesChange}
              onTimeframeChange={onTimeframeChange}
            />
          ))
        )}

        {/* Custom Symptom In-line Creator */}
        {!showAddCustom ? (
          <button
            type="button"
            onClick={() => setShowAddCustom(true)}
            className="w-full py-3 px-4 rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 text-slate-600 hover:text-emerald-700 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 bg-white/50 transition-colors touch-manipulation"
          >
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>+ Registrar otro síntoma no listado</span>
          </button>
        ) : (
          <form onSubmit={handleCreateCustom} className="bg-white p-4 rounded-2xl border border-emerald-300 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Agregar Síntoma Especial</h4>
            <input
              type="text"
              required
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Nombre del síntoma (ej. Hipo persistente, Espasmo muscular...)"
              className="w-full text-sm p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
            <div className="flex justify-end gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setShowAddCustom(false)}
                className="px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
              >
                Agregar a la lista
              </button>
            </div>
          </form>
        )}

        {/* General Observation Text Box */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 space-y-2 shadow-2xs mt-4">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Observación General de Enfermería (Opcional)</span>
          </label>
          <textarea
            rows={2}
            value={generalObservation}
            onChange={(e) => onGeneralObservationChange(e.target.value)}
            placeholder="Escribe comentarios adicionales del estado general, constantes o respuesta del paciente..."
            className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};
