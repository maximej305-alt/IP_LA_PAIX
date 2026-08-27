import React from 'react';
import { ChevronRight, ArrowLeft, Home } from 'lucide-react';

interface PageHeaderBannerProps {
  title: string;
  category: string;
  description?: string;
  onBackToHome: () => void;
  badge?: string;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  title,
  category,
  description,
  onBackToHome,
  badge,
}) => {
  return (
    <div className="w-full bg-[#0D1F36] text-white border-b border-blue-950 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Back Button */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <nav className="flex items-center space-x-2 text-xs text-blue-200">
            <button
              onClick={onBackToHome}
              className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Accueil</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#F27D26] font-semibold">{category}</span>
          </nav>

          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Retour Accueil</span>
          </button>
        </div>

        {/* Title and description */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2.5 mb-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {title}
              </h1>
              {badge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#F27D26] text-white">
                  {badge}
                </span>
              )}
            </div>
            {description && (
              <p className="text-blue-200 text-xs sm:text-sm max-w-3xl leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
