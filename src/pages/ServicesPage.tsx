import { useState } from 'react';
import {
  ArrowRight,
  Cable,
  Check,
  Clock,
  Droplet,
  Lightbulb,
  Siren,
  Wrench,
  Zap,
} from 'lucide-react';
import { PageId, SERVICES, ServiceItem, ServiceSegment } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectedServiceId?: string) => void;
}

const SEGMENT_TABS: Array<{ id: ServiceSegment; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'empresarial', label: 'Empresarial' },
  { id: 'emergencia', label: 'Emergência 24h' },
];

const SEGMENT_LABELS: Record<'residencial' | 'empresarial' | 'emergencia', string> = {
  residencial: 'Residencial',
  empresarial: 'Empresarial',
  emergencia: 'Emergência 24h',
};

function ServiceBadgeIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'w-5 h-5 text-[#EA6A12]';
  switch (name) {
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'cable':
      return <Cable className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'siren':
      return <Siren className={cls} aria-hidden="true" />;
  }
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeSegment, setActiveSegment] = useState<ServiceSegment>('todos');

  const filteredServices =
    activeSegment === 'todos'
      ? SERVICES
      : SERVICES.filter((s) => s.segments.includes(activeSegment));

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#EA6A12] mb-2">
              Catálogo Técnico Completo
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance mb-3">
              Serviços de Manutenção e Reparos Rápidos
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Escolha a especialidade abaixo para consultar o escopo, tempo médio de execução e
              solicitar um orçamento imediato com valor transparente.
            </p>
          </div>

          {/* Interactive segmented filter tabs: 2x2 grid on mobile, single row on sm+ */}
          <div
            role="tablist"
            aria-label="Filtrar serviços por tipo de atendimento"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 p-1.5 bg-[#112240] border border-white/10 rounded-xl w-full sm:w-auto self-start lg:self-auto"
          >
            {SEGMENT_TABS.map((tab) => {
              const active = activeSegment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSegment(tab.id)}
                  className={`px-3.5 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-[#EA6A12] text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="bg-white text-slate-900 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="h-48 bg-slate-100 relative overflow-hidden">
                  <SmartImage
                    src={service.image}
                    alt={service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  {/* Unboxed metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-2">
                    <span>
                      {service.segments.map((s) => SEGMENT_LABELS[s]).join(' · ')}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#EA6A12]" aria-hidden="true" />
                      {service.estimatedTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-orange-50 border border-[#EA6A12]/25 flex items-center justify-center shrink-0">
                      <ServiceBadgeIcon name={service.iconName} />
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0A192F]">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {service.fullDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">Valor médio por {service.unitLabel}</div>
                  <div className="font-display text-lg font-extrabold text-[#0A192F] tabular-nums">
                    R$ {service.basePriceMin} – R$ {service.basePriceMax}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('orcamento', service.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#EA6A12] hover:bg-[#D15808] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Orçar Serviço</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Corporate Preventive Contract Strip */}
        <div className="bg-[#112240] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
              Precisa de Plano Mensal para Condomínio ou Empresa?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Oferecemos contratos sob medida com visitas preventivas quinzenais ou mensais,
              checklists elétricos e hidráulicos e atendimento emergencial com prioridade máxima.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contato')}
            className="px-5 py-3 bg-[#EA6A12] hover:bg-[#D15808] text-white font-semibold text-sm rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Falar com Consultor B2B
          </button>
        </div>
      </div>
    </div>
  );
}
