import { useState, useEffect } from 'react';

import imgBg from "../../imports/LandingPageNUtria/f538d880815f2713f214d37fb2e1bb9a7a8ba12d.png";
import imgTeam from "../../imports/LandingPageNUtria/f3ca999c9bc3e30c6572b7867417078595ec2b28.png";
import imgAvatar16 from "../../imports/LandingPageNUtria/9b19bc03f645625ddb77cba0433d55782d515d52.png";
import imgAvatar25 from "../../imports/LandingPageNUtria/0e6eadbacda221fc45e1a6ae68b1aebc124dd548.png";
import imgAvatar8 from "../../imports/LandingPageNUtria/5f8ea6b9caf08d167684ed154ad8a85f97b6913b.png";
import imgAvatar6 from "../../imports/LandingPageNUtria/a0b846e76cae6700516f401c2b0ddceeb96a6402.png";
import imgLogo from "../../imports/LandingPageNUtria/13a3056f8ed63916b41bc3290ec6b427519ea179.png";
import svgPaths from "../../imports/LandingPageNUtria/svg-92o6jtmcom";

interface LandingPageProps {
  onNavigateToLogin?: () => void;
  onNavigateToRegister?: () => void;
}

/* ── Small reusable pieces ─────────────────────────────────────── */

function CheckSVG() {
  return (
    <div className="relative shrink-0 mt-[3px]" style={{ width: 16, height: 16 }}>
      <svg fill="none" viewBox="0 0 16 16" className="absolute inset-0 size-full">
        <g clipPath="url(#ck)">
          <path d={svgPaths.p30769300} fill="#2D8B57" fillOpacity="0.15" />
          <path d="M4.5 8.5L6.8 10.8L11.5 5.5" stroke="#2D8B57" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
        <defs><clipPath id="ck"><rect width="16" height="16" fill="white" /></clipPath></defs>
      </svg>
    </div>
  );
}

function StarRow() {
  return (
    <div className="flex gap-[2px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d={svgPaths.p33355e00} fill="#E8A045" />
        </svg>
      ))}
    </div>
  );
}

function QuoteSVG({ color }: { color: string }) {
  return (
    <div style={{ width: 36, height: 28 }}>
      <svg fill="none" viewBox="0 0 36 28" className="size-full">
        <g clipPath="url(#qm)">
          <path d={svgPaths.p16d43f00} fill={color} fillOpacity="0.35" />
        </g>
        <defs><clipPath id="qm"><rect width="36" height="28" fill="white" /></clipPath></defs>
      </svg>
    </div>
  );
}

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  borderColor: string;
  quoteColor: string;
}

function TestimonialCard({ quote, name, role, avatar, borderColor, quoteColor }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-[24px] p-8 flex flex-col justify-between shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] border border-[rgba(112,162,136,0.15)]">
      <div>
        <QuoteSVG color={quoteColor} />
        <p className="mt-4 text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15, lineHeight: 1.75 }}>
          {quote}
        </p>
      </div>
      <div className="flex items-center gap-4 mt-6 pt-5 border-t border-[rgba(112,162,136,0.15)]">
        <div className="relative shrink-0 size-[52px] rounded-full overflow-hidden"
          style={{ border: `1.6px solid ${borderColor}`, padding: 3 }}>
          <img src={avatar} alt={name} className="w-full h-full object-cover rounded-full" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#1a2e23] truncate" style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 15 }}>{name}</p>
          <p className="text-[#7a9a88] truncate" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 13 }}>{role}</p>
        </div>
        <StarRow />
      </div>
    </div>
  );
}

/* ── Main component ─────────────────────────────────────────────── */

