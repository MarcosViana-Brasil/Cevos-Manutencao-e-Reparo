import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Atendimento Residencial',
    message: '',
  });
  const [error, setError] = useState('');
  const [sentProtocol, setSentProtocol] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formState.name.trim().length < 2) {
      setError('Informe seu nome para podermos responder.');
      return;
    }
    if (!formState.email.includes('@') || !formState.email.includes('.')) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }
    if (formState.message.trim().length < 10) {
      setError('Escreva uma mensagem com pelo menos 10 caracteres descrevendo sua necessidade.');
      return;
    }

    setError('');
    setSentProtocol(`MSG-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormState({
      name: '',
      email: '',
      phone: '',
      subject: 'Atendimento Residencial',
      message: '',
    });
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#EA6A12] mb-2">
            Central de Atendimento
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance mb-3">
            Fale Conosco
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Dúvidas sobre cobertura, contratos empresariais ou solicitações de manutenção? Nossa
            equipe responde rapidamente pelos canais abaixo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#112240] border border-white/10 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Telefone e Plantão 24h
                  </h2>
                  <p className="text-sm text-slate-300 tabular-nums mt-0.5">(11) 3456-7890</p>
                  <p className="text-sm text-[#EA6A12] font-semibold tabular-nums">
                    WhatsApp: (11) 99876-5432
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    E-mail Comercial e Suporte
                  </h2>
                  <p className="text-sm text-slate-300 mt-0.5">contato@cevos.com.br</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Para cotações B2B: empresas@cevos.com.br
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Base Operacional
                  </h2>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Av. Paulista, 1420 · Bela Vista, São Paulo - SP
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Atendemos Capital e Grande São Paulo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#EA6A12]/15 border border-[#EA6A12]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#EA6A12]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Horário de Atendimento
                  </h2>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Segunda a Sábado: 07h30 às 20h00
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Plantão emergencial 24h todos os dias
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-5 sm:p-8 shadow-sm">
            {sentProtocol ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0A192F]">
                  Mensagem Enviada
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Recebemos sua mensagem sob o registro{' '}
                  <span className="font-bold text-[#0A192F] tabular-nums">{sentProtocol}</span>.
                  Um especialista responderá em breve.
                </p>
                <button
                  type="button"
                  onClick={() => setSentProtocol(null)}
                  className="px-5 py-2.5 bg-[#0A192F] hover:bg-[#112240] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Enviar Outra Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#0A192F] mb-1">
                  Envie uma Mensagem
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Preencha os campos abaixo e retornaremos pelo canal de sua preferência.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-600 mb-1">
                      Nome Completo *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Seu nome"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-600 mb-1">
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-600 mb-1">
                      E-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="voce@exemplo.com.br"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-600 mb-1">
                      Assunto
                    </label>
                    <select
                      id="contact-subject"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                    >
                      <option>Atendimento Residencial</option>
                      <option>Contrato para Empresa / Condomínio</option>
                      <option>Dúvida sobre Garantia ou Nota Fiscal</option>
                      <option>Trabalhe Conosco</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-600 mb-1">
                    Mensagem *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Como podemos ajudar?"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full p-3.5 rounded-lg border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#EA6A12]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 bg-[#EA6A12] hover:bg-[#D15808] text-white font-display font-bold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
