import React, { useState } from 'react';
import { 
  X, 
  Layers, 
  Database, 
  Server, 
  FileCode, 
  ShieldCheck, 
  Terminal, 
  Copy, 
  Check, 
  FileSpreadsheet,
  Globe,
  HardDrive
} from 'lucide-react';

interface ArchitectureDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureDocsModal: React.FC<ArchitectureDocsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'fastapi' | 'postgres' | 'excel' | 'docker' | 'hosting'>('overview');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        {/* Header */}
        <div className="bg-[#1A365D] text-white p-5 flex items-center justify-between border-b border-[#F27D26]">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#F27D26] text-white rounded">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                Cahier de Route & Architecture Technique IPP V1 (0 FCFA)
              </h3>
              <p className="text-xs text-slate-300">
                Spécifications Phase 0 • FastAPI • PostgreSQL • Excel Parsing • Docker
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-[#F8FAFC] px-4 pt-2 border-b border-slate-200 flex space-x-1 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: '1. Vue d\'Ensemble (0 FCFA)', icon: Globe },
            { id: 'fastapi', label: '2. FastAPI Backend & API', icon: Server },
            { id: 'postgres', label: '3. Schéma PostgreSQL', icon: Database },
            { id: 'excel', label: '4. Moteur Résultats Excel', icon: FileSpreadsheet },
            { id: 'docker', label: '5. Docker & Compose', icon: Terminal },
            { id: 'hosting', label: '6. Hébergement Gratuit', icon: HardDrive },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center px-4 py-2.5 rounded-t text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1A365D] border-t-2 border-[#F27D26] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5 mr-1.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 text-slate-800 text-xs sm:text-sm leading-relaxed space-y-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="bg-[#F8FAFC] p-4 rounded border border-slate-200">
                <h4 className="font-bold text-[#1A365D] text-sm mb-1">Principes Fondamentaux V1 (0 FCFA)</h4>
                <p className="text-xs text-slate-700">
                  L'Institut Polytechnique LA PAIX (IPP) dispose d'une architecture découpée, sans dépendance propriétaire bloquante. La V1 est conçue pour fonctionner avec un coût d'infrastructure nul tout en garantissant un niveau de sécurité et de robustesse digne d'une production institutionnelle.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded border border-slate-200">
                  <span className="font-bold text-[#1A365D] block mb-1">Frontend Public & Admin</span>
                  <p className="text-xs text-slate-600">
                    HTML5 / CSS3 / TypeScript épuré, mode clair strict, zéro dark mode, respect strict de la charte Bleu Marine & Blanc.
                  </p>
                </div>

                <div className="p-4 bg-white rounded border border-slate-200">
                  <span className="font-bold text-[#1A365D] block mb-1">Moteur de Résultats Excel Originaux</span>
                  <p className="text-xs text-slate-600">
                    Les enseignants uploadent directement leur fichier Excel brut (ex: <code>BULLETINS_2026_2027.xlsx</code>) sans devoir supprimer les matières ou reformater. Recherche on-demand sécurisée.
                  </p>
                </div>

                <div className="p-4 bg-white rounded border border-slate-200">
                  <span className="font-bold text-[#1A365D] block mb-1">Web Push & Alertes Sonores</span>
                  <p className="text-xs text-slate-600">
                    Notifications système avec carillons doux Web Audio API et conformité stricte aux permissions du navigateur.
                  </p>
                </div>

                <div className="p-4 bg-white rounded border border-slate-200">
                  <span className="font-bold text-[#1A365D] block mb-1">Administration Sécurisée (/admin)</span>
                  <p className="text-xs text-slate-600">
                    Rôles RBAC (Administrateur & Éditeur), rate limiting, hachage des mots de passe, gestion complète du contenu.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fastapi' && (
            <div className="space-y-3">
              <h4 className="font-bold text-[#1A365D] text-sm">Contrat API & Modules FastAPI</h4>
              <p className="text-xs text-slate-600">
                Structure modulaire Python / FastAPI recommandée pour le backend :
              </p>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded font-mono text-xs overflow-x-auto">
{`# Exemples de routes principales de l'API IPP

# 1. Authentification & Sessions
POST /api/v1/auth/login            -> Auth JWT / Cookie HttpOnly
GET  /api/v1/auth/me               -> Profil & Rôle (Admin / Editor)
POST /api/v1/auth/logout           -> Révocation de session

# 2. Résultats Scolaires (On-Demand Search)
GET  /api/v1/results/publications  -> Liste des publications actives
GET  /api/v1/results/search        -> Recherche nominative (pub_id, level, class, query)
POST /api/v1/admin/results/upload  -> Upload Excel original & extraction intelligente
POST /api/v1/admin/results/schedule-> Programmation publication avec compte à rebours

# 3. Communiqués & Actualités
GET  /api/v1/announcements         -> Communiqués actifs (Urgent/Important/Info)
POST /api/v1/admin/announcements   -> Création avec priorité & date d'expiration
GET  /api/v1/news                  -> Actualités publiées avec pagination
POST /api/v1/admin/news            -> Gestion des articles (brouillon, programmé, publié)

# 4. Web Push & Documents
POST /api/v1/notifications/subscribe -> Enregistrement endpoint Push
POST /api/v1/admin/notifications/send-> Diffusion Push broadcast aux abonnés
GET  /api/v1/documents               -> Documents téléchargeables & métadonnées`}
              </pre>
            </div>
          )}

          {activeTab === 'postgres' && (
            <div className="space-y-3">
              <h4 className="font-bold text-[#1A365D] text-sm">Schéma Relationnel PostgreSQL</h4>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded font-mono text-xs overflow-x-auto">
{`-- Table des Utilisateurs Administratifs
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('ADMIN', 'EDITOR')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des Publications de Résultats
CREATE TABLE result_publications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    term VARCHAR(50) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    storage_file_key VARCHAR(500) NOT NULL,
    scheduled_at TIMESTAMP WITH TIME ZONE,
    is_published BOOLEAN DEFAULT FALSE,
    allow_download BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table des Communiqués Officiels
CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    priority VARCHAR(20) NOT NULL CHECK (priority IN ('information', 'important', 'urgent')),
    is_active BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`}
              </pre>
            </div>
          )}

          {activeTab === 'excel' && (
            <div className="space-y-3">
              <h4 className="font-bold text-[#1A365D] text-sm">Heuristiques du Moteur Excel Intelligent</h4>
              <p className="text-xs text-slate-600">
                Le moteur inspecte dynamiquement les en-têtes et structures sans contraindre l'enseignant :
              </p>
              <div className="bg-[#F8FAFC] p-4 rounded border border-slate-200 space-y-2 text-xs">
                <p><strong>• Détection du Nom :</strong> Reconnait <code>NOM</code>, <code>NOM COMPLET</code>, <code>ELEVE</code>, <code>ÉLÈVE</code>, <code>NOM ET PRENOMS</code>, <code>APPRENANT</code>.</p>
                <p><strong>• Détection de la Moyenne :</strong> Reconnait <code>MOYENNE</code>, <code>MOYENNE GENERALE</code>, <code>MOY GEN</code>, <code>MG</code>, <code>TOTAL/20</code>, <code>MOY/20</code>.</p>
                <p><strong>• Détection du Rang :</strong> Reconnait <code>RANG</code>, <code>RG</code>, <code>POSITION</code>, <code>CLASSEMENT</code>.</p>
                <p><strong>• Détection de la Classe :</strong> Reconnait la colonne <code>CLASSE</code> / <code>SERIE</code> ou directement le nom de l'onglet Excel (ex: "Tle F2", "1ère D", "2nde F4").</p>
                <p><strong>• Tolérance Orthographique :</strong> Nettoyage des accents, minuscules/majuscules, espaces multiples et recherche partielle (ex: "Asima" retrouve "ASIMA GOSSAN SORADÉO").</p>
              </div>
            </div>
          )}

          {activeTab === 'docker' && (
            <div className="space-y-3">
              <h4 className="font-bold text-[#1A365D] text-sm">Configuration Docker & Docker-Compose</h4>
              <pre className="bg-slate-900 text-slate-100 p-4 rounded font-mono text-xs overflow-x-auto">
{`# Dockerfile Backend FastAPI
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

# docker-compose.yml
version: '3.8'
services:
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: ipp_db
      POSTGRES_USER: ipp_user
      POSTGRES_PASSWORD: ipp_password
    volumes:
      - pgdata:/var/lib/postgresql/data
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    env_file:
      - .env
    depends_on:
      - db
volumes:
  pgdata:`}
              </pre>
            </div>
          )}

          {activeTab === 'hosting' && (
            <div className="space-y-3">
              <h4 className="font-bold text-[#1A365D] text-sm">Stratégie Déploiement 0 FCFA</h4>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#F8FAFC] rounded border border-slate-200">
                  <strong className="text-[#1A365D] block">1. Frontend Statique Gratuit</strong>
                  <span>Cloudflare Pages, Vercel ou Netlify (Free tier généreux, bande passante illimitée, HTTPS automatique).</span>
                </div>

                <div className="p-3 bg-[#F8FAFC] rounded border border-slate-200">
                  <strong className="text-[#1A365D] block">2. Backend FastAPI Gratuit</strong>
                  <span>Render.com (Free Web Service), Railway ou Fly.io.</span>
                </div>

                <div className="p-3 bg-[#F8FAFC] rounded border border-slate-200">
                  <strong className="text-[#1A365D] block">3. Base de données PostgreSQL Gratuite</strong>
                  <span>Neon.tech, Supabase ou CockroachDB Free Tier.</span>
                </div>

                <div className="p-3 bg-[#F8FAFC] rounded border border-slate-200">
                  <strong className="text-[#1A365D] block">4. Stockage des Documents & Excel Originaux</strong>
                  <span>Cloudflare R2 (10 Go gratuits, 0 frais d'egress) ou Supabase Storage.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs text-slate-500">Institut Polytechnique LA PAIX — Phase 0 Validée</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#1A365D] text-white rounded text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Fermer la Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
