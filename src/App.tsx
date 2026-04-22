/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Clock, 
  Star,
  ArrowUp,
  User,
  Calendar as CalendarIcon,
  Zap,
  Sparkles,
  Waves
} from 'lucide-react';

// --- Constants ---

const SERVICES = [
  { id: 'corte-clasico', name: 'Corte Clásico', desc: 'Lavado, corte y peinado con productos premium', price: '$22.500', icon: <Scissors size={32} /> },
  { id: 'arreglo-barba', name: 'Arreglo de Barba', desc: 'Perfilado con navaja, toalla caliente y aceite hidratante', price: '$15.000', icon: <User size={32} /> },
  { id: 'corte-barba', name: 'Corte + Barba', desc: 'El combo completo de The Macchine', price: '$33.000', icon: <Scissors size={32} /> },
  { id: 'afeitado-tradicional', name: 'Afeitado Tradicional', desc: 'Navaja, dos toallas calientes, aceites aromáticos y aftershave', price: '$21.000', icon: <Zap size={32} /> },
  { id: 'corte-diseno', name: 'Corte con Diseño', desc: 'Fade, degradado y diseños personalizados', price: '$27.000', icon: <Sparkles size={32} /> },
  { id: 'tratamiento-capilar', name: 'Tratamiento Capilar', desc: 'Keratina o alisado profesional', price: 'Consultar', icon: <Waves size={32} /> },
];

const REVIEWS = [
  { name: 'Martín G.', text: 'La mejor barbería de Colegiales sin dudas. El equipo te escucha, te asesora y el resultado es increíble. Volvería mil veces.' },
  { name: 'Santiago R.', text: 'El ambiente es único, los barberos son unos cracks. Me hicieron el fade más prolijo que tuve en años. 100% recomendado.' },
  { name: 'Lucas P.', text: 'El afeitado con toalla caliente es una experiencia aparte. Se toman su tiempo, no hay apuro. Así se hace una barbería premium.' },
  { name: 'Facundo M.', text: 'Desde que los descubrí no voy a ningún otro lugar. El corte y la barba en combo es una relación precio-calidad imbatible.' },
];

const GALLERY = [
  { label: 'Fade Clásico', icon: <Scissors />, bg: 'linear-gradient(45deg, #080808, #1a1a1a)' },
  { label: 'Barba Diseñada', icon: <User />, bg: 'linear-gradient(45deg, #121212, #080808)' },
  { label: 'Corte Texturizado', icon: <Sparkles />, bg: 'linear-gradient(45deg, #080808, #1a110a)' },
  { label: 'Degradado', icon: <Scissors />, bg: 'linear-gradient(45deg, #1a1a1a, #080808)' },
  { label: 'Afeitado Navaja', icon: <Zap />, bg: 'linear-gradient(45deg, #080808, #121212)' },
  { label: 'Corte + Barba', icon: <Scissors />, bg: 'linear-gradient(45deg, #1a110a, #080808)' },
];

// --- Components ---

