import React, { useState, useEffect, useRef } from 'react';
import { 
  Palette, Type, Layout, Image as ImageIcon, 
  MousePointer, Check, X, Hash, ChevronDown, 
  Shuffle, Sun, Moon, Plus
} from 'lucide-react';
import Button from '../components/ui/Button';

// --- Types & Data ---

const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'brand', label: 'Brand Identity' },
  { id: 'colors', label: 'Color System' },
  { id: 'typography', label: 'Typography' },
  { id: 'overview', label: 'System Overview' }, // New Section
  { id: 'ui', label: 'UI Components' },
  { id: 'imagery', label: 'Photography' },
];

// --- Sub-Components ---

const NavigationDots: React.FC<{ activeId: string; onSelect: (id: string) => void }> = ({ activeId, onSelect }) => (
  <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-4">
    {SECTIONS.map((section) => (
      <button
        key={section.id}
        onClick={() => onSelect(section.id)}
        className="group flex items-center justify-end gap-4 relative"
        aria-label={`Scroll to ${section.label}`}
      >
        <span className={`
          text-xs font-bold uppercase tracking-widest transition-all duration-300
          ${activeId === section.id ? 'opacity-100 translate-x-0 text-pgi-dark' : 'opacity-0 translate-x-4 pointer-events-none text-gray-400'}
        `}>
          {section.label}
        </span>
        <div className={`
          w-3 h-3 rounded-full border-2 transition-all duration-300
          ${activeId === section.id ? 'bg-pgi-teal border-pgi-teal scale-125' : 'bg-transparent border-gray-300 group-hover:border-pgi-gold'}
        `} />
      </button>
    ))}
  </div>
);

