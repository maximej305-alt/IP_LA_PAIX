import React, { useState } from 'react';
import { 
  Building2, 
  Save, 
  CheckCircle2, 
  FolderTree, 
  Plus, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin, 
  Layers 
} from 'lucide-react';
import { SchoolSettings, LevelItem } from '../../types';
import { dataStore } from '../../services/store';

interface AdminSettingsProps {
  settings: SchoolSettings;
  levels: LevelItem[];
  onUpdateSettings: (settings: SchoolSettings) => void;
  onUpdateLevels: (levels: LevelItem[]) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  settings,
  levels = [],
  onUpdateSettings,
  onUpdateLevels,
}) => {
  const safeLevels = Array.isArray(levels) ? levels : [];
  const [formData, setFormData] = useState<SchoolSettings>({ ...settings });
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New level / class state
  const [newLevelName, setNewLevelName] = useState('');
  const [newLevelSection, setNewLevelSection] = useState<'secondaire' | 'superieur'>('secondaire');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    dataStore.saveSchoolSettings(formData);
    onUpdateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleAddLevel = () => {
    if (!newLevelName.trim()) return;
    const levelCode = newLevelName.trim().toUpperCase().replace(/\s+/g, '-').slice(0, 8);
    const newLvl: LevelItem = {
      id: `lvl-${Date.now().toString(36)}`,
      name: newLevelName.trim(),
      code: levelCode,
      classes: [
        { id: `cls-${Date.now().toString(36)}-1`, name: `${newLevelName.trim()} A`, series: 'Général' },
        { id: `cls-${Date.now().toString(36)}-2`, name: `${newLevelName.trim()} B`, series: 'Technique' },
      ],
    };
    const updated = [...safeLevels, newLvl];
    dataStore.saveLevels(updated);
    onUpdateLevels(updated);
    setNewLevelName('');
  };

  const handleDeleteLevel = (id: string) => {
    if (confirm('Supprimer ce niveau et ses classes associées ?')) {
      const updated = safeLevels.filter((l) => l.id !== id);
      dataStore.saveLevels(updated);
      onUpdateLevels(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
          <Building2 className="w-5 h-5 mr-2 text-blue-900" />
          <span>Paramètres de l'Établissement & Structure Pédagogique</span>
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Coordonnées officielles de l'Institut Polytechnique LA PAIX, mot du directeur et arbre des filières/classes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* School Information Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0A2540] mb-4 pb-2 border-b border-slate-100">
            Informations Générales de l'IPP
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nom Officiel de l'Institut
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Sigle / Acronyme
                </label>
                <input
                  type="text"
                  required
                  value={formData.acronym}
                  onChange={(e) => setFormData({ ...formData, acronym: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Devise Officielle
              </label>
              <input
                type="text"
                value={formData.motto}
                onChange={(e) => setFormData({ ...formData, motto: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Numéros de Téléphone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Courriel Officiel (Email)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Adresse & Quartier
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ville / Pays
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nom du Directeur Général
              </label>
              <input
                type="text"
                value={formData.directorName}
                onChange={(e) => setFormData({ ...formData, directorName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mot du Directeur (Message d'Accueil)
              </label>
              <textarea
                rows={4}
                value={formData.directorMessage}
                onChange={(e) => setFormData({ ...formData, directorMessage: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200">
              {savedSuccess ? (
                <span className="text-xs font-bold text-emerald-700 flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-600" />
                  Paramètres sauvegardés avec succès !
                </span>
              ) : (
                <span />
              )}

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0A2540] hover:bg-blue-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer"
              >
                <Save className="w-4 h-4 text-amber-400" />
                <span>Enregistrer les Modifications</span>
              </button>
            </div>
          </form>
        </div>

        {/* Classes & Levels Tree Hierarchy */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-[#0A2540] flex items-center">
            <FolderTree className="w-4 h-4 mr-2 text-amber-500" />
            <span>Niveaux & Classes de l'Institut</span>
          </h3>

          <div className="space-y-3">
            {safeLevels.map((lvl) => (
              <div
                key={lvl.id}
                className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-[#0A2540]">{lvl.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.2 bg-blue-50 text-blue-900 rounded">
                      {lvl.code}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {lvl.classes.map((cls) => (
                      <span key={cls.id} className="px-2 py-0.5 bg-white border border-slate-300 rounded text-[10px] font-semibold text-slate-700">
                        {cls.name} {cls.series ? `(${cls.series})` : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteLevel(lvl.id)}
                  className="text-slate-400 hover:text-red-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add level helper */}
          <div className="p-3.5 bg-slate-100 rounded-xl space-y-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-700 block">Ajouter un Niveau</span>
            <input
              type="text"
              placeholder="Ex : Classe de 2nde F3"
              value={newLevelName}
              onChange={(e) => setNewLevelName(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-900 focus:outline-none"
            />
            <div className="flex gap-2">
              <select
                value={newLevelSection}
                onChange={(e) => setNewLevelSection(e.target.value as typeof newLevelSection)}
                className="flex-1 bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-medium"
              >
                <option value="secondaire">Secondaire Technique</option>
                <option value="superieur">Enseignement Supérieur (BTS)</option>
              </select>
              <button
                onClick={handleAddLevel}
                className="px-3 py-1.5 bg-[#0A2540] text-white rounded-lg text-xs font-bold hover:bg-slate-800"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