export default function LandingPage({ onNavigateToLogin, onNavigateToRegister }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('principal');

  /* Track active section on scroll */
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120; // nav height + small buffer
      const sectionIds = ['sobre-nosotros', 'testimonios', 'planes'];
      let current = 'principal';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('principal');
    setMobileMenuOpen(false);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-[#f4f9f6] min-h-screen">

      {/* ── NAVBAR ──────────────────────────────────────────────── */}
      <nav className="bg-[#2d8b57] sticky top-0 z-50 shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-[40px] flex items-center justify-between h-[72px] md:h-[88px]">

          {/* Logo — scrolls to top */}
          <button onClick={scrollToTop}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity shrink-0">
            <div className="relative size-[52px] md:size-[64px] shrink-0">
              <div className="bg-[rgba(255,255,255,0.18)] rounded-full size-full flex items-center justify-center overflow-hidden"
                style={{ border: '1.6px solid rgba(255,255,255,0.55)', boxShadow: '0 0 0 4px rgba(255,255,255,0.1)' }}>
                <img src={imgLogo} alt="NutrIA Logo" className="h-[82%] w-[82%] object-contain" style={{ marginLeft: '-10%' }} />
              </div>
            </div>
            <span className="text-white"
              style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: '-0.5px' }}>
              NutrIA
            </span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-10">
            {[
              { label: 'Principal',       sectionId: 'principal',       action: scrollToTop },
              { label: 'Sobre Nosotros',  sectionId: 'sobre-nosotros',  action: () => scrollTo('sobre-nosotros') },
              { label: 'Testimonios',     sectionId: 'testimonios',     action: () => scrollTo('testimonios') },
              { label: 'Planes',          sectionId: 'planes',          action: () => scrollTo('planes') },
            ].map(({ label, sectionId, action }) => {
              const isActive = activeSection === sectionId;
              return (
                <button key={label} onClick={action}
                  className={`text-white cursor-pointer transition-all relative ${isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'}`}
                  style={{
                    fontFamily: isActive ? "'Alexandria:SemiBold', sans-serif" : "'Alexandria:Regular', sans-serif",
                    fontWeight: isActive ? 600 : 400,
                    fontSize: 15,
                  }}>
                  {label}
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full transition-all duration-300"
                    style={{ opacity: isActive ? 1 : 0, transform: isActive ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left' }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Login btn + hamburger */}
          <div className="flex items-center gap-3">
            <button onClick={onNavigateToLogin}
              className="hidden md:flex bg-[#2467b8] text-white items-center px-6 py-[10px] rounded-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              style={{ fontFamily: "'Alexandria:Medium', sans-serif", fontWeight: 500, fontSize: 15 }}>
              Iniciar Sesión / Regístrate
            </button>
            <button onClick={onNavigateToLogin}
              className="md:hidden bg-[#2467b8] text-white px-4 py-2 rounded-[12px] cursor-pointer hover:opacity-90 transition-opacity"
              style={{ fontFamily: "'Alexandria:Medium', sans-serif", fontSize: 13 }}>
              Entrar
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-1 cursor-pointer">
              {mobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#2d8b57] border-t border-[rgba(255,255,255,0.2)] px-6 py-4 flex flex-col gap-1">
            {[
              { label: 'Principal',       sectionId: 'principal',       action: scrollToTop },
              { label: 'Sobre Nosotros',  sectionId: 'sobre-nosotros',  action: () => scrollTo('sobre-nosotros') },
              { label: 'Testimonios',     sectionId: 'testimonios',     action: () => scrollTo('testimonios') },
              { label: 'Planes',          sectionId: 'planes',          action: () => scrollTo('planes') },
            ].map(({ label, sectionId, action }) => {
              const isActive = activeSection === sectionId;
              return (
                <button key={label} onClick={action}
                  className="text-left py-3 cursor-pointer border-b border-[rgba(255,255,255,0.1)] last:border-0 transition-all"
                  style={{
                    color: 'white',
                    opacity: isActive ? 1 : 0.7,
                    fontFamily: isActive ? "'Alexandria:SemiBold', sans-serif" : "'Alexandria:Regular', sans-serif",
                    fontWeight: isActive ? 600 : 400,
                    fontSize: 16,
                  }}>
                  {isActive && <span className="mr-2 text-[#a8f0c8]">▸</span>}
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section id="principal" className="relative overflow-hidden" style={{ minHeight: 'clamp(560px, 80vh, 743px)' }}>
        <div className="absolute inset-0">
          <img src={imgBg} alt="" className="w-full h-full object-cover object-center pointer-events-none" />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(152.708deg, rgba(45, 139, 87, 0.82) 0%, rgba(10, 30, 20, 0.72) 100%)' }} />

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-32"
          style={{ minHeight: 'clamp(560px, 80vh, 743px)' }}>
          {/* Badge */}
          <div className="flex items-center gap-2 bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.25)] rounded-full px-5 py-2 mb-8">
            <div className="bg-[#62be68] rounded-full size-2 shrink-0" />
            <span className="text-[rgba(255,255,255,0.92)]"
              style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 14 }}>
              Plataforma de nutrición con inteligencia artificial
            </span>
          </div>

          {/* Heading */}
          <div className="mb-6">
            <p className="text-white"
              style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, letterSpacing: '-2px', lineHeight: 1.08, fontSize: 'clamp(38px, 6.5vw, 69px)' }}>
              Nutrición Inteligente
            </p>
            <p style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, letterSpacing: '-2px', lineHeight: 1.08, fontSize: 'clamp(38px, 6.5vw, 69px)', color: '#a8f0c8' }}>
              para tu dIA
            </p>
          </div>

          {/* Subtext */}
          <p className="text-[rgba(255,255,255,0.85)] max-w-[520px] mb-10"
            style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 'clamp(16px, 2vw, 20px)', lineHeight: 1.75 }}>
            Da tu primer paso hacia una nueva forma de mantenerte saludable — planes personalizados con IA para toda tu familia.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm sm:max-w-none sm:w-auto">
            <button onClick={onNavigateToRegister}
              className="bg-[#2467b8] text-white px-8 py-4 rounded-[16px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer"
              style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 18, minWidth: 200 }}>
              Comenzar Gratis
            </button>
            <button onClick={() => scrollTo('planes')}
              className="bg-[rgba(255,255,255,0.15)] border border-[rgba(255,255,255,0.3)] text-white px-8 py-4 rounded-[16px] hover:bg-[rgba(255,255,255,0.25)] transition-colors cursor-pointer"
              style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 18, minWidth: 160 }}>
              Ver Planes
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────────── */}
      <section id="sobre-nosotros" className="bg-[#f4f9f6] py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[150px]">
          {/* Label */}
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-[#2d8b57] h-px w-12 shrink-0" />
            <span className="text-[#2d8b57] uppercase tracking-[3px] whitespace-nowrap"
              style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>
              Nuestra Historia
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            {/* Left text */}
            <div className="flex flex-col gap-7">
              <h2 style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.12, fontSize: 'clamp(30px, 4vw, 46px)', color: '#1a2e23' }}>
                {`¿Quiénes `}<span style={{ color: '#2d8b57' }}>Somos?</span>
              </h2>
              <p className="text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 18, lineHeight: 1.8 }}>
                Nosotros somos{' '}
                <strong style={{ fontFamily: "'Alexandria:Bold', sans-serif", color: '#1a2e23' }}>ConsultorIA</strong>,
                una startup fundada en 2026 por estudiantes de la Universidad Peruana de Ciencias Aplicadas,
                dedicada al desarrollo de soluciones de software que integran inteligencia artificial como parte central del producto.
              </p>
              <p className="text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 18, lineHeight: 1.8 }}>
                <strong style={{ fontFamily: "'Alexandria:Bold', sans-serif", color: '#1a2e23' }}>NutrIA</strong>
                {' '}es nuestra plataforma web interactiva, intuitiva y multiplataforma diseñada para brindar apoyo y seguimiento nutricional a padres de familia, jóvenes universitarios y adultos mayores.
              </p>

              {/* Stats */}
              <div className="border-t border-b border-[rgba(45,139,87,0.2)] py-6 grid grid-cols-3 gap-4">
                {[
                  { value: '2026', label: 'Fundación' },
                  { value: '3', label: 'Segmentos atendidos' },
                  { value: '100%', label: 'IA integrada' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="text-[#2d8b57]" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1 }}>{value}</div>
                    <div className="text-[#5a7a68] mt-1" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 13 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* CTA row */}
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 16 }}>
                  ¿Deseas saber más sobre nosotros?
                </span>
                <button className="bg-[#2467b8] text-white px-5 py-3 rounded-[16px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                  style={{ fontFamily: "'Alexandria:Medium', sans-serif", fontWeight: 500, fontSize: 16 }}>
                  Conócenos →
                </button>
              </div>
            </div>

            {/* Right image */}
            <div className="relative mt-8 lg:mt-0">
              <div className="absolute inset-0 translate-x-4 translate-y-3 bg-[#2d8b57] opacity-30 rounded-[24px]" />
              <div className="absolute inset-0 translate-x-2 translate-y-1 bg-[#eaecf5] opacity-50 rounded-[24px]" />
              <div className="relative rounded-[24px] overflow-hidden shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] aspect-square">
                <img src={imgTeam} alt="Equipo NutrIA" className="w-full h-full object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-6 -left-4 md:-left-8 bg-white flex items-center gap-3 px-4 py-3 rounded-[16px] shadow-[0px_20px_25px_0px_rgba(0,0,0,0.1),0px_8px_10px_0px_rgba(0,0,0,0.1)]">
                <div className="bg-[#e4ffdb] rounded-[12px] size-10 flex items-center justify-center text-xl shrink-0">🥗</div>
                <div>
                  <p className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>Nutrición con IA</p>
                  <p className="text-[#5a7a68]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 11 }}>Personalizada para ti</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section id="testimonios" className="bg-[#1a2e23] py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[150px]">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-[#62be68] h-px w-12 opacity-50" />
              <span className="text-[#83f0c1] uppercase tracking-[3px]"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>
                Testimonios
              </span>
              <div className="bg-[#62be68] h-px w-12 opacity-50" />
            </div>
            <h2 className="text-white" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.12, fontSize: 'clamp(28px, 4vw, 46px)' }}>
              Lo que dicen nuestros usuarios
            </h2>
            <p className="text-[rgba(255,255,255,0.6)] mt-4 max-w-[480px] mx-auto"
              style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 18, lineHeight: 1.75 }}>
              Historias reales de personas que mejoraron su nutrición con NutrIA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TestimonialCard
              quote="Sinceramente no esperaba que me gustara tanto. Vivo sola desde que entré a la universidad y mi alimentación era un desastre. Con NutrIA armo mi plan de la semana en minutos y el dashboard me muestra exactamente qué me está faltando. Lo recomiendo a todas mis compañeras."
              name="Valentina R. — 21 años"
              role="Estudiante de Administración, San Miguel"
              avatar={imgAvatar16}
              borderColor="#2d8b57"
              quoteColor="#2D8B57"
            />
            <TestimonialCard
              quote="Tengo dos hijos y siempre fue un dolor de cabeza organizar las comidas pensando en que sean nutritivas para todos. Con NutrIA ingresé los perfiles de cada uno y me genera recomendaciones para el hogar completo. El dashboard familiar es lo que más uso. ¡Ya no improviso cada día!"
              name="Carmen L. — 34 años"
              role="Madre de familia, Surco"
              avatar={imgAvatar25}
              borderColor="#62be68"
              quoteColor="#62BE68"
            />
            <TestimonialCard
              quote="Lo que más me convenció fue el agente de recomendaciones. Le pones tu perfil y te dice qué comer según lo que necesitas, nada genérico. Yo tenía los niveles de hierro bajos y ni lo sabía. La interfaz es rápida y se ve bien desde el celular. Ya la tienen varios de mi salón."
              name="Diego M. — 23 años"
              role="Estudiante de Ingeniería, Los Olivos"
              avatar={imgAvatar8}
              borderColor="#2467b8"
              quoteColor="#2467B8"
            />
            <TestimonialCard
              quote="Mi hija me la instaló y pensé que no iba a poder usarla, pero la aplicación es muy ordenadita, todo está donde uno espera encontrarlo. Pude registrar mis datos sola y revisé mis métricas sin ayuda. Ya le recomendé a dos amigas del barrio."
              name="Rosa T. — 58 años"
              role="Ama de casa, Jesús María"
              avatar={imgAvatar6}
              borderColor="#2467b8"
              quoteColor="#2467B8"
            />
          </div>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────────────── */}
      <section id="planes" className="bg-[#f4f9f6] py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[150px]">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-[#2d8b57] h-px w-12" />
              <span className="text-[#2d8b57] uppercase tracking-[3px]"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>
                Precios
              </span>
              <div className="bg-[#2d8b57] h-px w-12" />
            </div>
            <h2 className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, letterSpacing: '-1px', lineHeight: 1.12, fontSize: 'clamp(28px, 4vw, 46px)' }}>
              Planes y Precios
            </h2>
            <p className="text-[#5a7a68] mt-4 max-w-[520px] mx-auto"
              style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 18, lineHeight: 1.75 }}>
              Elige el plan que mejor se adapte a tus necesidades y las de tu familia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[960px] mx-auto items-start">
            {/* Free Plan */}
            <div className="bg-[#f8f9fc] rounded-[24px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] p-8 flex flex-col gap-5">
              <div>
                <h3 className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 26, lineHeight: 1.5 }}>Plan Gratuito</h3>
                <div className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, fontSize: 52, lineHeight: 1.1 }}>S/.0</div>
              </div>
              <div className="border-t border-[rgba(70,120,90,0.2)]" />
              <div>
                <p className="text-[#4a7a61] uppercase tracking-[1.5px] mb-4"
                  style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 14 }}>¿Qué incluye?</p>
                <div className="flex flex-col gap-3">
                  {[
                    "Acceso completo a la plataforma",
                    "Dashboard personal de salud",
                    "Grupos familiares hasta 2 miembros",
                    "Recomendaciones alimenticias con IA",
                    "Plan alimenticio semanal básico",
                    "Historial de métricas del último mes",
                    "Chatbot nutricional (10 consultas/día)",
                    "Biblioteca de recetas básicas",
                    "Notificaciones recordatorio de comidas",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckSVG />
                      <span className="text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={onNavigateToRegister}
                className="bg-[#2d8b57] text-white w-full py-4 rounded-[16px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer mt-2"
                style={{ fontFamily: "'Alexandria:Medium', sans-serif", fontWeight: 500, fontSize: 16 }}>
                Comenzar Gratis
              </button>
            </div>

            {/* Pro Plan */}
            <div className="relative bg-[#83f0c1] rounded-[24px] border-[1.6px] border-[#2467b8] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] p-8 flex flex-col gap-5 mt-6 md:mt-6">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2467b8] text-white px-5 py-1.5 rounded-full shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] whitespace-nowrap"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>
                ⭐ Más Popular
              </div>
              <div>
                <h3 className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 26, lineHeight: 1.5 }}>Plan NutriPro</h3>
                <div className="flex items-end gap-1">
                  <span className="text-[#1a2e23]" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, fontSize: 52, lineHeight: 1.1 }}>S/.50</span>
                  <span className="text-[#5a7a68] mb-2" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 16 }}>/al mes</span>
                </div>
              </div>
              <div className="border-t border-[rgba(70,120,90,0.2)]" />
              <div>
                <p className="text-[#4a7a61] uppercase tracking-[1.5px] mb-4"
                  style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 14 }}>¿Qué incluye?</p>
                <div className="flex flex-col gap-3">
                  {[
                    "Todo lo del Plan gratuito, más:",
                    "Grupos familiares ampliados (hasta 8 miembros)",
                    "Chatbot nutricional ilimitado",
                    "Historial completo de métricas y evolución",
                    "Análisis comparativo semana a semana",
                    "Exportación de reportes en PDF",
                    "Recomendaciones por análisis de sangre",
                    "Recetas premium con lista de compras",
                    "Soporte prioritario 24/7",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckSVG />
                      <span className="text-[#2d4a38]" style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={onNavigateToRegister}
                className="bg-[#2467b8] text-white w-full py-4 rounded-[16px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] hover:opacity-90 transition-opacity cursor-pointer mt-2"
                style={{ fontFamily: "'Alexandria:Medium', sans-serif", fontWeight: 500, fontSize: 16 }}>
                Suscribirse a NutriPro
              </button>
            </div>
          </div>

          <p className="text-center text-[#7a9a88] mt-8"
            style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 14 }}>
            Sin contratos. Cancela en cualquier momento. Precios en Soles peruanos (PEN).
          </p>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer className="bg-[#1a2e23] border-t border-[rgba(45,139,87,0.2)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[150px] py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div className="flex flex-col gap-5">
              <button onClick={scrollToTop} className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity w-fit">
                <div className="relative size-[48px] shrink-0">
                  <div className="bg-[rgba(45,139,87,0.25)] rounded-full size-full flex items-center justify-center overflow-hidden border border-[rgba(45,139,87,0.4)]">
                    <img src={imgLogo} alt="NutrIA Logo" className="h-[82%] w-[82%] object-contain" style={{ marginLeft: '-10%' }} />
                  </div>
                </div>
                <span className="text-white" style={{ fontFamily: "'Alexandria:Bold', sans-serif", fontWeight: 700, fontSize: 22 }}>NutrIA</span>
              </button>
              <p className="text-[rgba(255,255,255,0.55)]"
                style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 14, lineHeight: 1.7 }}>
                Plataforma de nutricin inteligente impulsada por IA. Desarrollada por ConsultorIA, UPC 2026.
              </p>
              <div>
                <p className="text-[rgba(255,255,255,0.6)] uppercase tracking-[1.5px] mb-3"
                  style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 13 }}>
                  Síguenos
                </p>
                <div className="flex gap-3">
                  <button className="bg-[rgba(45,139,87,0.25)] border border-[rgba(45,139,87,0.4)] rounded-[14px] size-10 flex items-center justify-center hover:bg-[rgba(45,139,87,0.4)] transition-colors cursor-pointer">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d={svgPaths.p3d2e00} stroke="rgba(255,255,255,0.8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.43182" />
                    </svg>
                  </button>
                  <button className="bg-[rgba(45,139,87,0.25)] border border-[rgba(45,139,87,0.4)] rounded-[14px] size-10 flex items-center justify-center hover:bg-[rgba(45,139,87,0.4)] transition-colors cursor-pointer">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <g clipPath="url(#igFt)">
                        <path d={svgPaths.pa2cde80} stroke="rgba(255,255,255,0.8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.37931" />
                      </g>
                      <defs><clipPath id="igFt"><rect width="20" height="20" fill="white" /></clipPath></defs>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <p className="text-[rgba(255,255,255,0.9)] uppercase tracking-[1.5px] mb-4"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 14 }}>
                Navegación
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Sobre Nosotros', action: () => scrollTo('sobre-nosotros') },
                  { label: 'Planes', action: () => scrollTo('planes') },
                  { label: 'Testimonios', action: () => scrollTo('testimonios') },
                  { label: 'Conócenos', action: () => {} },
                ].map(({ label, action }) => (
                  <button key={label} onClick={action}
                    className="text-[rgba(255,255,255,0.6)] text-left hover:text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15 }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Help */}
            <div>
              <p className="text-[rgba(255,255,255,0.9)] uppercase tracking-[1.5px] mb-4"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 14 }}>
                Ayuda
              </p>
              <div className="flex flex-col gap-3">
                {['Preguntas Frecuentes', 'Soporte Técnico'].map((label) => (
                  <button key={label}
                    className="text-[rgba(255,255,255,0.6)] text-left hover:text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15 }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="text-[rgba(255,255,255,0.9)] uppercase tracking-[1.5px] mb-4"
                style={{ fontFamily: "'Alexandria:SemiBold', sans-serif", fontWeight: 600, fontSize: 14 }}>
                Legal
              </p>
              <div className="flex flex-col gap-3">
                {['Política de Privacidad', 'Términos y Condiciones', 'Información Legal'].map((label) => (
                  <button key={label}
                    className="text-[rgba(255,255,255,0.6)] text-left hover:text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 15 }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(45,139,87,0.15)]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[150px] py-5">
            <p className="text-[rgba(255,255,255,0.4)]"
              style={{ fontFamily: "'Alexandria:Regular', sans-serif", fontSize: 13 }}>
              © 2026 ConsultorIA — NutrIA. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}