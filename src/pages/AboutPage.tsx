import { Building2, Check, Home, ShieldCheck, Truck, Award } from 'lucide-react';
import { COMPANY_METRICS, IMAGES, PageId } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="py-10 sm:py-16">
      {/* Intro Split */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#EA6A12]">
              Sobre a Cevos · Desde 2009
            </p>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance leading-[1.1]">
              Engenharia Prática para Resolver o Seu Dia a Dia
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Nascemos com o propósito de eliminar a dor de cabeça na hora de contratar manutenção.
              Em vez de depender de agendamentos incertos ou múltiplos prestadores, entregamos uma
              única equipe técnica própria para resolver elétrica, hidráulica e reparos gerais com
              rapidez e limpeza.
            </p>
            <div className="pt-4 grid grid-cols-3 gap-2.5 sm:gap-4 border-t border-white/15">
              {COMPANY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'border-l border-white/15 pl-2.5 sm:pl-4' : ''}
                >
                  <div className="font-display text-lg sm:text-2xl font-extrabold text-[#EA6A12] tabular-nums whitespace-nowrap">
                    {metric.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-300 leading-snug mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] sm:min-h-[300px] rounded-xl overflow-hidden border border-white/10 bg-[#112240]">
              <SmartImage
                src={IMAGES.teamSpecialists}
                alt="Time de especialistas uniformizados da Cevos"
                fallbackTitle="Equipe Cevos"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Residencial vs Empresarial */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Dois Modos de Atendimento, o Mesmo Padrão de Qualidade
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Estrutura dedicada tanto para o conforto da sua família quanto para a continuidade do
            seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white text-slate-900 rounded-xl p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-orange-50 border border-[#EA6A12]/25 flex items-center justify-center mb-4">
                <Home className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0A192F] mb-2">
                Para Sua Casa ou Apartamento
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Visitas ágeis com hora marcada, proteção de ambientes com lonas limpas e resolução
                de múltiplas pendências em uma única passagem.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 mb-6">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>Identificação prévia do técnico por foto e documento</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>Orçamento aprovado antes de qualquer execução</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>Parcelamento facilitado e garantia de 90 dias</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('orcamento')}
              className="w-full py-3 px-4 rounded-lg bg-[#0A192F] hover:bg-[#112240] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Simular Orçamento Residencial
            </button>
          </div>

          <div className="bg-white text-slate-900 rounded-xl p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-orange-50 border border-[#EA6A12]/25 flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0A192F] mb-2">
                Para Empresas, Lojas e Condomínios
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Manutenção corretiva prioritária e cronogramas preventivos fora do horário de pico
                para que sua operação nunca pare.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 mb-6">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>Faturamento via boleto / NF-e para pessoa jurídica</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>SLA prioritário de atendimento em até 60 minutos</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#EA6A12] shrink-0" aria-hidden="true" />
                  <span>Laudos técnicos e conformidade NR-10 / NR-35</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('orcamento')}
              className="w-full py-3 px-4 rounded-lg bg-[#EA6A12] hover:bg-[#D15808] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Solicitar Proposta Empresarial
            </button>
          </div>
        </div>
      </section>

      {/* Fleet & Certifications */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#112240] border border-white/10 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 rounded-lg overflow-hidden aspect-[4/3] bg-slate-900">
            <SmartImage
              src={IMAGES.emergencyVan}
              alt="Frota móvel equipada da Cevos pronta para atendimento rápido"
              fallbackTitle="Frota Cevos"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Frota Equipada e Segurança Certificada
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Nossas unidades móveis carregam mais de 180 itens de reposição imediata — de
              disjuntores e cabos certificados pelo INMETRO a registros e vedantes — evitando
              idas demoradas a lojas de materiais.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#0A192F] border border-white/10 rounded-lg p-4">
                <ShieldCheck className="w-5 h-5 text-[#EA6A12] mb-2" aria-hidden="true" />
                <div className="font-display text-sm font-bold text-white">NR-10 e NR-35</div>
                <div className="text-xs text-slate-400 mt-1">
                  Conformidade legal em instalações e altura
                </div>
              </div>
              <div className="bg-[#0A192F] border border-white/10 rounded-lg p-4">
                <Truck className="w-5 h-5 text-[#EA6A12] mb-2" aria-hidden="true" />
                <div className="font-display text-sm font-bold text-white">Estoque Móvel</div>
                <div className="text-xs text-slate-400 mt-1">
                  Peças originais direto na visita técnica
                </div>
              </div>
              <div className="bg-[#0A192F] border border-white/10 rounded-lg p-4">
                <Award className="w-5 h-5 text-[#EA6A12] mb-2" aria-hidden="true" />
                <div className="font-display text-sm font-bold text-white">Garantia 90 Dias</div>
                <div className="text-xs text-slate-400 mt-1">
                  Cobertura total sobre mão de obra executada
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
