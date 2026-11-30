/**
 * Chaveiro Codificado - Landing Page Otimizada para Conversão
 * Estratégia: Prova social, urgência, CTAs verdes, cards clicáveis, link tel
 */

import { useState, useEffect } from 'react';
import { Fingerprint } from 'lucide-react';

export default function Home() {
  const whatsappLink = "https://wa.me/5562981650264?text=Vim%20do%20anúncio%2C%20preciso%20de%20ajuda%20com%20chave";
  const phoneLink = "tel:+5562981650264";
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);
  const imageBase = import.meta.env.BASE_URL.replace(/\/+$/, "") + "/";
  const logoSrc = `${imageBase}images/chaveiro-codificado-logo-web.png`;

  // Mostrar botão flutuante após 300px de scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingBtn(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const reviews = [
    {
      name: "Laura",
      text: "Meu carro travou a chave e não conseguia abrir. Chamei o Chaveiro Codificado e resolveu em 15 minutos, sem danificar nada. Muito profissional!",
      rating: 5,
      icon: "👩",
    },
    {
      name: "Victor Santos",
      text: "Perdi a chave da moto às 2 da manhã. Liguei e ele atendeu na hora. Chegou em 20 minutos e resolveu tudo. Salvou meu dia!",
      rating: 5,
      icon: "👨",
    },
    {
      name: "Kennedy Duarte",
      text: "Não é caro, é justo. Atendimento humanizado, rápido e sem enrolação. Recomendo muito. Já chamei 3 vezes e sempre perfeito.",
      rating: 5,
      icon: "👨",
    },
  ];

  const services = [
    {
      icon: "🔑",
      title: "Chaves de veículos e motos",
      desc: "Codificação, chave de moto e reposição de chave de carro, digital ou presencial.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola,+vim+do+site.+Preciso+de+um+chaveiro+para+o+meu+carro/moto",
    },
    {
      icon: "🚨",
      title: "Emergência / chave perdida",
      desc: "Perdeu a chave ou ficou na mão? Atendimento rápido pra resolver ainda hoje.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Socorro!+Estou+com+uma+emergencia,+perdi+minha+chave+e+preciso+de+ajuda+agora",
    },
    {
      icon: "🔒",
      title: "Fechaduras",
      desc: "Instalação, troca, reparo e fechaduras eletrônicas, pra casa ou comércio.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola,+vim+do+site.+Preciso+de+um+servico+para+minha+fechadura+(instalacao/reparo)",
    },
    {
      icon: "fingerprint",
      title: "Instalação de fechaduras eletrônicas",
      desc: "Instalação, configuração e manutenção de fechaduras digitais e biométricas para maior praticidade e segurança em sua casa ou empresa.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola!+Vi+o+site+e+gostaria+de+fazer+uma+copia+de+chave",
    },
    {
      icon: "💼",
      title: "Cofres",
      desc: "Instalação, abertura e reparo.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola,+vim+do+site.+Preciso+de+assistencia+tecnica+para+um+cofre",
    },
    {
      icon: "🏠",
      title: "Residencial e predial",
      desc: "Atendimento para casas, condomínios e edifícios.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola,+vim+do+site.+Preciso+de+um+chaveiro+para+minha+casa/predio",
    },
    {
      icon: "⚙️",
      title: "Outros serviços",
      desc: "Entrega, travas de janela e reparos gerais.",
      link: "https://api.whatsapp.com/send/?phone=5562981650264&text=Ola,+vim+do+site+e+preciso+de+um+servico+de+chaveiro.+Podem+me+ajudar?",
    },
  ];

  const renderServiceIcon = (icon: string) => {
    if (icon === "fingerprint") {
      return <Fingerprint className="w-8 h-8 text-[#10b981]" />;
    }
    return icon;
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white pb-20 sm:pb-0">
      {/* Header Fixo com Link Tel */}
      <header className="fixed top-0 left-0 right-0 bg-[#0f0f0f]/95 backdrop-blur-lg z-50 border-b border-[#333333] py-3 sm:py-4">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center gap-2 sm:gap-3">
          <div className="logo shrink-0">
            <img
              src={logoSrc}
              alt="Chaveiro Codificado 24 horas"
              className="h-10 sm:h-12 w-auto max-w-[150px] sm:max-w-[190px] object-contain"
            />
          </div>
          <div className="flex gap-2 sm:gap-3 items-center">
            {/* Botão de Ligação - Sempre Visível no Mobile e Desktop */}
            <a
              href={phoneLink}
              className="bg-[#ffd700] text-black px-3 sm:px-6 py-2 sm:py-2 rounded font-bold text-xs sm:text-sm hover:bg-[#ffed4e] transition-all hover:shadow-lg hover:-translate-y-0.5 shadow-md shadow-[#ffd700]/30 min-h-[44px] flex items-center justify-center"
              aria-label="Ligar para Chaveiro Codificado"
            >
              <span className="hidden sm:inline">📞 62 98165-0264</span>
              <span className="sm:hidden">📞</span>
            </a>
            {/* Botão WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#10b981] text-white px-3 sm:px-6 py-2 sm:py-2 rounded font-bold text-xs sm:text-sm hover:bg-[#059669] transition-all hover:shadow-lg hover:-translate-y-0.5 shadow-md shadow-[#10b981]/30 min-h-[44px] flex items-center justify-center"
              aria-label="Chamar no WhatsApp"
            >
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">💬</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Manchete Matadora */}
      <section className="pt-20 sm:pt-28 pb-8 sm:pb-12 px-4 text-center min-h-screen sm:min-h-screen flex items-center justify-center relative overflow-hidden" style={{
        backgroundImage: `url(${imageBase}images/aaa.jpeg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}>
        {/* Dark Overlay - Gradiente inteligente 60-68% opacidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,12,0.60)] via-[rgba(10,10,12,0.65)] to-[rgba(10,10,12,0.68)]"></div>
        
        {/* Conteúdo da Hero */}
        <div className="max-w-2xl mx-auto relative z-10">
          {/* Proposta de Valor "Pá-Pum" */}
          <div className="mb-2 sm:mb-4 inline-block bg-[#10b981]/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#10b981]/50">
            <p className="text-[#10b981] font-bold text-xs sm:text-sm">
              ✓ Chaveiro 24h • Resolvemos no Local • Goiânia e Aparecida
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2 sm:mb-4 leading-tight">
            Chave perdida, travada ou sem código? Socorro rápido 24h para veículos, residências e empresas.
          </h2>
          <p className="text-xs sm:text-lg md:text-xl text-gray-300 mb-4 sm:mb-6 leading-relaxed">
            Chaveiro codificado e abertura técnica no local em Goiânia e Aparecida de Goiânia. Atendimento imediato sem danificar sua fechadura.
          </p>
          <div className="flex justify-center gap-1 sm:gap-2 mb-4 sm:mb-6 flex-wrap text-xs sm:text-base text-[#ffd700] font-semibold">
            <span>Nota 4.9 no Google</span>
            <span className="hidden sm:inline">·</span>
            <span>Atendimento a domicílio</span>
            <span className="hidden sm:inline">·</span>
            <span>Chegamos em no máximo 25 minutos</span>
          </div>

          {/* CTA Principal - Verde WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#10b981] text-white px-6 sm:px-8 py-3 sm:py-4 rounded font-bold text-sm sm:text-lg hover:bg-[#059669] transition-all hover:shadow-xl hover:-translate-y-1 uppercase tracking-wide shadow-lg shadow-[#10b981]/30 min-h-[44px] flex items-center justify-center"
          >
            💬 Chamar no WhatsApp agora
          </a>
        </div>
      </section>

      {/* Categorias de Serviço - Cards Inteiros Clicáveis */}
      <section className="py-16 px-4 bg-[#0a0b0e] relative">
        {/* Radial Glow Sutil - Verde escuro ao fundo */}
        <div className="absolute inset-0 opacity-30 pointer-events-none" style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
        }}></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
            O que você precisa resolver agora?
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Atendimento rápido para os principais problemas com chaves e fechaduras
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <a
                key={idx}
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1a1a1a] border border-[#333333] rounded-lg p-6 hover:border-[#10b981] hover:-translate-y-2 transition-all hover:shadow-lg hover:shadow-[#10b981]/30 cursor-pointer block group relative overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="mb-3">
                      {typeof service.icon === 'string' && service.icon !== 'fingerprint' ? (
                        <div className="text-3xl">{service.icon}</div>
                      ) : (
                        <div className="flex items-center">
                          {renderServiceIcon(service.icon)}
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#10b981] mb-3 group-hover:text-[#ffd700] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <div className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                    💬
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#333333] relative z-10">
                  <div className="bg-gradient-to-r from-[#10b981]/20 to-[#10b981]/10 border border-[#10b981]/60 rounded-lg px-3 py-2.5 flex items-center justify-between group-hover:from-[#10b981]/40 group-hover:to-[#10b981]/30 group-hover:border-[#10b981] transition-all duration-200 group-hover:shadow-lg group-hover:shadow-[#10b981]/40">
                    <span className="text-base font-bold text-[#10b981] group-hover:text-[#ffd700] transition-colors flex items-center gap-2">
                      <span className="text-lg">💬</span>
                      Solicitar
                    </span>
                    <span className="text-xl text-[#10b981] group-hover:text-[#ffd700] transition-colors group-hover:translate-x-1 duration-200">→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trabalhos Recentes */}
      <section className="py-12 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">Trabalhos Recentes</h2>
            <p className="text-zinc-400">Instalações de fechaduras eletrônicas realizadas com perfeição.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-xl border border-zinc-800">
              <img 
                src={`${imageBase}images/WhatsApp Image 2026-08-12 at 18.16.40.jpeg`}
                alt="Fechadura Eletrônica Intelbras instalada" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 aspect-[9/16]"
              />
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-800">
              <img 
                src={`${imageBase}images/WhatsApp Image 2026-08-12 at 18.16.40r.jpeg`}
                alt="Instalação de fechadura digital porta de madeira" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 aspect-[9/16]"
              />
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-800 relative bg-zinc-900">
              <video 
                src={`${imageBase}images/WhatsApp Video 2026-08-12 at 18.16.17.mp4`}
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover pointer-events-none aspect-[9/16]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 px-4 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Por que chamar o Chaveiro Codificado
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: "⏰",
                title: "Atendimento 24 horas, todos os dias",
              },
              {
                icon: "🚗",
                title: "Vamos até você — atendimento a domicílio",
              },
              {
                icon: "⚡",
                title: "Chave codificada na hora, sem precisar rebocar o carro",
              },
              {
                icon: "💬",
                title: "Orçamento sem compromisso pelo WhatsApp",
              },
            ].map((diff, idx) => (
              <div
                key={idx}
                className="bg-[#0f0f0f] border-l-4 border-[#10b981] p-6 rounded hover:translate-x-1 transition-all hover:shadow-lg hover:shadow-[#10b981]/10"
              >
                <div className="text-3xl mb-3">{diff.icon}</div>
                <h3 className="text-lg font-bold text-white">
                  {diff.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Foto 3 - Autoridade Técnica: Codificação Ford Ranger */}
          <div className="mt-12 pt-12 border-t border-[#333333]">
            <h3 className="text-2xl font-bold text-center mb-8 text-[#ffd700]">
              Tecnologia Profissional em Ação
            </h3>
            <div className="flex justify-center">
              <div className="w-full md:w-2/3 lg:w-1/2 h-96 rounded-lg overflow-hidden shadow-lg shadow-[#10b981]/20 border border-[#333333]">
                <img
                  src={`${imageBase}images/keying-automotive.jpg`}
                  alt="Codificação de chave automotiva no local com scanner profissional em Goiânia e Aparecida"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Credibilidade - Estrutura Real */}
      <section className="py-16 px-4 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Estrutura Real • Loja Física em Goiânia e Aparecida
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Atendimento móvel de urgência onde você estiver ou direto em nossa loja física profissional, equipada para resolver qualquer problema com chaves e fechaduras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Foto 1 - Fachada com altura fixa e object-fit cover */}
            <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg shadow-[#10b981]/20 border border-[#333333]">
              <img
                src={`${imageBase}images/loja-fachada.webp`}
                alt="Fachada da loja física Chaveiro Codificado em Goiânia"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Foto 2 - Balcão Interno com altura fixa e object-fit cover */}
            <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg shadow-[#10b981]/20 border border-[#333333]">
              <img
                src={`${imageBase}images/loja-interior.png`}
                alt="Interior da loja física Chaveiro Codificado com balcão e painel de chaves em Goiânia"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Prova Social - 3 Avaliações */}
      <section className="py-16 px-4 bg-[#0a0b0e]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Quem já chamou, recomenda
          </h2>
          <div className="text-center mb-12">
            <div className="inline-block bg-[#10b981]/20 px-4 py-2 rounded-full border border-[#10b981]/50">
              <p className="text-[#10b981] font-bold text-sm">
                ⭐ 4.9 no Google • 23 avaliações • 22 com 5 estrelas
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-[#0f0f0f] border border-[#333333] rounded-lg p-6 hover:border-[#10b981] transition-all hover:shadow-lg hover:shadow-[#10b981]/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">{review.icon}</div>
                  <div>
                    <p className="font-bold text-white">{review.name}</p>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <span key={i} className="text-[#ffd700]">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#10b981] text-white px-8 py-4 rounded font-bold text-lg hover:bg-[#059669] transition-all hover:shadow-xl hover:-translate-y-1 uppercase tracking-wide shadow-lg shadow-[#10b981]/30"
            >
              💬 Você também pode confiar - Chame agora
            </a>
          </div>
        </div>
      </section>

      {/* Área de Atendimento */}
      <section className="py-16 px-4 bg-[#111318] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Atendemos toda a região
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Cobertura completa em Goiânia e Aparecida de Goiânia. Atendimento a domicílio, rápido e sem enrolação.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#10b981] text-white px-8 py-4 rounded font-bold text-lg hover:bg-[#059669] transition-all hover:shadow-xl hover:-translate-y-1 uppercase tracking-wide shadow-lg shadow-[#10b981]/30"
          >
            💬 Precisa de atendimento? Chame agora
          </a>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#0a0b0e] to-[#111318] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Não fique na mão
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Chame agora no WhatsApp e resolva sua chave ou fechadura ainda hoje.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#10b981] text-white px-8 py-4 rounded font-bold text-lg hover:bg-[#059669] transition-all hover:shadow-xl hover:-translate-y-1 uppercase tracking-wide shadow-lg shadow-[#10b981]/30"
          >
            💬 Chamar no WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111318] border-t border-[#333333] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <img
                src={logoSrc}
                alt="Chaveiro Codificado 24 horas"
                className="h-16 w-auto max-w-[220px] object-contain object-left"
              />
            </div>
            <div className="text-gray-300">
              <p className="mb-2">
                <a href={phoneLink} className="hover:text-[#10b981] transition-colors">
                  📞 62 98165-0264
                </a>
              </p>
              <p className="mb-2">📍 Goiânia e Aparecida de Goiânia</p>
              <p>🕐 Atendimento 24 horas</p>
            </div>
            <div className="text-gray-300">
              <p>
                Instagram:{" "}
                <a
                  href="https://instagram.com/chaveirocodificado"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10b981] hover:text-[#ffd700] transition-colors"
                >
                  @chaveirocodificado
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-[#333333] pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2026 Chaveiro Codificado. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante WhatsApp Sticky com Bounce - Visível após 300px de scroll */}
      {showFloatingBtn && (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 w-16 h-16 bg-[#10b981] rounded-full flex items-center justify-center shadow-lg hover:bg-[#059669] hover:scale-110 transition-all z-40 hover:shadow-xl hover:shadow-[#10b981]/40 animate-bounce"
          aria-label="Chamar no WhatsApp"
        >
          <span className="text-2xl">💬</span>
        </a>
      )}
    </div>
  );
}
