import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck,
  GraduationCap
} from 'lucide-react';
import { AdminUser } from '../../types';
import { dataStore } from '../../services/store';

interface AdminLoginProps {
  onLoginSuccess: (user: AdminUser) => void;
  onBackToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onBackToSite,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const users = dataStore.getAdminUsers();
      const matched = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

      if (!matched) {
        setError('Adresse courriel ou mot de passe incorrect.');
        setIsLoading(false);
        return;
      }

      // Password checking simulation (accepts 'admin123', 'editeur123' or any non-empty password for demo ease)
      if (password.length < 4) {
        setError('Le mot de passe doit contenir au moins 4 caractères.');
        setIsLoading(false);
        return;
      }

      matched.lastLogin = new Date().toISOString();
      dataStore.setCurrentUser(matched);
      onLoginSuccess(matched);
      setIsLoading(false);
    }, 400);
  };

  const fillQuickDemo = (role: 'ADMIN' | 'EDITOR') => {
    if (role === 'ADMIN') {
      setEmail('admin@ipp-polytechnique.edu');
      setPassword('admin123');
    } else {
      setEmail('editeur@ipp-polytechnique.edu');
      setPassword('editeur123');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <button
          onClick={onBackToSite}
          className="mb-6 inline-flex items-center text-xs font-bold text-slate-600 hover:text-[#1A365D] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Retour au site public de l'IPP</span>
        </button>

        <div className="text-center">
          <div className="w-14 h-14 rounded bg-[#1A365D] text-[#F27D26] mx-auto flex flex-col items-center justify-center font-black shadow-md border-2 border-[#F27D26] mb-3">
            <GraduationCap className="w-7 h-7 text-[#F27D26]" />
            <span className="text-[9px] tracking-widest text-white leading-none">IPP</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1A365D]">
            Espace d'Administration Scolaire
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Institut Polytechnique LA PAIX — Portail de Gestion
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-md rounded-lg sm:px-10 border border-slate-200">
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Adresse Courriel Professionnelle
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="admin@ipp-polytechnique.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-slate-300 rounded pl-9 pr-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#1A365D] focus:outline-none"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mot de Passe Sécurisé
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-slate-300 rounded pl-9 pr-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#1A365D] focus:outline-none"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-xs font-semibold text-red-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#1A365D] hover:bg-[#122642] text-white font-bold py-2.5 px-4 rounded text-sm transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
            >
              {isLoading ? 'Connexion en cours...' : 'Se Connecter à l\'Administration'}
            </button>
          </form>

          {/* Quick Demo Credentials Fill for Reviewers */}
          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Comptes de Démonstration Rapide
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillQuickDemo('ADMIN')}
                className="py-1.5 px-2.5 rounded bg-orange-50 hover:bg-orange-100 text-orange-950 text-xs font-bold border border-orange-200 transition-colors cursor-pointer"
              >
                1. Administrateur
              </button>
              <button
                type="button"
                onClick={() => fillQuickDemo('EDITOR')}
                className="py-1.5 px-2.5 rounded bg-blue-50 hover:bg-blue-100 text-[#1A365D] text-xs font-bold border border-blue-200 transition-colors cursor-pointer"
              >
                2. Éditeur Contenu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
