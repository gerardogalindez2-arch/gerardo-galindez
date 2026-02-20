import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Check, 
  Instagram, 
  MessageCircle, 
  Globe, 
  BookOpen, 
  Palette, 
  Zap, 
  Star, 
  TrendingUp, 
  Award, 
  Shield, 
  Heart, 
  ChevronRight,
  ExternalLink,
  Cpu,
  CreditCard,
  Percent,
  Layers,
  Quote,
  UserCheck,
  Sparkles,
  Wallet
} from 'lucide-react';

// --- Links & Constantes ---
const WHATSAPP_URL = "https://wa.me/5491173683473?text=Hola%20Gerardo,%20vengo%20de%20tu%20web.%20Quiero%20aprovechar%20el%2050%25%20OFF%20y%20las%203%20cuotas%20sin%20interés.";
const INSTAGRAM_URL = "https://www.instagram.com/gerardogalindez.1?igsh=MXlicGttOXBndHBk&utm_source=qr";
const LINKTREE_URL = "https://linktr.ee/elevarte.mindset?utm_source=linktree_profile_share&ltsid=4b9781ce-7331-42bc-bb6f-0ec09b641fa8";

// --- Componentes de Apoyo ---

const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`inline-block px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 text-gold text-[10px] font-black tracking-[0.3em] uppercase mb-6 ${className}`}>
    {children}
  </span>
);

const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; threshold?: number; [key: string]: any }> = ({ children, delay = 0, className = "", threshold = 0.1, ...rest }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entries[0].target);
      }
    }, { threshold });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div 
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 transform ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

const SectionReveal: React.FC<{ children: React.ReactNode; id?: string; className?: string }> = ({ children, id, className = "" }) => {
  return (
    <section id={id} className={`py-24 md:py-32 px-6 overflow-hidden ${className}`}>
      <div className="container mx-auto">
        {children}
      </div>
    </section>
  );
};

