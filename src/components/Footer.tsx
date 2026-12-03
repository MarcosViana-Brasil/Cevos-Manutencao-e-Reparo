import { Mail, MapPin, Phone, Zap } from 'lucide-react';
import { PageId } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071324] border-t border-white/10 text-slate-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-7 h-7 rounded-md bg-[#EA6A12] flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-white">Cevos</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Manutenção ágil, elétrica, hidráulica e pequenos reparos para residências,
              condomínios e empresas.
            </p>
          </div>

          {/* Col 2 & 3 paired nicely on mobile */}
          <div className="grid grid-cols-2 sm:contents gap-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3.5">
                Serviços
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('servicos')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Elétrica Predial
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('servicos')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Hidráulica Geral
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('servicos')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Iluminação LED
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('servicos')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Emergência 24h
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3.5">
                Institucional
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('home')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Início
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('sobre')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Sobre Nós
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('orcamento')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Orçamento Rápido
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('contato')}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 cursor-pointer"
                  >
                    Contato
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: Contato */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-3.5">
              Contato Direto
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                <span>(11) 3456-7890 · (11) 99876-5432</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                <span>contato@cevos.com.br</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Av. Paulista, 1420 · Bela Vista, São Paulo - SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p>© 2026 Cevos Manutenção e Reparos. Todos os direitos reservados.</p>
          <p>Atendimento residencial e corporativo · Garantia de 90 dias</p>
        </div>
      </div>
    </footer>
  );
}
