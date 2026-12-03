import { FormEvent, useEffect, useState } from 'react';
import { Building2, CheckCircle2, Clock, Home, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/siteData';

interface QuickQuotePageProps {
  preselectedServiceId?: string;
}

type PropertyType = 'residencial' | 'empresarial';
type UrgencyLevel = 'agendado' | 'hoje' | 'emergencia';

const URGENCY_OPTIONS: Array<{
  id: UrgencyLevel;
  label: string;
  windowLabel: string;
  multiplier: number;
}> = [
  {
    id: 'agendado',
    label: 'Agendado (24h–48h)',
    windowLabel: 'Data e turno à sua escolha',
    multiplier: 1,
  },
  {
    id: 'hoje',
    label: 'Ainda Hoje (Prioritário)',
    windowLabel: 'Atendimento em até 4 horas',
    multiplier: 1.2,
  },
  {
    id: 'emergencia',
    label: 'Emergência Imediata',
    windowLabel: 'Chegada estimada em até 60 min',
    multiplier: 1.45,
  },
];

export function QuickQuotePage({ preselectedServiceId }: QuickQuotePageProps) {
  const [propertyType, setPropertyType] = useState<PropertyType>('residencial');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedServiceId || SERVICES[0].id
  );
  const [urgency, setUrgency] = useState<UrgencyLevel>('agendado');
  const [pointsCount, setPointsCount] = useState<number>(1);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNeighborhood, setClientNeighborhood] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedServiceId && SERVICES.some((s) => s.id === preselectedServiceId)) {
      setSelectedServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const currentService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const currentUrgency =
    URGENCY_OPTIONS.find((u) => u.id === urgency) || URGENCY_OPTIONS[0];

  const propertyMultiplier = propertyType === 'empresarial' ? 1.15 : 1;
  const extraPointFactor = 1 + (pointsCount - 1) * 0.45;

  const estimatedMin = Math.round(
    (currentService.basePriceMin *
      currentUrgency.multiplier *
      propertyMultiplier *
      extraPointFactor) /
      10
  ) * 10;

  const estimatedMax = Math.round(
    (currentService.basePriceMax *
      currentUrgency.multiplier *
      propertyMultiplier *
      extraPointFactor) /
      10
  ) * 10;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setFormError('Por favor, informe seu nome completo ou razão social.');
      return;
    }
    if (clientPhone.replace(/\D/g, '').length < 8) {
      setFormError('Informe um WhatsApp ou telefone válido com DDD.');
      return;
    }
    if (clientNeighborhood.trim().length < 3) {
      setFormError('Informe o bairro ou CEP para calcularmos o deslocamento.');
      return;
    }

    setFormError('');
    const protocol = `ORC-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedProtocol(protocol);
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#EA6A12] mb-2">
            Simulação Instantânea
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance mb-3">
            Orçamento Rápido sem Burocracia
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Configure o serviço desejado para visualizar a faixa de investimento estimada na hora e
            confirmar seu atendimento com nossa equipe técnica.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Configuration & Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-5 sm:p-8 shadow-sm">
            {submittedProtocol ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0A192F]">
                  Orçamento Solicitado com Sucesso
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Seu protocolo é{' '}
                  <span className="font-bold text-[#0A192F] tabular-nums">
                    {submittedProtocol}
                  </span>
                  . Nossa equipe já recebeu os dados de{' '}
                  <span className="font-semibold">{currentService.title}</span> e entrará em
                  contato pelo WhatsApp informado em até 15 minutos.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 max-w-sm mx-auto text-sm">
                  <div className="text-slate-500">Estimativa prévia</div>
                  <div className="font-display text-xl font-extrabold text-[#EA6A12] tabular-nums mt-0.5">
                    R$ {estimatedMin} – R$ {estimatedMax}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedProtocol(null);
                    setClientName('');
                    setClientPhone('');
                    setClientNeighborhood('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 bg-[#0A192F] hover:bg-[#112240] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Fazer Nova Simulação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* 1. Tipo de Imóvel */}
                <div>
                  <span className="block font-display text-sm font-bold text-[#0A192F] mb-2.5">
                    1. Tipo de Atendimento
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPropertyType('residencial')}
                      className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                        propertyType === 'residencial'
                          ? 'bg-[#0A192F] text-white border-[#0A192F]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Home className="w-4 h-4" aria-hidden="true" />
                      <span>Residencial</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyType('empresarial')}
                      className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                        propertyType === 'empresarial'
                          ? 'bg-[#0A192F] text-white border-[#0A192F]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Building2 className="w-4 h-4" aria-hidden="true" />
                      <span>Empresarial</span>
                    </button>
                  </div>
                </div>

                {/* 2. Serviço */}
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block font-display text-sm font-bold text-[#0A192F] mb-2"
                  >
                    2. Especialidade / Serviço
                  </label>
                  <select
                    id="quote-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Urgência e Escopo */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-urgency"
                      className="block font-display text-sm font-bold text-[#0A192F] mb-2"
                    >
                      3. Prazo / Urgência
                    </label>
                    <select
                      id="quote-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    >
                      {URGENCY_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-points"
                      className="block font-display text-sm font-bold text-[#0A192F] mb-2"
                    >
                      4. Quantidade de Pontos / Itens ({pointsCount})
                    </label>
                    <input
                      id="quote-points"
                      type="range"
                      min={1}
                      max={6}
                      value={pointsCount}
                      onChange={(e) => setPointsCount(Number(e.target.value))}
                      className="w-full accent-[#EA6A12] mt-2.5 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-500 tabular-nums mt-1">
                      <span>1 item</span>
                      <span>3 itens</span>
                      <span>6 itens</span>
                    </div>
                  </div>
                </div>

                {/* Mobile inline live estimate strip */}
                <div className="lg:hidden bg-[#0A192F] text-white rounded-xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-slate-300">Estimativa imediata</div>
                    <div className="font-display text-xl font-extrabold text-[#EA6A12] tabular-nums">
                      R$ {estimatedMin} – R$ {estimatedMax}
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-slate-300">
                    <div>{currentUrgency.label}</div>
                    <div>Garantia 90 dias</div>
                  </div>
                </div>

                {/* 5. Dados de Contato */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <span className="block font-display text-sm font-bold text-[#0A192F]">
                    5. Dados para Confirmação
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-medium text-slate-600 mb-1">
                        Nome ou Empresa *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        placeholder="Ex.: João Silva"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-medium text-slate-600 mb-1">
                        WhatsApp / Telefone *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-neighborhood" className="block text-xs font-medium text-slate-600 mb-1">
                      Bairro ou CEP *
                    </label>
                    <input
                      id="quote-neighborhood"
                      type="text"
                      placeholder="Ex.: Moema, Pinheiros ou 04077-000"
                      value={clientNeighborhood}
                      onChange={(e) => setClientNeighborhood(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-notes" className="block text-xs font-medium text-slate-600 mb-1">
                      Descrição breve do problema (opcional)
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      placeholder="Ex.: Disjuntor do chuveiro desarmando ou vazamento no sifão da cozinha."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    />
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-red-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 bg-[#EA6A12] hover:bg-[#D15808] text-white font-display font-bold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  Confirmar Solicitação de Orçamento
                </button>
              </form>
            )}
          </div>

          {/* Right Live Estimate Summary */}
          <aside className="lg:col-span-5 bg-[#112240] border border-white/10 rounded-xl p-5 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div>
              <div className="text-xs font-semibold text-[#EA6A12] mb-1">
                Resumo da Estimativa
              </div>
              <h2 className="font-display text-xl font-bold text-white">
                {currentService.title}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {propertyType === 'residencial' ? 'Atendimento Residencial' : 'Atendimento Empresarial'}
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{pointsCount} {pointsCount === 1 ? 'item' : 'itens'}</span>
              </p>
            </div>

            <div className="bg-[#0A192F] border border-white/10 rounded-lg p-5">
              <div className="text-xs text-slate-400 mb-1">Faixa estimada de mão de obra</div>
              <div className="font-display text-3xl font-extrabold text-[#EA6A12] tabular-nums">
                R$ {estimatedMin} – R$ {estimatedMax}
              </div>
              <div className="text-xs text-slate-400 mt-2">
                Valor final confirmado no local antes do início do serviço. Sem taxa de deslocamento na aprovação.
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">{currentUrgency.label}</div>
                  <div className="text-xs text-slate-400">{currentUrgency.windowLabel}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Garantia Formal de 90 Dias</div>
                  <div className="text-xs text-slate-400">
                    Nota fiscal emitida e técnicos com registro NR-10.
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