const AbstractAvatar = () => (
  <Reveal 
    className="relative w-full aspect-square bg-gradient-to-br from-gold/20 via-deep-black to-teal-accent/10 rounded-[4rem] border border-white/10 flex items-center justify-center overflow-hidden group"
    aria-label="Avatar representativo de Gerardo Galíndez con estética premium"
    role="img"
  >
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
    <div className="relative z-10 flex flex-col items-center">
      <span className="font-playfair italic text-[12rem] text-gold leading-none transform group-hover:scale-110 transition-transform duration-700">G</span>
      <div className="h-1 w-24 bg-gold mt-4 rounded-full"></div>
    </div>
    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-accent/20 blur-[60px] rounded-full"></div>
    <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/20 blur-[60px] rounded-full"></div>
  </Reveal>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[100]">
      <div className="bg-gold text-deep-black py-2 px-6 text-center overflow-hidden">
        <p className="text-[9px] font-black uppercase tracking-[0.3em] animate-pulse">
          ⚡ Oportunidad Única: 50% OFF Especial + 3 Cuotas Sin Interés en todos los planes ⚡
        </p>
      </div>
      <nav 
        aria-label="Navegación principal"
        className={`transition-all duration-500 ${scrolled ? 'bg-deep-black/95 backdrop-blur-md py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-playfair italic text-3xl text-gold leading-none">G</span>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] hidden sm:block text-white">Gerardo Galíndez</span>
          </div>
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden lg:flex gap-8 text-[10px] font-black uppercase tracking-widest text-white/70">
              <a href="#vision" className="hover:text-gold transition-colors">Visión</a>
              <a href="#servicios" className="hover:text-gold transition-colors">Servicios</a>
              <a href="#precios" className="hover:text-gold transition-colors">Precios</a>
              <a href="#kit" className="hover:text-gold transition-colors">Mi Kit</a>
              <a href={LINKTREE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-1 text-[10px] font-black uppercase tracking-widest">Ecosistema <ExternalLink size={10} aria-hidden="true"/></a>
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Hablar con Gerardo por WhatsApp" className="bg-gold text-deep-black px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-gold/20">Hablemos</a>
          </div>
        </div>
      </nav>
    </header>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'logos' | 'webs' | 'cursos'>('webs');

  const pricingData = {
    logos: [
      { title: "Esencial", price: 99, items: ["Propuesta Única", "Paleta de Color", "Tipografía Principal", "Favicon"] },
      { title: "Evolución", price: 199, items: ["3 Propuestas", "Manual de Marca", "Pack para RRSS", "Iconografía"], featured: true },
      { title: "Legado", price: 349, items: ["Identidad 360", "Papelería Digital", "Brand Story", "Asesoría 1:1"] },
    ],
    webs: [
      { title: "Landing", price: 299, items: ["One Page", "SEO Básico", "Hostinger Ready", "Formularios"] },
      { title: "Business", price: 499, items: ["Hasta 5 Secciones", "Blog / Noticias", "Velocidad Pro", "Copywriting Élite"], featured: true },
      { title: "Full E-com", price: 899, items: ["Tienda Online", "Pagos Stripe/PP", "Gestión Stock", "Cuentas Usuarios"] },
    ],
    cursos: [
      { title: "Estructura", price: 449, items: ["Arquitectura Temario", "Hotmart Setup", "Landing de Venta"] },
      { title: "Launch Pro", price: 899, items: ["Todo Estructura", "Email Marketing", "Estrategia de Ads", "Mentoria 4 Semanas"], featured: true },
      { title: "Elite Master", price: 1499, items: ["Producción Full", "Soporte Técnico", "Embudo de Ventas IA", "Revenue Share"] },
    ]
  };

  const testimonials = [
    { name: "Matías V.", role: "Fundador de InnovaCorp", text: "El cambio en mi marca fue radical. Gerardo entendió mi visión desde el minuto uno y la llevó a un nivel que no creía posible.", rating: 5 },
    { name: "Valentina S.", role: "Creadora de 'Yoga con Alma'", text: "La asesoría para mi curso en Hotmart fue la pieza que faltaba. No solo diseño, sino estrategia real de ventas.", rating: 5 },
    { name: "Javier D.", role: "CEO de Tech Solutions Latam", text: "Velocidad, estética y profesionalismo. Mi web ahora es mi mejor vendedora. Recomiendo 100%.", rating: 5 },
    { name: "Elena M.", role: "Coach de Negocios de Élite", text: "Impresionada con el nivel de detalle. Gerardo es un arquitecto digital en toda regla que respira excelencia.", rating: 5 },
    { name: "Diego F.", role: "E-commerce Manager", text: "Pasar de una web lenta a lo que Gerardo construyó nos duplicó la tasa de conversión en solo una semana.", rating: 5 },
    { name: "Camila R.", role: "Artista & Emprendedora", text: "La identidad visual es simplemente sublime. Superó mis expectativas por mucho y ahora mi marca grita autoridad.", rating: 5 }
  ];

  const calculateInstallment = (price: number) => (price / 3).toFixed(2);
  const calculateDiscounted = (price: number) => (price * 0.50).toFixed(2);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* 1. HERO SECTION */}
        <section className="relative min-h-screen flex items-center pt-48 pb-20 px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true"></div>
          
          <div className="container mx-auto text-center relative z-10">
            <Reveal delay={200}>
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-8 hover:border-gold/30 transition-all cursor-default group">
                <span className="flex h-2 w-2 rounded-full bg-teal-accent animate-ping" aria-hidden="true"></span>
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/80">
                  <span className="text-gold">Promoción:</span> 50% OFF + 3 Cuotas sin interés habilitadas
                </span>
              </div>
            </Reveal>
            
            <Reveal delay={400}>
              <h1 className="text-5xl md:text-[9rem] font-playfair font-black text-white leading-[0.9] mb-8 tracking-tighter">
                Donde tu visión <br />
                <span className="italic text-gold">se vuelve extraordinaria.</span>
              </h1>
            </Reveal>

            <Reveal delay={600}>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed font-light">
                Evoluciono negocios latinos hacia el éxito digital mediante diseño de élite, infraestructura robusta y estrategias de IA aplicadas a resultados reales.
              </p>
            </Reveal>
            
            <Reveal delay={800} className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
              <a href="#precios" className="group relative bg-gold text-deep-black px-12 py-5 rounded-full font-black text-lg overflow-hidden shadow-2xl hover:scale-105 transition-all flex items-center gap-3 w-full sm:w-auto justify-center">
                VER PLANES DE ÉLITE
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </a>
              <a href={LINKTREE_URL} target="_blank" rel="noopener noreferrer" aria-label="Explorar el ecosistema completo de Elevarte Mindset" className="group relative border border-white/10 bg-white/5 backdrop-blur-sm text-white px-12 py-5 rounded-full font-black text-lg overflow-hidden hover:bg-white/10 transition-all flex items-center gap-3 w-full sm:w-auto justify-center">
                ACCEDER AL ECOSISTEMA
                <ExternalLink size={20} className="text-gold opacity-50 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={1000} className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/5 max-w-4xl mx-auto">
              {[
                { val: "150+", lab: "Proyectos" },
                { val: "98%", lab: "Satisfacción" },
                { val: "5.0", lab: "Calificación" },
                { val: "3", lab: "Cuotas S.I." }
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-3xl font-black text-gold">{s.val}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">{s.lab}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 2. VISIÓN SECTION */}
        <SectionReveal id="vision" className="bg-white/[0.01]">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative flex justify-center order-2 md:order-1" aria-hidden="true">
               <Reveal className="text-[12rem] md:text-[18rem] opacity-10 animate-pulse">✨</Reveal>
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border border-gold/10 rounded-full animate-spin-slow"></div>
                  <div className="absolute w-64 h-64 border border-teal-accent/10 rounded-full animate-reverse-spin"></div>
               </div>
            </div>
            <div className="order-1 md:order-2">
              <Reveal><Badge>La Visión</Badge></Reveal>
              <Reveal delay={200}>
                <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-8">El diseño es el alma de <span className="italic text-teal-accent">tu negocio.</span></h2>
              </Reveal>
              <Reveal delay={400}>
                <p className="text-lg text-gray-400 mb-10 font-light leading-relaxed">
                  No construyo sitios web; construyo ecosistemas que respiran autoridad. Mi misión es que tu negocio deje de ser "una opción" para convertirse en "la única opción" en la mente de tu cliente ideal.
                </p>
              </Reveal>
              <Reveal delay={600} className="p-8 border-l-2 border-gold bg-gold/5 rounded-r-3xl">
                <p className="italic text-lg text-white font-medium leading-relaxed">
                  "Las herramientas de élite no son un lujo, son el estándar para quienes buscan dejar un legado extraordinario en la era digital."
                </p>
              </Reveal>
            </div>
          </div>
        </SectionReveal>

        {/* 3. SERVICIOS */}
        <SectionReveal id="servicios">
          <div className="text-center mb-20">
            <Reveal><Badge>Nivel Experto</Badge></Reveal>
            <Reveal delay={200}>
              <h2 className="text-5xl md:text-7xl font-playfair font-black uppercase tracking-tighter">Servicios <span className="text-gold italic">Premium</span></h2>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {[
              { title: "Identidad", desc: "Marcas memorables con manuales de uso profesional para una presencia coherente.", tag: "Branding", icon: <Palette aria-hidden="true"/> },
              { title: "Webs Pro", desc: "Infraestructura robusta en Hostinger optimizada para velocidad de carga extrema y SEO.", tag: "Desarrollo", icon: <Globe aria-hidden="true"/>, verified: true },
              { title: "Educación", desc: "Arquitectura de cursos en Hotmart o Teachable diseñada para escalar tus ventas.", tag: "Infoproductos", icon: <BookOpen aria-hidden="true"/>, verified: true },
              { title: "Afiliados", desc: "Recomendaciones estratégicas de herramientas de élite que generan retorno real.", tag: "Alianza", icon: <TrendingUp aria-hidden="true"/> }
            ].map((s, i) => (
              <Reveal key={i} delay={i * 150}>
                <article className="group p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-8">
                    <div className="text-gold scale-125 group-hover:scale-150 transition-transform">{s.icon}</div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/20">{s.tag}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h3 className="text-2xl font-black uppercase">{s.title}</h3>
                    {s.verified && (
                      <div className="flex items-center gap-1.5 bg-gold text-deep-black px-2.5 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter shadow-lg shadow-gold/20 border border-gold/40 animate-pulse" aria-label="Servicio verificado por Gerardo Galíndez">
                        <Check size={10} strokeWidth={5} className="text-deep-black" aria-hidden="true" />
                        VERIFICADO
                      </div>
                    )}
                  </div>
                  <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">{s.desc}</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={`Consultar sobre el servicio de ${s.title}`} className="text-[9px] font-black uppercase tracking-widest text-gold flex items-center gap-2 hover:translate-x-2 transition-transform">Consultar disponibilidad <ChevronRight size={14} aria-hidden="true"/></a>
                </article>
              </Reveal>
            ))}
          </div>
        </SectionReveal>

        {/* 4. PRECIOS CON BENEFICIOS */}
        <SectionReveal id="precios" className="bg-white/[0.02]">
          <div className="text-center mb-16">
            <Reveal><Badge>Inversión Inteligente</Badge></Reveal>
            <Reveal delay={200}>
              <h2 className="text-4xl md:text-6xl font-playfair font-black mb-6">Planes de <span className="text-gold">Éxito</span></h2>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-gray-500 text-sm max-w-lg mx-auto mb-12">Elige el nivel de evolución que tu marca necesita hoy. Beneficios financieros exclusivos aplicados por tiempo limitado.</p>
            </Reveal>
            
            <Reveal delay={600} className="inline-flex p-1.5 bg-white/5 rounded-full border border-white/10 mb-16" role="tablist">
              {(['logos', 'webs', 'cursos'] as const).map((t) => (
                <button 
                  key={t}
                  onClick={() => setActiveTab(t)}
                  role="tab"
                  aria-selected={activeTab === t}
                  className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-gold text-deep-black shadow-lg' : 'hover:text-gold text-white/60'}`}
                >
                  {t}
                </button>
              ))}
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingData[activeTab].map((p, i) => (
              <Reveal key={i} delay={i * 200}>
                <div className={`relative p-10 rounded-[3rem] border flex flex-col h-full transition-all duration-700 ${p.featured ? 'bg-white/10 border-gold shadow-2xl scale-105 z-10' : 'bg-white/5 border-white/10 opacity-70 hover:opacity-100'}`}>
                  {p.featured && <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gold text-deep-black px-5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">Recomendado</div>}
                  
                  <div className="flex justify-between items-start mb-8">
                    <h4 className="text-xl font-black uppercase tracking-widest">{p.title}</h4>
                    <div className="flex items-center gap-1 text-teal-accent bg-teal-accent/10 px-2 py-1 rounded-md">
                      <Percent size={10} strokeWidth={3} aria-hidden="true"/>
                      <span className="text-[8px] font-black uppercase tracking-tighter">50% OFF</span>
                    </div>
                  </div>

                  <div className="mb-2">
                    <span className="text-gray-500 text-xs line-through mr-2" aria-label={`Precio original: ${p.price} dólares`}>${p.price}</span>
                    <span className="text-sm text-gray-500">$</span>
                    <span className="text-6xl font-black">{calculateDiscounted(p.price).split('.')[0]}</span>
                    <span className="text-2xl font-black">.{calculateDiscounted(p.price).split('.')[1]}</span>
                  </div>
                  
                  <div className="relative mb-10 overflow-hidden text-gold bg-gold/5 p-4 rounded-2xl border border-gold/10 transition-all">
                    <div className="absolute top-0 right-0 bg-gold text-deep-black px-2 py-0.5 rounded-bl-lg text-[7px] font-black uppercase tracking-tighter">0% INTERÉS</div>
                    <div className="flex items-center gap-3">
                      <CreditCard size={18} className="shrink-0" aria-hidden="true"/>
                      <div className="text-left">
                        <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">3 Cuotas Sin Aumento</p>
                        <p className="text-base font-black">de ${calculateInstallment(parseFloat(calculateDiscounted(p.price)))}</p>
                        <p className="text-[7px] uppercase tracking-widest text-gray-500 mt-1">Dividido en 3 pagos iguales</p>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-12 flex-grow">
                    {p.items.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-gray-400 font-light"><Check size={16} className="text-gold shrink-0" aria-hidden="true"/> {item}</li>
                    ))}
                  </ul>
                  
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={`Solicitar el plan ${p.title} con descuento`} className={`w-full py-4 rounded-2xl text-center font-black uppercase text-[10px] tracking-widest transition-all ${p.featured ? 'bg-gold text-deep-black hover:bg-gold/90' : 'bg-white/10 text-white hover:bg-white/20'}`}>Solicitar con 50% OFF</a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* --- BOTÓN DE PAGO DISCRETO --- */}
          <Reveal delay={400} className="mt-20 flex flex-col items-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6">¿Prefieres otros medios de pago?</p>
              <a 
                href={WHATSAPP_URL} 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Solicitar datos para pago vía Payoneer o Transferencia Directa"
                className="group flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:border-gold/30 hover:bg-white/10 transition-all"
              >
                <Wallet size={18} className="text-gold" aria-hidden="true" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Solicitar datos Payoneer / Direct Pay</span>
              </a>
              <Reveal delay={600} className="text-center mt-12 text-gray-600 text-[9px] uppercase tracking-widest flex items-center justify-center gap-4">
                <span className="flex items-center gap-1"><Shield size={10} aria-hidden="true"/> Pago Seguro</span>
                <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                <span className="flex items-center gap-1"><Percent size={10} aria-hidden="true"/> Descuento Directo</span>
                <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                <span className="flex items-center gap-1"><CreditCard size={10} aria-hidden="true"/> 3 Cuotas sin interés</span>
              </Reveal>
          </Reveal>
        </SectionReveal>

        {/* 5. ACERCA DE */}
        <SectionReveal id="about">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <AbstractAvatar />
            <div>
              <Reveal><Badge>Inspiración</Badge></Reveal>
              <Reveal delay={200}>
                <h2 className="text-4xl md:text-6xl font-playfair font-black mb-8 leading-tight">Brindando <span className="text-gold italic">Claridad</span> al Caos Digital.</h2>
              </Reveal>
              <Reveal delay={400}>
                <p className="text-lg text-gray-400 mb-10 font-light leading-relaxed">
                  Empecé con una idea y la convertí en una realidad tangible. Hoy, utilizo herramientas de vanguardia como <span className="text-white font-bold">ChatGPT Plus, Notion y Canva Pro</span> para que cada segundo de mi trabajo esté enfocado en darte resultados de élite. Mi compromiso es con tu evolución constante hacia el éxito.
                </p>
              </Reveal>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { icon: <Shield className="text-gold" aria-hidden="true"/>, t: "Alianza", d: "Socio estratégico de tu éxito." },
                  { icon: <Zap className="text-gold" aria-hidden="true"/>, t: "Impacto", d: "Resultados tangibles y medibles." },
                  { icon: <Award className="text-gold" aria-hidden="true"/>, t: "Maestría", d: "Máxima atención al detalle." },
                  { icon: <Cpu className="text-gold" aria-hidden="true"/>, t: "Futuro", d: "Tecnología e IA de punta." }
                ].map((v, i) => (
                  <Reveal key={i} delay={600 + (i * 100)} className="flex gap-4 items-start">
                    <div className="p-2 bg-gold/5 rounded-xl">{v.icon}</div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">{v.t}</p>
                      <p className="text-gray-500 text-xs font-light">{v.d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* TESTIMONIOS */}
        <SectionReveal id="testimonios" className="bg-white/[0.01]">
          <div className="text-center mb-20">
            <Reveal><Badge>Casos de Éxito</Badge></Reveal>
            <Reveal delay={200}>
              <h2 className="text-5xl md:text-7xl font-playfair font-black mb-6 uppercase">Voces de <span className="text-gold italic">Élite</span></h2>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                La verdadera medida de mi trabajo no reside en la estética, sino en los resultados extraordinarios y la transformación de los negocios de mis clientes.
              </p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 150}>
                <blockquote className="group relative p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                  <div className="absolute top-8 right-10 text-white/5 group-hover:text-gold/10 transition-colors" aria-hidden="true">
                    <Quote size={64} />
                  </div>
                  <div className="flex text-gold mb-6 gap-1" aria-label={`Calificación de ${t.rating} estrellas`}>
                    {[...Array(t.rating)].map((_, s) => <Star key={s} size={14} fill="currentColor" aria-hidden="true" />)}
                  </div>
                  <p className="font-playfair italic text-lg text-gray-200 mb-10 leading-relaxed relative z-10 flex-grow">
                    "{t.text}"
                  </p>
                  <footer className="mt-auto flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center font-black text-gold text-sm" aria-hidden="true">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <cite className="text-[10px] font-black uppercase tracking-widest text-white not-italic">{t.name}</cite>
                        <UserCheck size={12} className="text-teal-accent" aria-label="Cliente verificado" />
                      </div>
                      <p className="text-gold text-[8px] font-black uppercase tracking-tighter opacity-70">{t.role}</p>
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </SectionReveal>

        {/* 6. AFILIADOS */}
        <SectionReveal id="kit" className="bg-white/[0.01] border-y border-white/5">
          <div className="text-center mb-20">
            <Reveal><Badge>Recursos de Élite</Badge></Reveal>
            <Reveal delay={200}>
              <h2 className="text-5xl md:text-7xl font-playfair font-black mb-6 uppercase">El Kit del <span className="text-gold italic">Ganador</span></h2>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed italic">
                "Estas son las herramientas que utilizo a diario para operar mi negocio con máxima eficiencia. No son gastos, son las piezas de mi libertad financiera."
              </p>
            </Reveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Hostinger", cat: "Hosting de Élite", desc: "La infraestructura robusta donde nacen mis mejores proyectos digitales. Velocidad y seguridad garantizada.", icon: "🛠️" },
              { name: "Canva Pro", cat: "Diseño Sin Límites", desc: "El aliado perfecto para crear contenido visual de impacto sin complicaciones técnicas.", icon: "🎨" },
              { name: "Kit (ConvertKit)", cat: "Email Estratégico", desc: "La herramienta para convertir visitas en fans leales. Imprescindible para escalar cualquier marca personal.", icon: "📧" },
              { name: "Hotmart", cat: "Academia Global", desc: "La plataforma líder que utilizo para alojar, vender y distribuir conocimiento al mundo entero.", icon: "📚" },
              { name: "ChatGPT Plus", cat: "Cerebro Digital", desc: "Mi asistente de IA avanzado para redacción creativa, estrategia de negocio y análisis profundo.", icon: "🤖" },
              { name: "SEMrush", cat: "Dominio SEO", desc: "La brújula necesaria para saber qué busca tu audiencia y cómo superar a tu competencia en buscadores.", icon: "📊" }
            ].map((k, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group p-10 bg-deep-black border border-white/5 rounded-[2.5rem] hover:border-gold/30 transition-all flex flex-col h-full">
                  <span className="text-4xl mb-6 block group-hover:scale-110 transition-transform duration-500" role="img" aria-label={`Icono de ${k.name}`}>{k.icon}</span>
                  <h4 className="text-xl font-black mb-1 uppercase text-white">{k.name}</h4>
                  <p className="text-gold text-[9px] font-black uppercase tracking-widest mb-6">{k.cat}</p>
                  <p className="text-gray-500 text-sm font-light italic mb-10 flex-grow leading-relaxed">"{k.desc}"</p>
                  <button aria-label={`Ver recomendación para ${k.name}`} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl group-hover:bg-gold group-hover:text-deep-black transition-all text-white">
                    <span className="text-[9px] font-black uppercase tracking-widest">Ver recomendación</span>
                    <ExternalLink size={14} aria-hidden="true"/>
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionReveal>

        {/* ELEVARTE MINDSET CTA BANNER */}
        <section className="py-24 px-6 bg-gradient-to-r from-gold/10 via-deep-black to-gold/5 relative overflow-hidden border-y border-gold/20">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" aria-hidden="true"></div>
          <div className="container mx-auto max-w-6xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left">
              <Reveal className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <Sparkles className="text-gold animate-pulse" aria-hidden="true" />
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gold">Potencia tu mentalidad de éxito</p>
              </Reveal>
              <Reveal delay={200}>
                <h2 className="text-4xl md:text-6xl font-playfair font-black text-white mb-6 uppercase tracking-tighter">
                  Elevarte <span className="italic text-gold">Mindset</span>
                </h2>
              </Reveal>
              <Reveal delay={400}>
                <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl leading-relaxed">
                  Únete a mi ecosistema premium de crecimiento personal y profesional. Accede a recursos exclusivos y las claves mentales para escalar tu vida al siguiente nivel.
                </p>
              </Reveal>
            </div>
            <Reveal delay={600}>
              <a 
                href={LINKTREE_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Acceder al ecosistema de Elevarte Mindset"
                className="group relative px-12 py-6 bg-gold text-deep-black rounded-full font-black text-lg uppercase tracking-widest shadow-[0_0_50px_rgba(245,200,66,0.3)] hover:scale-105 transition-all flex items-center gap-4 overflow-hidden"
              >
                <span className="relative z-10">ACCEDER AHORA</span>
                <ExternalLink size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" aria-hidden="true"></div>
              </a>
            </Reveal>
          </div>
        </section>

        {/* 8. COMUNIDAD */}
        <SectionReveal id="comunidad" className="text-center">
          <Reveal>
            <h2 className="text-5xl md:text-7xl font-playfair font-black mb-16 uppercase tracking-tighter">Crezcamos <span className="italic text-gold">Juntos.</span></h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { url: INSTAGRAM_URL, icon: <Instagram size={40} aria-hidden="true"/>, title: "Instagram", desc: "Contenido de valor y recursos gratuitos diarios.", type: "secondary" },
              { url: LINKTREE_URL, icon: <Layers size={40} aria-hidden="true"/>, title: "Elevarte Mindset", desc: "Explora mi ecosistema de éxito profesional.", type: "primary" },
              { url: WHATSAPP_URL, icon: <MessageCircle size={40} aria-hidden="true"/>, title: "WhatsApp", desc: "Consultoría directa y atención personalizada.", type: "secondary" }
            ].map((c, i) => (
              <Reveal key={i} delay={i * 200}>
                <a 
                  href={c.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`Seguir en ${c.title}`}
                  className={`group p-12 rounded-[3rem] transition-all flex flex-col items-center h-full ${
                    c.type === 'primary' 
                    ? 'bg-gold text-deep-black hover:scale-105 shadow-2xl shadow-gold/20' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
                  }`}
                >
                  <div className={`${c.type === 'primary' ? 'text-deep-black' : 'text-gold'} mb-6 group-hover:scale-110 transition-transform`}>
                    {c.icon}
                  </div>
                  <p className="text-lg font-black uppercase mb-2">{c.title}</p>
                  <p className={`${c.type === 'primary' ? 'text-deep-black/60 font-black tracking-widest' : 'text-gray-500 font-light'} text-xs uppercase`}>
                    {c.desc}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </SectionReveal>

        {/* 9. CTA FINAL */}
        <section className="py-56 bg-deep-black relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-gold/10 blur-[180px] rounded-full" aria-hidden="true"></div>
          <div className="container mx-auto px-6 relative z-10">
            <Reveal>
              <h2 className="text-6xl md:text-[11rem] font-playfair font-black mb-12 tracking-tighter leading-none uppercase">
                Deja de <span className="text-white/10 italic">perder</span> <br/> clientes.
              </h2>
            </Reveal>
            <Reveal delay={400} className="mb-20">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Solicitar auditoría gratuita por WhatsApp" className="inline-flex flex-col items-center gap-2 bg-gold text-deep-black px-12 md:px-24 py-8 rounded-full font-black shadow-[0_20px_80px_rgba(245,200,66,0.5)] hover:scale-105 transition-all animate-pulse-gold group">
                <span className="flex items-center gap-6 text-2xl md:text-3xl">
                  SOLICITAR AUDITORÍA GRATIS
                  <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" aria-hidden="true"/>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">Asegura tu 50% OFF y 3 cuotas S.I. hoy mismo</span>
              </a>
            </Reveal>
            <Reveal delay={600} className="flex flex-wrap justify-center gap-10 text-gray-500 text-[9px] font-black uppercase tracking-[0.4em]">
              <span>Garantía de Evolución Digital</span>
              <span>Atención Personalizada 1:1</span>
              <span>3 Cuotas Sin Interés</span>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="py-24 border-t border-white/5 bg-deep-black">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <Reveal className="font-playfair italic text-5xl text-gold mb-12">G</Reveal>
          <nav aria-label="Navegación del pie de página" className="flex flex-wrap justify-center gap-10 mb-16 text-white/30 uppercase text-[9px] font-black tracking-[0.5em]">
            <a href="#vision" className="hover:text-gold transition-colors">Visión</a>
            <a href="#servicios" className="hover:text-gold transition-colors">Servicios</a>
            <a href="#precios" className="hover:text-gold transition-colors">Precios</a>
            <a href="#kit" className="hover:text-gold transition-colors">Mi Kit</a>
            <a href={LINKTREE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Elevarte</a>
          </nav>
          <Reveal delay={400} className="text-center">
            <p className="text-white/20 text-[8px] tracking-[0.6em] uppercase mb-8">
              © {new Date().getFullYear()} GERARDO GALÍNDEZ • Arquitectura Digital de Élite para Negocios Extraordinarios
            </p>
            <p className="text-white/10 text-[8px] max-w-md mx-auto leading-relaxed uppercase tracking-widest">
              Descuento del 50% aplicable en el primer proyecto contratado. Beneficio de 3 cuotas sin interés disponible mediante pasarelas de pago seleccionadas.
            </p>
          </Reveal>
        </div>
      </footer>

      {/* Botón Flotante WhatsApp */}
      <a 
        href={WHATSAPP_URL}
        rel="noopener noreferrer"
        aria-label="Contactar directamente por WhatsApp"
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center group overflow-hidden"
        target="_blank"
      >
        <MessageCircle size={32} aria-hidden="true" />
        <span className="max-w-0 group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap overflow-hidden font-black text-[10px] uppercase tracking-widest pl-0 group-hover:pl-4">
          Chat Directo
        </span>
      </a>
    </div>
  );
};

export default App;