const SectionHeader = ({ ornament, title }: { ornament: string; title: string }) => (
  <div className="text-center mb-12 md:mb-16 px-4">
    <p className="text-dorado font-sans text-[10px] md:text-[14px] tracking-[4px] font-semibold mb-3 md:mb-5 uppercase">{ornament}</p>
    <h2 className="text-blanco text-2xl md:text-6xl font-heading mb-4 md:mb-6 leading-tight font-black tracking-tight">{title}</h2>
    <div className="ornamental-line w-24 mx-auto" />
  </div>
);

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-12 100 100)">
      {/* Outer Ornate Flourishes (More complex to match the image) */}
      <g className="text-rojo">
        {/* Top Scrollwork */}
        <path d="M70 30C60 20 40 40 60 50C50 40 40 60 70 65" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M130 30C140 20 160 40 140 50C150 40 160 60 130 65" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M100 20C110 10 130 20 120 35C135 25 150 40 140 60" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M100 20C90 10 70 20 80 35C65 25 50 40 60 60" stroke="currentColor" strokeWidth="2" fill="none" />
        
        {/* Bottom Scrollwork */}
        <path d="M70 170C60 180 40 160 60 150C50 160 40 140 70 135" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M130 170C140 180 160 160 140 150C150 160 160 140 130 135" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M100 185C110 195 130 185 120 170C135 180 150 165 140 145" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M100 185C90 195 70 185 80 170C65 180 50 165 60 145" stroke="currentColor" strokeWidth="2" fill="none" />
        
        {/* Side Accents */}
        <path d="M25 100C15 80 40 60 50 80" stroke="currentColor" strokeWidth="2" />
        <path d="M175 100C185 80 160 60 150 80" stroke="currentColor" strokeWidth="2" />
      </g>

      <defs>
        <path id="barberPath" d="M50 85C50 35 150 35 150 85" fill="none" />
        <path id="companyPath" d="M50 115C50 165 150 165 150 115" fill="none" />
      </defs>

      {/* Main Circle Outline */}
      <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="1" className="opacity-10" />
      <circle cx="100" cy="100" r="75" stroke="#ff0000" strokeWidth="1" className="opacity-20" />

      {/* "BARBER" Text */}
      <text className="font-heading fill-blanco text-[22px] font-black tracking-[4px]">
        <textPath href="#barberPath" startOffset="50%" textAnchor="middle">BARBER</textPath>
      </text>

      {/* The Central Band (Angled) */}
      <g transform="rotate(-5 100 100)">
        {/* Black band background */}
        <rect x="5" y="82" width="190" height="36" fill="black" stroke="#ff0000" strokeWidth="1.5" rx="2" />
        {/* Red thin lines inside band */}
        <line x1="10" y1="85" x2="190" y2="85" stroke="#ff0000" strokeWidth="0.5" className="opacity-50" />
        <line x1="10" y1="115" x2="190" y2="115" stroke="#ff0000" strokeWidth="0.5" className="opacity-50" />
        
        <text x="100" y="108" textAnchor="middle" className="font-heading fill-blanco text-[19px] font-black tracking-tighter uppercase drop-shadow-[2px_2px_0px_rgba(255,0,0,0.5)]">
          THE MACCHINE
        </text>
      </g>

      {/* "COMPANY" Text */}
      <text className="font-heading fill-blanco text-[22px] font-black tracking-[4px]">
        <textPath href="#companyPath" startOffset="50%" textAnchor="middle" side="right">COMPANY</textPath>
      </text>
    </g>
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  };

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Reservas', href: '#reservas' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-negro/95 backdrop-blur-md py-3 md:py-4' : 'bg-negro/80 py-5 md:py-6'} border-b border-white/5`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center h-20">
        {/* Logo */}
        <a href="#inicio" className="group relative z-50 flex items-center gap-2">
          <Logo className="w-14 h-14 md:w-20 md:h-20 group-hover:rotate-12 transition-transform duration-500 drop-shadow-[0_0_10px_rgba(255,0,0,0.3)]" />
          <div className="hidden sm:flex flex-col">
            <h1 className="text-blanco font-heading font-black text-lg md:text-xl leading-none tracking-[2px] uppercase">
              THE MACCHINE
            </h1>
            <span className="text-rojo text-[10px] font-sans font-black tracking-[3px] uppercase mt-1">Barber Co.</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-gris-oscuro hover:text-blanco font-sans font-bold text-[11px] uppercase tracking-[2px] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#reservas" 
            className="border-1.5 border-rojo hover:bg-rojo text-blanco px-8 py-2.5 rounded-full font-sans font-semibold text-[12px] tracking-[1px] transition-all duration-300 active:scale-95 shadow-sm"
          >
            RESERVAR TURNO
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="lg:hidden text-blanco p-2 relative z-50 transition-transform active:scale-95" aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Decorative Line (Immersive UI style) */}
      {!isOpen && (
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-dorado/30" />
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:hidden fixed inset-0 bg-negro z-40 flex flex-col justify-center items-center"
          >
            {/* Background Texture/Accents for Mobile Menu */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-rojo/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-dorado/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex flex-col gap-8 items-center relative z-10 px-8 w-full max-w-sm">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  href={link.href} 
                  onClick={toggleMenu}
                  className="text-blanco/80 hover:text-rojo font-heading font-black text-2xl text-center w-full py-2 tracking-[0.2em] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full pt-8"
              >
                <a 
                  href="#reservas" 
                  onClick={toggleMenu}
                  className="block bg-rojo text-blanco px-10 py-5 rounded-full font-heading font-black w-full text-center tracking-widest text-sm shadow-[0_0_20px_rgba(204,31,31,0.3)] transition-transform active:scale-95"
                >
                  RESERVAR TURNO
                </a>
              </motion.div>
            </div>

            {/* Bottom Menu Info */}
            <div className="absolute bottom-12 flex items-center gap-6 text-gris-oscuro">
              <Instagram size={20} />
              <MessageCircle size={20} />
              <MapPin size={20} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BookingCalendar = ({ onDateSelect }: { onDateSelect: (date: Date) => void }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); 
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const months = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
  const daysOfWeek = ['DOM', 'LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB'];

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    
    const prevMonthDays = new Date(year, month, 0).getDate();
    const prevDays = Array.from({ length: firstDay }, (_, i) => ({
      day: prevMonthDays - firstDay + i + 1,
      month: month - 1,
      year,
      type: 'prev',
    }));

    const currentMonthDays = Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      month,
      year,
      type: 'current',
    }));

    const nextDaysCount = 42 - (prevDays.length + currentMonthDays.length);
    const nextDays = Array.from({ length: nextDaysCount }, (_, i) => ({
      day: i + 1,
      month: month + 1,
      year,
      type: 'next',
    }));

    return [...prevDays, ...currentMonthDays, ...nextDays];
  }, [currentDate]);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const handleDayClick = (dayObj: any) => {
    if (dayObj.type !== 'current') return;
    const date = new Date(dayObj.year, dayObj.month, dayObj.day);
    if (date.getDay() === 0) return;
    
    setSelectedDate(date);
    onDateSelect(date);
  };

  const isToday = (dayObj: any) => {
    const today = new Date();
    return today.getDate() === dayObj.day && today.getMonth() === dayObj.month && today.getFullYear() === dayObj.year;
  };

  const isSelected = (dayObj: any) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === dayObj.day && selectedDate.getMonth() === dayObj.month && selectedDate.getFullYear() === dayObj.year;
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <button onClick={() => changeMonth(-1)} className="text-rojo hover:scale-125 transition-transform p-2"><ChevronLeft size={20} /></button>
        <h4 className="text-lg font-heading text-blanco tracking-[4px] font-black">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</h4>
        <button onClick={() => changeMonth(1)} className="text-rojo hover:scale-125 transition-transform p-2"><ChevronRight size={20} /></button>
      </div>
      
      <div className="grid grid-cols-7 mb-4">
        {daysOfWeek.map(d => (
          <div key={d} className="text-center text-dorado font-sans font-bold text-[9px] tracking-widest">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {daysInMonth.map((d, i) => {
          const isSunday = new Date(d.year, d.month, d.day).getDay() === 0;
          const isNotCurrent = d.type !== 'current';
          const disabled = isSunday || isNotCurrent;

              return (
            <button
              key={`${d.month}-${d.day}-${i}`}
              disabled={disabled}
              onClick={() => handleDayClick(d)}
              className={`
                aspect-square flex flex-col items-center justify-center rounded-full transition-all duration-300 font-sans text-[11px] md:text-[14px]
                ${disabled ? 'text-gris-oscuro/10 cursor-not-allowed' : 'text-blanco/60 hover:bg-white/5 border border-white/5'}
                ${isSelected(d) ? 'bg-rojo !text-blanco font-black scale-110 shadow-[0_0_15px_rgba(255,0,0,0.5)] border-rojo' : ''}
                ${isToday(d) && !isSelected(d) ? 'border-rojo text-rojo' : ''}
              `}
            >
              {d.day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [showTimes, setShowTimes] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Time Slots Generation (10:00 to 19:30)
  const timeSlots = useMemo(() => {
    const slots = [];
    for (let h = 10; h < 20; h++) {
      slots.push(`${h}:00`);
      if (h < 19 || (h === 19 && false)) slots.push(`${h}:30`);
    }
    // Randomize some "occupied" slots for realism
    return slots.map(time => ({
      time,
      isOccupied: Math.random() < 0.3
    }));
  }, [selectedDate]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime('');
    setShowTimes(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      alert("Por favor, completá todos los pasos antes de confirmar.");
      return;
    }
    const dateStr = selectedDate.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
    const message = `Hola! Quiero confirmar un turno para ${selectedService}. %0AFecha: ${dateStr} %0AHorario: ${selectedTime}`;
    window.open(`https://wa.me/541147728830?text=${message}`, '_blank');
  };

  return (
    <div className="selection:bg-rojo selection:text-blanco text-blanco">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section id="inicio" className="min-h-screen relative flex flex-col pt-24 md:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full flex-1 grid lg:grid-cols-[1fr_400px] gap-0 relative z-10">
          {/* Main Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-center py-12 md:py-20 lg:pr-20 border-r border-white/5 relative"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-8 md:mb-12 origin-left"
            >
              <Logo className="w-24 h-24 md:w-40 md:h-40 drop-shadow-[0_0_20px_rgba(255,0,0,0.5)]" />
            </motion.div>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[120px] font-heading font-black leading-[0.85] mb-4 tracking-tighter">
              THE<br />
              <span className="text-blanco">MACCHINE</span>
            </h1>
            <p className="text-2xl md:text-[32px] font-serif italic text-rojo mt-2 mb-8 tracking-widest text-zinc-100">
              Barber Company
            </p>
            <p className="text-lg md:text-[18px] font-sans text-crema/80 mb-10 max-w-[450px] leading-relaxed">
              El arte del corte perfecto en el corazón de Buenos Aires. Un ritual de precisión, toallas calientes y técnica clásica americana.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-12">
              <a href="#reservas" className="w-full sm:w-auto bg-rojo text-blanco px-10 py-5 rounded-full font-sans font-black uppercase tracking-widest transition-all duration-300 shadow-lg text-center active:scale-95 text-[14px]">
                Reservar Ahora
              </a>
              <a href="#servicios" className="w-full sm:w-auto border border-white/20 hover:border-white text-zinc-300 px-10 py-5 rounded-full font-sans font-black uppercase tracking-widest transition-all duration-300 text-center active:scale-95 text-[14px]">
                Ver Servicios
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-10 text-[12px] font-sans font-bold tracking-widest uppercase text-dorado">
              <div className="text-center"><b>LUN – SÁB</b><br /><span className="text-gris-oscuro">10:00 – 20:00</span></div>
              <div className="text-center"><b>UBICACIÓN</b><br /><span className="text-gris-oscuro">LACROZE 3044</span></div>
              <div className="text-center"><b>TELÉFONO</b><br /><span className="text-gris-oscuro">4772-8830</span></div>
            </div>
          </motion.div>

          {/* Side Panel */}
          <aside className="hidden lg:flex flex-col bg-negro-medio p-10 gap-8">
            <div className="text-center mb-4">
              <p className="text-dorado font-sans text-[10px] tracking-[4px] uppercase mb-2">NUESTRO RITUAL</p>
              <h3 className="text-xl font-heading font-black tracking-tight text-blanco">Mejores Servicios</h3>
            </div>

            <div className="space-y-6">
              {[
                { name: 'Corte Clásico', desc: 'Lavado, corte y peinado premium', price: '$22.500' },
                { name: 'Arreglo de Barba', desc: 'Perfilado con navaja y aceite', price: '$15.000' },
                { name: 'Combo Macchine', desc: 'Corte + Barba completa', price: '$33.000' }
              ].map((s, i) => (
                <div key={i} className="bg-negro border-panel p-5 rounded-xl flex justify-between items-center transition-all hover:border-rojo group">
                  <div>
                    <h4 className="text-xs font-heading font-bold tracking-[1px] text-blanco group-hover:text-rojo transition-colors uppercase">{s.name}</h4>
                    <p className="text-[11px] font-sans text-gris-oscuro mt-1">{s.desc}</p>
                  </div>
                  <span className="text-rojo font-bold font-sans text-sm">{s.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-8 border-t border-white/5">
              <div className="flex justify-between items-center mb-4 font-sans text-[11px] uppercase tracking-widest">
                <span className="text-gris-oscuro">Próximo Turno:</span>
                <span className="text-rojo font-bold">Hoy 17:30hs</span>
              </div>
              <div className="bg-negro p-5 rounded-xl border border-white/5">
                <p className="font-serif italic text-zinc-400 text-sm">"No es solo un corte. Es un ritual."</p>
                <p className="text-dorado font-sans text-[10px] font-black uppercase mt-3 tracking-[2px]">— The Macchine Team</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 lg:hidden">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-rojo"><ChevronDown size={20} /></motion.div>
        </div>
      </section>

      {/* 2. RESERVAS SECTION (MOVED UP) */}
      <section id="reservas" className="py-24 md:py-32 bg-negro relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionHeader ornament="TURNO ONLINE" title="RESERVÁ TU LUGAR" />
          <p className="text-center font-serif italic text-zinc-400 text-base md:text-lg mb-12 md:mb-16 -mt-8 px-4">Seleccioná el día y horario que más te convenga</p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-negro-medio rounded-3xl p-6 md:p-12 border-panel shadow-2xl relative z-10"
          >
            {/* Progress Bar */}
              <div className="flex items-center justify-between mb-12 md:mb-16 relative px-2">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
              {[1, 2, 3, 4].map((step) => {
                const isActive = step <= (selectedTime ? 4 : (selectedDate ? 3 : (selectedService ? 1 : 0)));
                return (
                  <div key={step} className={`relative z-10 w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center border transition-all duration-500 font-sans font-black text-xs md:text-sm ${isActive ? 'bg-rojo border-rojo text-blanco animate-pulse' : 'bg-negro border-white/10 text-white/20'}`}>
                    {step}
                  </div>
                );
              })}
            </div>

            <div className="space-y-12">
              {/* Step 1: Servicio */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-dorado uppercase tracking-[4px] text-[10px] font-black">
                  <Scissors size={14} /> Seleccionar Servicio
                </label>
                <div className="relative">
                  <select 
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-white/5 backdrop-blur-md border border-white/10 focus:border-rojo rounded-xl p-5 text-blanco font-sans font-bold appearance-none focus:outline-none transition-all cursor-pointer text-sm"
                  >
                    <option value="" disabled className="bg-negro">Elegir servicio...</option>
                    {SERVICES.map(s => <option key={s.id} value={s.name} className="bg-negro">{s.name} — {s.price}</option>)}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-dorado">
                    <ChevronDown size={18} />
                  </div>
                </div>
              </div>

              {/* Step 2: Calendario */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-dorado uppercase tracking-[4px] text-[10px] font-black">
                  <CalendarIcon size={14} /> Seleccionar Fecha
                </label>
                <div className="glass-panel p-6 md:p-8 rounded-3xl">
                  <BookingCalendar onDateSelect={handleDateSelect} />
                </div>
              </div>

              {/* Step 3: Horarios */}
              <AnimatePresence>
                {showTimes && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-6 pt-8 border-t border-white/5 overflow-hidden"
                  >
                    <label className="flex items-center gap-2 text-dorado uppercase tracking-[4px] text-[10px] font-black">
                      <Clock size={14} /> Seleccionar Horario
                    </label>
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {timeSlots.map(({ time, isOccupied }) => (
                        <button
                          key={time}
                          disabled={isOccupied}
                          onClick={() => setSelectedTime(time)}
                          className={`
                            p-4 rounded-xl font-sans text-xs font-black transition-all duration-300
                            ${isOccupied ? 'bg-negro-suave text-zinc-700 cursor-not-allowed border-none' : 
                             selectedTime === time ? 'bg-rojo text-blanco' : 
                             'bg-negro border-panel hover:border-rojo text-zinc-300'}
                          `}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Data */}
              <div className="grid md:grid-cols-2 gap-6 pt-10 border-t border-white/5">
                <input type="text" placeholder="Tu Nombre completo" className="w-full bg-negro border-panel focus:border-rojo p-5 rounded-xl text-blanco font-sans font-bold focus:outline-none transition-all placeholder:text-zinc-500 text-sm" />
                <input type="tel" placeholder="WhatsApp / Teléfono" className="w-full bg-negro border-panel focus:border-rojo p-5 rounded-xl text-blanco font-sans font-bold focus:outline-none transition-all placeholder:text-zinc-500 text-sm" />
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="wa-notify" className="w-5 h-5 rounded border-white/20 bg-negro checked:bg-rojo transition-all cursor-pointer" defaultChecked />
                <label htmlFor="wa-notify" className="text-zinc-500 font-sans text-xs cursor-pointer">Acepto ser contactado por WhatsApp para confirmar</label>
              </div>

              <button 
                onClick={handleConfirmBooking}
                className="w-full bg-rojo hover:bg-rojo-oscuro text-blanco font-sans font-black text-[14px] md:text-[16px] py-6 rounded-full uppercase tracking-[4px] transition-all duration-300 active:scale-95"
              >
                Confirmar Turno
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Mobile CTA Bar */}
      <div className="fixed bottom-0 left-0 w-full z-[100] lg:hidden p-4 pointer-events-none">
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="max-w-md mx-auto pointer-events-auto"
        >
          <a 
            href="#reservas" 
            className="flex items-center justify-center gap-3 w-full bg-rojo text-blanco py-4 px-6 rounded-2xl font-montserrat font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(204,31,31,0.4)] active:scale-95 transition-transform"
          >
            <Scissors size={18} />
            RESERVAR AHORA
          </a>
        </motion.div>
      </div>

      {/* 3. SERVICIOS SECTION */}
      <section id="servicios" className="py-24 md:py-32 bg-negro-medio relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeader ornament="NUESTROS SERVICIOS" title="LO QUE HACEMOS" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group glass-card p-8 md:p-10 rounded-3xl flex flex-col"
              >
                <div className="text-rojo/80 mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h4 className="text-xl md:text-2xl font-heading text-blanco mb-3 md:mb-4 group-hover:text-rojo transition-colors">{service.name}</h4>
                <p className="text-sm md:text-base text-gris-medio font-sans mb-8 line-clamp-2 leading-relaxed">
                  {service.desc}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-blanco font-sans font-black text-lg md:text-xl">{service.price}</span>
                  <a href="#reservas" className="text-zinc-400 border border-white/10 hover:bg-rojo hover:text-blanco px-5 py-2.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-widest transition-all">
                    Reservar
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOBRE NOSOTROS */}
      <section id="nosotros" className="py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-16 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center md:text-left"
          >
            <p className="text-dorado font-sans text-[10px] md:text-[14px] tracking-[4px] font-semibold mb-4 uppercase">QUIÉNES SOMOS</p>
            <h2 className="text-3xl md:text-6xl font-heading mb-8 md:mb-10 leading-tight font-black tracking-tight">EL ARTE<br />DEL BARBERO</h2>
            <div className="space-y-6 text-crema/70 font-sans text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto md:mx-0">
              <p>The Macchine Barber Company nació con una sola obsesión: devolver al corte masculino la dignidad y el ritual que merece.</p>
              <p>Cada cliente recibe un servicio pensado, ejecutado con precisión y terminado con detalle por nuestro equipo de expertos.</p>
            </div>
            <ul className="space-y-4 mb-12 flex flex-col items-center md:items-start">
              {['Técnica clásica y contemporánea', 'Atención personalizada con turno', 'Productos premium seleccionados'].map(item => (
                <li key={item} className="flex items-center gap-4 text-blanco/80 font-sans font-bold tracking-widest text-[11px] md:text-sm uppercase">
                  <div className="w-1.5 h-1.5 bg-rojo rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative px-4"
          >
            <div className="aspect-[4/5] bg-negro-medio rounded-3xl p-8 md:p-12 border-panel flex flex-col items-center justify-center text-center overflow-hidden shadow-2xl">
              <h3 className="text-7xl md:text-[10rem] font-heading font-black text-blanco/5 absolute -top-5 md:-top-10 -right-5 md:-right-10 pointer-events-none">TMC</h3>
              <div className="relative z-10">
                <Scissors size={48} className="text-rojo mb-6 md:mb-8 mx-auto" />
                <p className="text-xl md:text-3xl font-serif italic text-zinc-300 leading-relaxed mb-6 md:mb-8">
                  "No es solo un corte.<br className="hidden md:block" /> Es un ritual."
                </p>
                <div className="ornamental-line w-16 mx-auto mb-4" />
                <p className="text-dorado font-sans tracking-[0.4em] text-[9px] md:text-[10px] uppercase font-black">Est. Buenos Aires</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. GALERÍA SECTION */}
      <section id="galeria" className="py-24 md:py-32 bg-negro-medio">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeader ornament="NUESTROS TRABAJOS" title="LA GALERÍA" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {GALLERY.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border-panel shadow-lg"
              >
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: item.bg }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <div className="text-zinc-600 opacity-20 group-hover:opacity-60 transition-opacity duration-500 scale-[2.5]">
                    {item.icon}
                  </div>
                  <div className="absolute inset-0 bg-negro/60 group-hover:bg-rojo/20 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 md:translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-negro to-transparent">
                    <h5 className="text-xs md:text-lg font-heading text-blanco tracking-[2px] uppercase">{item.label}</h5>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESEÑAS SECTION */}
      <section className="py-24 md:py-32 bg-negro-medio">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeader ornament="OPINIONES" title="LO QUE DICEN" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden group hover:border-rojo/50 transition-all duration-500"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-rojo text-rojo" />)}
                </div>
                <p className="text-sm md:text-base text-zinc-300 font-sans italic mb-8 relative z-10 leading-relaxed">
                  {review.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-rojo/10 flex items-center justify-center text-rojo font-heading font-black text-xs md:text-base">
                    {review.name.charAt(0)}
                  </div>
                  <h6 className="font-heading text-xs md:text-sm tracking-[2px] font-bold uppercase">{review.name}</h6>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACTO Y MAPA */}
      <section id="contacto" className="py-24 md:py-32 bg-negro">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-16 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-dorado font-sans text-[10px] md:text-xs tracking-[4px] font-semibold mb-4 uppercase">ENCONTRANOS</p>
            <h2 className="text-3xl md:text-6xl font-heading mb-10 md:mb-12 font-black tracking-tight">DONDE ESTAMOS</h2>
            
                <div className="space-y-8 md:space-y-12">
              {[
                { label: 'Dirección', title: 'AV. FEDERICO LACROZE 3044', sub: 'Colegiales, Buenos Aires, Argentina', icon: <MapPin size={24} /> },
                { label: 'Teléfono', title: '(011) 4772-8830', sub: 'Reserva directa por WhatsApp', icon: <Phone size={24} /> },
                { label: 'Horarios', title: 'LUNES A SÁBADO', sub: 'Atención de 10:00 a 20:00 hs', icon: <Clock size={24} /> }
              ].map((item, i) => (
                <div key={i} className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 group">
                  <div className="p-4 rounded-full glass-panel group-hover:border-rojo text-rojo transition-all"><div className="w-6 h-6 flex items-center justify-center">{item.icon}</div></div>
                  <div>
                    <p className="text-dorado font-sans uppercase tracking-[3px] text-[9px] font-black mb-1 md:mb-2">{item.label}</p>
                    <h5 className="text-lg md:text-xl font-heading text-blanco mb-1">{item.title}</h5>
                    <p className="text-sm md:text-base text-zinc-400 font-sans">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center md:justify-start gap-6 mt-16 pt-16 border-t border-white/5">
              {[Instagram, MessageCircle, MapPin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border-panel text-rojo hover:bg-rojo hover:text-blanco transition-all duration-500">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full aspect-square bg-negro-medio rounded-3xl overflow-hidden border-panel shadow-2xl relative"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.900222383863!2d-58.45230000000001!3d-34.5801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM0JzQ4LjQiUyA1OMKwMjcnMDguMyJX!5e0!3m2!1ses!2sar!4v1713745200000!5m2!1ses!2sar"
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }} 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-negro py-10 md:py-12 relative border-t border-dorado/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 text-gris-oscuro font-sans text-[11px] uppercase tracking-[2px]">
          <span className="text-blanco font-bold">📍 AV. FEDERICO LACROZE 3044, BUENOS AIRES</span>
          <span className="hidden md:inline">|</span>
          <span>INSTAGRAM: @THEMACCHINEBARBER</span>
          <span className="hidden md:inline">|</span>
          <span>© 2024</span>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        {/* WhatsApp Float */}
        <motion.a 
          href="https://wa.me/541147728830"
          target="_blank"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          className="group relative flex items-center justify-center w-16 h-16 bg-rojo text-blanco rounded-full shadow-2xl transition-all"
        >
          <MessageCircle size={32} />
          <div className="absolute right-20 whitespace-nowrap bg-negro border border-rojo/20 py-2 px-4 rounded-xl opacity-0 translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
            <p className="text-xs font-sans font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> ¡Reservá por WhatsApp!
            </p>
          </div>
        </motion.a>

        {/* Back to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-16 h-16 bg-negro-medio border border-rojo/30 text-rojo rounded-full flex items-center justify-center hover:bg-rojo hover:text-negro transition-all shadow-xl"
            >
              <ArrowUp size={28} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* CSS Backdrop Grain Noise Background */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(204,31,31,0.02),transparent)]" />
      </div>
    </div>
  );
}
