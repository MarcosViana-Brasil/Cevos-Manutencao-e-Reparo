import { useState, FormEvent } from 'react';
import {
  BadgeDollarSign,
  Cable,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplet,
  Lightbulb,
  Quote,
  Siren,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  COMPANY_METRICS,
  IMAGES,
  PageId,
  PROCESS_STEPS,
  SERVICES,
  ServiceItem,
  TESTIMONIALS,
} from '../data/siteData';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageId, preselectedServiceId?: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'w-6 h-6 text-[#EA6A12]';
  switch (name) {
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'cable':
      return <Cable className={iconClass} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'siren':
      return <Siren className={iconClass} aria-hidden="true" />;
  }
}

function GeneralRepairGraphic() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0F233F] via-[#173259] to-[#0A192F] flex items-center justify-center relative overflow-hidden">
      <svg
        viewBox="0 0 180 120"
        className="w-full h-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-blueprint" width="16" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="180" height="120" fill="url(#grid-blueprint)" />
        <rect
          x="26"
          y="22"
          width="128"
          height="76"
          rx="6"
          fill="none"
          stroke="rgba(234,106,18,0.55)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <line
          x1="46"
          y1="44"
          x2="134"
          y2="44"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
        />
        <line
          x1="46"
          y1="62"
          x2="112"
          y2="62"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <circle cx="128" cy="72" r="14" fill="rgba(234,106,18,0.2)" stroke="#EA6A12" strokeWidth="1.5" />
        <path d="M123 72 L127 76 L134 68" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [callbackForm, setCallbackForm] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [callbackError, setCallbackError] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = callbackForm.name.trim();
    const cleanPhone = callbackForm.phone.trim();
    const cleanEmail = callbackForm.email.trim();

    if (cleanName.length < 2) {
      setCallbackError('Informe seu nome para retornarmos a ligação.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setCallbackError('Informe um telefone ou WhatsApp válido com DDD.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setCallbackError('Informe um endereço de e-mail válido.');
      return;
    }

    setCallbackError('');
    const protocol = `CEV-${Math.floor(1000 + Math.random() * 9000)}`;
    setCallbackSubmitted(protocol);
    setCallbackForm({ name: '', phone: '', email: '' });
  };

  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0A192F] border-b border-white/10">
        {/* Background photography + measured responsive scrim */}
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGES.heroTechnician}
            alt="Técnico especialista da Cevos realizando manutenção em quadro elétrico moderno"
            className="w-full h-full object-cover object-[72%_20%] lg:object-right opacity-45 sm:opacity-65 lg:opacity-100"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0A192F] via-[#0A192F]/90 to-[#0A192F]/45"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#0A192F]/75 via-[#0A192F]/85 to-[#0A192F]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-[#0A192F]/40"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-end">
            {/* Left Headline & Metrics */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#EA6A12] tracking-wide">
                Serviços Técnicos Confiáveis Desde 2009
              </p>

              <h1 className="font-display text-white font-extrabold tracking-tight text-balance leading-[1.1] text-[clamp(1.85rem,4vw,3.5rem)] max-w-2xl">
                Manutenção e Reparos Rápidos para Casa e Empresas
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 max-w-xl leading-relaxed">
                Soluções imediatas em elétrica, hidráulica, iluminação e pequenos reparos com
                atendimento limpo, pontual e garantia de 90 dias.
              </p>

              {/* 3 Metrics Row — guaranteed single-line numerals on 360px+ mobile */}
              <div className="pt-2 grid grid-cols-3 gap-2.5 sm:gap-8 max-w-xl border-t border-white/15">
                {COMPANY_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`pt-3.5 sm:pt-4 ${
                      idx > 0 ? 'border-l border-white/15 pl-2.5 sm:pl-6' : ''
                    }`}
                  >
                    <div className="font-display text-lg sm:text-3xl font-extrabold text-[#EA6A12] tabular-nums whitespace-nowrap">
                      {metric.value}
                    </div>
                    <div className="text-[11px] sm:text-sm text-slate-300 leading-snug mt-0.5 sm:mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Callback Form Card ("Solicite uma Ligação") */}
            <div className="lg:col-span-5">
              <div className="bg-[#0F233F]/95 backdrop-blur-md border border-white/15 rounded-xl p-5 sm:p-6 shadow-2xl w-full max-w-md mx-auto lg:mr-0 lg:ml-auto">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white mb-1">
                  Solicite uma Ligação
                </h2>
                <p className="text-xs text-slate-300 mb-4">
                  Retornamos em até 15 minutos em horário comercial ou plantão.
                </p>

                {callbackSubmitted ? (
                  <div className="bg-[#0A192F] border border-emerald-400/30 rounded-lg p-5 text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white">
                      Solicitação Confirmada
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Protocolo <span className="font-semibold text-white tabular-nums">{callbackSubmitted}</span>. Nossa central técnica entrará em contato em instantes.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCallbackSubmitted(null)}
                      className="text-xs font-semibold text-[#EA6A12] hover:underline py-2 cursor-pointer"
                    >
                      Enviar outra solicitação
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCallbackSubmit} noValidate className="space-y-3">
                    <div>
                      <label htmlFor="hero-name" className="sr-only">
                        Nome completo
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        placeholder="Seu nome"
                        value={callbackForm.name}
                        onChange={(e) =>
                          setCallbackForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full h-11 px-3.5 rounded-lg bg-white text-slate-900 placeholder:text-slate-500 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-phone" className="sr-only">
                        Telefone ou WhatsApp
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        placeholder="Telefone ou WhatsApp (com DDD)"
                        value={callbackForm.phone}
                        onChange={(e) =>
                          setCallbackForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        className="w-full h-11 px-3.5 rounded-lg bg-white text-slate-900 placeholder:text-slate-500 text-base sm:text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-email" className="sr-only">
                        E-mail
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        placeholder="Seu melhor e-mail"
                        value={callbackForm.email}
                        onChange={(e) =>
                          setCallbackForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="w-full h-11 px-3.5 rounded-lg bg-white text-slate-900 placeholder:text-slate-500 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                      />
                    </div>

                    {callbackError && (
                      <p role="alert" className="text-xs text-amber-300 font-medium">
                        {callbackError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full h-12 sm:h-11 bg-[#EA6A12] hover:bg-[#D15808] text-white font-semibold text-sm rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Solicitar Ligação
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONFIABLE SOLUTIONS INTRO */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6 sm:pb-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight text-balance mb-2.5 sm:mb-3">
            Soluções Ágeis para Manutenção Residencial e Corporativa
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Cuidamos dos reparos do cotidiano sem complicação: desde a troca de um disjuntor ou
            vazamento em casa até planos de manutenção preventiva para escritórios, clínicas e
            lojas comerciais.
          </p>
        </div>
      </section>

      {/* 3. NOSSOS SERVIÇOS (6-Card White Grid) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6">
          <h2 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight">
            Nossos Serviços
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('servicos')}
            className="text-sm font-semibold text-[#EA6A12] hover:text-orange-400 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Ver catálogo &rsaquo;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onNavigate('orcamento', service.id)}
              className="group text-left bg-white text-slate-900 rounded-xl p-3.5 shadow-sm hover:shadow-xl active:scale-[0.99] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA6A12] cursor-pointer flex flex-col"
            >
              {/* Split top area: icon box left + photo right */}
              <div className="grid grid-cols-[76px_1fr] sm:grid-cols-[84px_1fr] gap-2.5 h-24 sm:h-28 w-full mb-3">
                <div className="bg-slate-50 border border-slate-200/80 rounded-lg flex items-center justify-center">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#EA6A12]/30 bg-orange-50 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <ServiceIcon name={service.iconName} />
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden bg-slate-100 h-full">
                  {service.image ? (
                    <SmartImage
                      src={service.image}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <GeneralRepairGraphic />
                  )}
                </div>
              </div>

              <div className="flex items-start justify-between gap-2 w-full">
                <h3 className="font-display text-base font-bold text-[#0A192F] group-hover:text-[#EA6A12] transition-colors mb-1">
                  {service.title}
                </h3>
                <span className="sm:hidden text-xs font-semibold text-[#EA6A12] shrink-0 pt-0.5">
                  Orçar &rsaquo;
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {service.shortDesc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 4. PROCESSO SIMPLES + PROFISSIONAIS CERTIFICADOS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: 3-Step Process + Checklist */}
          <div className="lg:col-span-6 space-y-10 sm:space-y-12">
            <div>
              <h2 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight text-balance mb-6 sm:mb-8">
                Processo Simples, Seguro e Eficiente para Seu Reparo
              </h2>

              <div className="relative space-y-5 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6">
                {/* Horizontal connecting hairline on sm+ */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-3.5 left-4 right-12 h-px bg-white/20"
                />
                {/* Vertical connecting hairline on mobile */}
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute top-3.5 bottom-6 left-3.5 w-px bg-white/15"
                />
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="relative flex sm:block items-start gap-3.5">
                    <div className="w-7 h-7 rounded bg-[#EA6A12] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 sm:mb-3 tabular-nums relative z-10">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2.5 sm:mb-3">
                Profissionais Certificados
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-lg">
                Nossa equipe atua com uniformes identificados, ferramentas calibradas e rigorosos
                padrões de segurança em residências e ambientes corporativos.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-200 mb-5">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Técnicos habilitados com certificação NR-10 e NR-35</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Atendimento limpo com proteção de pisos e móveis</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Nota fiscal e garantia formal de 90 dias</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="text-sm font-semibold text-[#EA6A12] hover:text-orange-400 transition-colors py-1 cursor-pointer"
              >
                Saiba Mais &rsaquo;
              </button>
            </div>
          </div>

          {/* Right Column: Team Photo Split + 2 Value Highlights */}
          <div className="lg:col-span-6 space-y-8 sm:space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 items-center bg-[#112240] border border-white/10 rounded-xl p-5 sm:p-6">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                  Equipe Própria Especializada
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  Sem terceirizações improvisadas. Você sabe exatamente quem entra na sua casa ou
                  empresa, com horário marcado e rastreamento de chegada.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('sobre')}
                  className="text-sm font-semibold text-[#EA6A12] hover:text-orange-400 transition-colors py-1 cursor-pointer"
                >
                  Conheça Nossa História &rsaquo;
                </button>
              </div>
              <div className="rounded-lg overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-slate-800">
                <SmartImage
                  src={IMAGES.teamSpecialists}
                  alt="Equipe uniformizada de técnicos especialistas da Cevos"
                  fallbackTitle="Equipe Cevos"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white mb-1">
                    Rápido e Confiável
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Agendamento no mesmo dia ou plantão emergencial com chegada média de 60 minutos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <BadgeDollarSign className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white mb-1">
                    Preço Transparente
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Orçamento claro antes da execução, sem surpresas ou taxas ocultas na fatura.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEPOIMENTOS — Single-card carousel on mobile, 3-card row on md+ */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <h2 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight">
            Depoimentos de Clientes
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setTestimonialIndex(
                  (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-lg bg-[#112240] border border-white/10 text-slate-200 hover:text-white hover:border-[#EA6A12] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
              }
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-lg bg-[#112240] border border-white/10 text-slate-200 hover:text-white hover:border-[#EA6A12] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleTestimonials.map((item, idx) => (
            <article
              key={item.id}
              className={`bg-white text-slate-900 rounded-xl p-5 sm:p-6 flex-col justify-between shadow-sm ${
                idx === 0 ? 'flex' : 'hidden md:flex'
              }`}
            >
              <div>
                <Quote className="w-6 h-6 text-[#EA6A12] mb-3" aria-hidden="true" />
                <p className="text-sm text-slate-700 leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <div className="font-display text-sm font-bold text-[#0A192F]">
                  {item.name}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  <span>{item.role}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-5 sm:mt-6">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTestimonialIndex(idx)}
              aria-label={`Ver depoimento ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === testimonialIndex
                  ? 'w-6 bg-[#EA6A12]'
                  : 'w-2.5 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 6. BOTTOM CONVERSION BANNER */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-12 sm:pb-16">
        <div className="bg-[#EA6A12] rounded-xl px-5 py-6 sm:px-10 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="text-center sm:text-left">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight text-balance">
              Resolva Sua Manutenção Hoje Mesmo
            </h2>
            <p className="text-sm text-orange-50 mt-1">
              Atendimento rápido para residências, escritórios, lojas e condomínios.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('orcamento')}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-3 bg-white hover:bg-slate-100 text-[#0A192F] font-display font-bold text-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A192F] min-h-[44px]"
          >
            Agendar Serviço Agora
          </button>
        </div>
      </section>
    </div>
  );
}
