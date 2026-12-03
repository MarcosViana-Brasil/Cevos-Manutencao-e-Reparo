import { useEffect, useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import { PageId } from '../data/siteData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'sobre', label: 'Sobre Nós' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'orcamento', label: 'Orçamento Rápido' },
  { id: 'contato', label: 'Contato' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0A192F]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark (single line) */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A12] rounded-md px-1 py-1 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-[#EA6A12] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-white fill-white" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Cevos
            </span>
          </button>

          {/* Zone 2: 5 clean single-line navigation links (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A12] rounded ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#EA6A12] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('orcamento')}
              className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA6A12] hover:bg-[#D15808] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[40px]"
            >
              Pedir Orçamento
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed full-screen overlay drawer below sticky 64px header on mobile */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0A192F]/98 backdrop-blur-md border-t border-white/10 overflow-y-auto px-4 py-6 flex flex-col justify-between"
          role="dialog"
          aria-label="Menu móvel"
        >
          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-semibold transition-colors cursor-pointer flex items-center justify-between min-h-[48px] ${
                    isActive
                      ? 'bg-[#EA6A12] text-white'
                      : 'bg-[#112240]/60 text-slate-200 hover:bg-[#112240] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-sm opacity-75">
                    &rsaquo;
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
            <p className="text-xs text-slate-400">
              Plantão 24h para Residências e Empresas
            </p>
            <p className="text-sm font-semibold text-white tabular-nums">
              (11) 3456-7890 · WhatsApp (11) 99876-5432
            </p>
            <button
              type="button"
              onClick={() => handleNav('orcamento')}
              className="w-full py-3.5 px-4 rounded-xl text-base font-bold text-white bg-[#EA6A12] hover:bg-[#D15808] transition-colors cursor-pointer min-h-[48px]"
            >
              Simular Orçamento Agora
            </button>
          </div>
        </div>
      )}
    </>
  );
}