const BrandCard: React.FC<{ title: string; desc: string; icon: React.ReactNode; bgClass: string; textClass: string }> = ({ title, desc, icon, bgClass, textClass }) => (
  <div className={`${bgClass} p-10 rounded-3xl shadow-xl flex flex-col justify-between h-full transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}>
    <div className="mb-6">
      <div className={`w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center ${textClass} mb-6`}>
        {icon}
      </div>
      <h3 className={`font-heading text-3xl font-bold mb-4 ${textClass}`}>{title}</h3>
      <div className={`h-1 w-20 bg-white/30 rounded mb-6`}></div>
    </div>
    <p className={`text-lg leading-relaxed opacity-90 font-light ${textClass}`}>{desc}</p>
  </div>
);

const ColorSwatch: React.FC<{ name: string; hex: string; variable: string; dark?: boolean }> = ({ name, hex, variable, dark = false }) => (
  <div className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110" style={{ backgroundColor: hex }} />
    <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10 backdrop-blur-[1px]">
       <div className="flex justify-between items-start">
         <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/20 backdrop-blur-md ${dark ? 'text-black' : 'text-white'}`}>
            {hex}
         </span>
       </div>
       <div>
         <p className={`font-heading font-bold text-xl ${dark ? 'text-black' : 'text-white'}`}>{name}</p>
         <p className={`font-mono text-xs mt-1 opacity-70 ${dark ? 'text-black' : 'text-white'}`}>{variable}</p>
       </div>
    </div>
    {/* Default Label (Visible when not hovering) */}
    <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity duration-300">
        <p className={`font-heading font-bold text-lg ${name === 'White' || name === 'Light Grey' ? 'text-pgi-dark' : 'text-white'}`}>{name}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const DesignSystem: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Spy Logic for Snap Scrolling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollTop + (window.innerHeight / 2);
      const currentSection = SECTIONS.find(section => {
        const el = document.getElementById(section.id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          return scrollPosition >= offsetTop && scrollPosition < (offsetTop + offsetHeight);
        }
        return false;
      });

      if (currentSection && currentSection.id !== activeSection) {
        setActiveSection(currentSection.id);
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    const container = containerRef.current;
    if (el && container) {
      container.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-neutral-50 font-sans text-pgi-dark relative">
      
      {/* Fixed Navigation Dots */}
      <NavigationDots activeId={activeSection} onSelect={scrollToSection} />

      {/* Main Snap Container */}
      <div 
        ref={containerRef} 
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        
        {/* 1. HERO SECTION */}
        <section id="hero" className="snap-start w-full h-screen relative flex items-center justify-center bg-pgi-dark text-white overflow-hidden">
           {/* Background Elements */}
           <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
           <div className="absolute top-0 right-0 w-[50vw] h-full bg-gradient-to-l from-pgi-teal/90 to-transparent skew-x-12 transform translate-x-20"></div>
           
           <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
            <div className="flex justify-center mb-8">
              {/* Logo Image */}
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.3)] animate-fade-in-up">
                <img src="https://ik.imagekit.io/tslnuz0b3/PGI%20Logo%20final.jpg" alt="PGI Logo" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
            <h1 className="font-heading text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-none animate-fade-in-up delay-100">
              Design <span className="text-pgi-gold">System</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto mb-12 animate-fade-in-up delay-200">
              The visual language of PGI Institute. Defines our personality, ensures consistency, and builds trust.
            </p>
            <button 
              onClick={() => scrollToSection('brand')}
              className="animate-bounce p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronDown size={32} />
            </button>
          </div>

        </section>

        {/* 2. BRAND IDENTITY */}
        <section id="brand" className="snap-start w-full h-screen flex flex-col justify-center px-8 md:px-20 bg-white relative">
            <div className="max-w-7xl mx-auto w-full h-[85vh] flex flex-col justify-center">
              <div className="mb-12 text-center md:text-left">
                  <h2 className="font-heading text-5xl font-bold text-pgi-dark mb-4">Brand Identity</h2>
                  <p className="text-xl text-gray-500 max-w-2xl">Core pillars defining our visual and tonal direction.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-grow max-h-[600px]">
                <BrandCard 
                  title="Professional" 
                  desc="We maintain a clean, structured aesthetic. Our design conveys expertise, authority, and reliability through precise layouts and refined typography."
                  icon={<Hash size={24} />}
                  bgClass="bg-pgi-teal"
                  textClass="text-white"
                />
                <BrandCard 
                  title="Simplicity" 
                  desc="Clarity is key. We remove the unnecessary to let the message shine. Use generous white space to create a sense of calm and focus."
                  icon={<Layout size={24} />}
                  bgClass="bg-pgi-dark"
                  textClass="text-white"
                />
                <BrandCard 
                  title="Trust" 
                  desc="Warm golden accents and earthy clay tones balance our corporate teal, making the brand feel approachable, human, and grounded."
                  icon={<Check size={24} />}
                  bgClass="bg-pgi-gold"
                  textClass="text-pgi-dark"
                />
              </div>
            </div>
        </section>

        {/* 3. COLORS */}
        <section id="colors" className="snap-start w-full h-screen flex flex-col justify-center px-8 md:px-20 bg-gray-50">
            <div className="max-w-7xl mx-auto w-full h-[85vh] flex flex-col justify-center">
               <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
                  <div>
                    <h2 className="font-heading text-5xl font-bold text-pgi-dark mb-4">Color Palette</h2>
                    <p className="text-xl text-gray-500">A sophisticated blend of deep corporate tones and warm accents.</p>
                  </div>
                  <Palette size={48} className="text-pgi-teal opacity-20" />
               </div>

               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {/* Primary */}
                  <ColorSwatch name="Primary Teal" hex="#1FA5A5" variable="bg-pgi-teal" />
                  <ColorSwatch name="Golden Accent" hex="#CDAE5E" variable="bg-pgi-gold" />
                  <ColorSwatch name="Clay Brown" hex="#9C7150" variable="bg-pgi-clay" />
                  
                  {/* Neutrals */}
                  <ColorSwatch name="Dark Grey" hex="#444444" variable="bg-pgi-dark" />
                  <ColorSwatch name="Light Grey" hex="#D6D6D6" variable="bg-pgi-light" dark />
                  <ColorSwatch name="White" hex="#FFFFFF" variable="bg-white" dark />
               </div>
            </div>
        </section>

        {/* 4. TYPOGRAPHY */}
        <section id="typography" className="snap-start w-full h-screen flex flex-col md:flex-row bg-white overflow-hidden">
            {/* Left Panel - Info */}
            <div className="w-full md:w-1/3 bg-pgi-teal text-white p-12 md:p-20 flex flex-col justify-center relative">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               <div className="relative z-10">
                 <Type size={64} className="mb-8 opacity-50" />
                 <h2 className="font-heading text-5xl font-bold mb-6">Typography</h2>
                 <p className="text-lg opacity-80 mb-12 leading-relaxed">
                   We use a combination of <strong>Poppins</strong> for headings to provide geometric stability and <strong>Open Sans</strong> for body text to ensure optimal readability across all devices.
                 </p>
                 <div className="space-y-6">
                    <div>
                      <span className="block text-xs uppercase tracking-widest opacity-50 mb-1">Headings</span>
                      <span className="font-heading text-2xl font-bold">Poppins</span>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-widest opacity-50 mb-1">Body</span>
                      <span className="font-sans text-2xl">Open Sans</span>
                    </div>
                 </div>
               </div>
            </div>

            {/* Right Panel - Preview */}
            <div className="w-full md:w-2/3 p-12 md:p-20 flex flex-col justify-center bg-white text-pgi-dark">
               <div className="space-y-12 max-w-3xl">
                  {/* Scale */}
                  <div className="space-y-4 border-l-4 border-pgi-gold pl-8">
                     <h1 className="font-heading text-6xl font-bold">Heading 1</h1>
                     <h2 className="font-heading text-4xl font-bold text-gray-700">Heading 2</h2>
                     <h3 className="font-heading text-2xl font-semibold text-pgi-teal">Heading 3</h3>
                  </div>
                  
                  {/* Paragraph */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <p className="font-sans text-lg leading-relaxed text-gray-600">
                      <strong>Body Large.</strong> PGI Institute empowers young adults to build successful careers. Our comprehensive curriculum covers leadership, communication, and emotional intelligence.
                    </p>
                    <p className="font-sans text-sm leading-relaxed text-gray-500">
                      <strong>Body Small.</strong> Designed for captions and secondary information. Typography should always maintain a clear hierarchy to guide the user's eye through the content naturally.
                    </p>
                  </div>
               </div>
            </div>
        </section>

        {/* 5. SYSTEM OVERVIEW (New Dashboard) */}
        <section id="overview" className="snap-start w-full h-screen flex flex-col justify-center px-8 md:px-20 bg-gray-50 text-pgi-dark">
           <div className="max-w-7xl mx-auto w-full h-[85vh] flex flex-col justify-center">
             <div className="flex items-center justify-between mb-8">
               <h2 className="font-heading text-4xl font-bold">System Overview</h2>
               <div className="flex gap-2">
                 <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold hover:bg-gray-50 transition-colors">
                   <Sun size={14} /> <Moon size={14} className="opacity-30" />
                 </button>
                 <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold text-pgi-teal hover:bg-gray-50 transition-colors">
                   <Shuffle size={14} /> Shuffle C
                 </button>
               </div>
             </div>

             {/* Top Row: Colors & Add Box */}
             <div className="flex flex-col md:flex-row gap-6 mb-6 h-[45%]">
               
               {/* Left: Palette */}
               <div className="flex-grow flex gap-6">
                  {/* Neutrals Strip */}
                  <div className="w-1/4 h-full bg-white rounded-2xl shadow-sm border border-gray-200 p-4 flex flex-col">
                    <span className="text-sm font-bold mb-4">Neutrals</span>
                    <div className="flex-grow flex flex-col rounded-lg overflow-hidden">
                      <div className="flex-grow bg-[#F8F9FA]"></div>
                      <div className="flex-grow bg-[#E9ECEF]"></div>
                      <div className="flex-grow bg-[#DEE2E6]"></div>
                      <div className="flex-grow bg-[#CED4DA]"></div>
                      <div className="flex-grow bg-[#ADB5BD]"></div>
                      <div className="flex-grow bg-[#6C757D]"></div>
                      <div className="flex-grow bg-[#495057]"></div>
                      <div className="flex-grow bg-[#343A40]"></div>
                      <div className="flex-grow bg-[#212529]"></div>
                    </div>
                  </div>

                  {/* Main Colors */}
                  <div className="w-1/3 h-full bg-pgi-teal rounded-2xl shadow-sm p-6 relative group overflow-hidden">
                     <div className="relative z-10 text-white flex flex-col h-full justify-between">
                        <span className="font-bold">Primary Teal</span>
                        <div>
                          <p className="font-heading text-3xl font-bold mb-1">1FA5A5</p>
                          <div className="h-1 w-full bg-white/30 rounded-full overflow-hidden">
                             <div className="w-2/3 h-full bg-white"></div>
                          </div>
                        </div>
                     </div>
                     <div className="absolute bottom-4 right-4 bg-white/20 px-2 py-1 rounded text-xs text-white font-bold backdrop-blur-md">Main</div>
                  </div>

                  <div className="flex-grow flex flex-col gap-6">
                     <div className="h-1/2 bg-pgi-gold rounded-2xl shadow-sm p-6 flex flex-col justify-between text-white">
                        <span className="font-bold opacity-90">Golden Accent</span>
                        <div>
                           <span className="font-heading text-xl">CDAE5E</span>
                           <div className="flex gap-1 mt-2">
                             <div className="h-2 w-8 bg-white/60 rounded-full"></div>
                             <div className="h-2 w-4 bg-white/30 rounded-full"></div>
                             <div className="h-2 w-12 bg-black/20 rounded-full"></div>
                           </div>
                        </div>
                     </div>
                     <div className="h-1/2 bg-pgi-clay rounded-2xl shadow-sm p-6 flex flex-col justify-between text-white">
                        <span className="font-bold opacity-90">Clay Brown</span>
                        <div>
                           <span className="font-heading text-xl">9C7150</span>
                           <div className="flex gap-1 mt-2">
                             <div className="h-2 w-6 bg-white/60 rounded-full"></div>
                             <div className="h-2 w-4 bg-white/30 rounded-full"></div>
                             <div className="h-2 w-16 bg-black/20 rounded-full"></div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Right: Empty/Add Box */}
               <div className="hidden md:flex w-1/4 bg-gray-100 rounded-2xl shadow-inner border border-gray-200 items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                  <Plus size={32} className="text-gray-400" />
               </div>
             </div>

             {/* Bottom Row: Typography & UI */}
             <div className="flex flex-col md:flex-row gap-6 h-[40%]">
               
               {/* Typography */}
               <div className="w-full md:w-1/2 flex gap-6">
                 <div className="w-1/2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-sm font-bold text-gray-500 mb-2 block">Heading</span>
                      <h3 className="font-heading text-4xl font-bold text-pgi-dark">Poppins</h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-500 to-red-500"></div> Google Fonts
                    </div>
                 </div>
                 <div className="w-1/2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-sm font-bold text-gray-500 mb-2 block">Body</span>
                      <p className="font-sans text-4xl text-pgi-dark">Open Sans</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-500 to-red-500"></div> Google Fonts
                    </div>
                 </div>
               </div>

               {/* UI Styling */}
               <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-center mb-6">
                     <span className="font-heading font-bold text-lg">UI Elements</span>
                     <button className="flex items-center gap-2 px-2 py-1 rounded bg-gray-50 text-xs font-bold border border-gray-200">
                        <Shuffle size={10} /> Shuffle U
                     </button>
                  </div>
                  <div className="flex gap-6 items-start">
                     <div className="space-y-3">
                        <Button variant="primary" className="w-full">Primary</Button>
                        <Button variant="secondary" className="w-full">Secondary</Button>
                     </div>
                     <div className="flex-grow space-y-3">
                        <div className="h-10 w-full bg-gray-50 border border-gray-200 rounded px-3 flex items-center text-sm text-gray-400">
                           Input field...
                        </div>
                        <div className="flex gap-2">
                           <div className="h-8 w-8 rounded bg-pgi-teal flex items-center justify-center text-white"><Check size={16} /></div>
                           <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center text-red-500"><X size={16} /></div>
                        </div>
                     </div>
                  </div>
               </div>
             </div>

           </div>
        </section>

        {/* 6. UI COMPONENTS */}
        <section id="ui" className="snap-start w-full h-screen flex flex-col justify-center px-8 md:px-20 bg-neutral-100">
           <div className="max-w-7xl mx-auto w-full h-[85vh] flex flex-col justify-center">
              <div className="mb-12">
                 <h2 className="font-heading text-5xl font-bold text-pgi-dark mb-4">UI Components</h2>
                 <p className="text-xl text-gray-500">Interactive elements designed for clarity and engagement.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                 {/* Buttons Showcase */}
                 <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
                    <h3 className="font-heading text-2xl font-bold mb-8 flex items-center gap-3">
                       <MousePointer className="text-pgi-teal" /> Interactive Buttons
                    </h3>
                    <div className="space-y-6">
                       <div className="flex items-center justify-between">
                          <Button variant="primary">Primary Action</Button>
                          <span className="text-xs font-mono text-gray-400">bg-pgi-gold</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <Button variant="secondary">Secondary Action</Button>
                          <span className="text-xs font-mono text-gray-400">bg-pgi-clay</span>
                       </div>
                       <div className="flex items-center justify-between">
                          <Button variant="submit">Submit Button</Button>
                          <span className="text-xs font-mono text-gray-400">bg-pgi-teal</span>
                       </div>
                    </div>
                 </div>

                 {/* Inputs Showcase */}
                 <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
                    <h3 className="font-heading text-2xl font-bold mb-8 flex items-center gap-3">
                       <Type className="text-pgi-teal" /> Form Controls
                    </h3>
                    <div className="space-y-6">
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-pgi-dark">Default Input</label>
                          <input type="text" placeholder="Enter details..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-pgi-teal transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-sm font-bold text-pgi-teal">Active Input</label>
                          <input type="text" defaultValue="Focused state" className="w-full bg-white border border-pgi-teal ring-4 ring-pgi-teal/10 rounded-lg px-4 py-3 text-sm focus:outline-none" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* 7. IMAGERY */}
        <section id="imagery" className="snap-start w-full h-screen flex flex-col justify-center px-8 md:px-20 bg-pgi-dark text-white">
           <div className="max-w-7xl mx-auto w-full h-[85vh] flex flex-col justify-center">
              <div className="flex justify-between items-end mb-12">
                 <div>
                    <h2 className="font-heading text-5xl font-bold mb-4">Photography</h2>
                    <p className="text-xl text-gray-400 max-w-2xl">Visuals should be authentic, professional, and optimistic.</p>
                 </div>
                 <ImageIcon size={48} className="text-pgi-gold opacity-50" />
              </div>

              <div className="grid md:grid-cols-2 gap-8 h-[500px]">
                 {/* DO Card */}
                 <div className="relative group rounded-3xl overflow-hidden shadow-2xl h-full border-4 border-transparent hover:border-green-500 transition-colors duration-300">
                    <img 
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop" 
                      alt="Students collaborating" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                       <div className="flex items-center gap-3 mb-2 text-green-400">
                          <div className="bg-green-500/20 p-2 rounded-full"><Check size={20} /></div>
                          <span className="font-bold tracking-widest uppercase">Do This</span>
                       </div>
                       <p className="text-gray-300 text-sm">Use natural lighting and candid interactions. Show genuine engagement and diversity.</p>
                    </div>
                 </div>

                 {/* DON'T Card */}
                 <div className="relative group rounded-3xl overflow-hidden shadow-2xl h-full border-4 border-transparent hover:border-red-500 transition-colors duration-300 grayscale opacity-70 hover:opacity-100 hover:grayscale-0">
                    <img 
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop" 
                      alt="Dark moody overly stylized" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-8">
                       <div className="flex items-center gap-3 mb-2 text-red-400">
                          <div className="bg-red-500/20 p-2 rounded-full"><X size={20} /></div>
                          <span className="font-bold tracking-widest uppercase">Don't Do This</span>
                       </div>
                       <p className="text-gray-300 text-sm">Avoid heavy filters, dark moody tones, or staged "stock photo" looks that feel artificial.</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

      </div>
    </div>
  );
};

export default DesignSystem;