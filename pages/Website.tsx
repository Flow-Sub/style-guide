import React, { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail, ChevronRight, Check } from 'lucide-react';
import Button from '../components/ui/Button';
import { COURSE_DATA } from '../types';

// Subcomponents for the Website Page
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-pgi-teal text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <div className="w-8 h-8 bg-pgi-gold rounded-sm flex items-center justify-center font-heading font-bold text-pgi-dark">
             PGI
           </div>
           <span className="font-heading font-bold text-xl tracking-wide">INSTITUTE</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Courses', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-semibold hover:text-pgi-gold transition-colors uppercase tracking-wide"
            >
              {item}
            </a>
          ))}
          <a href="#contact">
            <Button variant="primary" className="py-2 px-6 text-xs">Enroll Now</Button>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-pgi-teal border-t border-white/10 px-6 py-8 space-y-4">
           {['Home', 'Courses', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="block text-lg font-semibold hover:text-pgi-gold"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const HeroSection: React.FC = () => (
  <section id="home" className="relative bg-pgi-clay/10 min-h-[600px] flex items-center pt-12 pb-20 overflow-hidden">
    {/* Decorative Background Elements */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-pgi-teal/10 skew-x-12 transform translate-x-20"></div>
    
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <div className="space-y-8">
        <div className="inline-block px-4 py-1 bg-pgi-gold/20 text-pgi-clay font-bold text-xs uppercase tracking-widest rounded-full">
          Unlock Your Potential
        </div>
        <h1 className="font-heading text-5xl md:text-6xl font-bold text-pgi-dark leading-tight">
          Excelling on the <br />
          <span className="text-pgi-teal">basis of personality.</span>
        </h1>
        <p className="font-sans text-lg text-gray-600 max-w-lg leading-relaxed">
          PGI Institute empowers young adults to build successful careers through comprehensive personality development and specialized skills training.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#courses"><Button variant="primary">Explore Courses</Button></a>
          <a href="#contact"><Button variant="secondary">Contact Us</Button></a>
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 bg-pgi-gold transform translate-x-4 translate-y-4 rounded-lg"></div>
        <img 
          src="https://picsum.photos/seed/pgistudent1/800/600" 
          alt="Students discussing" 
          className="relative w-full h-auto rounded-lg shadow-xl object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
        />
      </div>
    </div>
  </section>
);

const CourseCard: React.FC<{ course: any }> = ({ course }) => (
  <div className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden flex flex-col h-full">
    <div className="h-2 bg-pgi-teal group-hover:bg-pgi-gold transition-colors"></div>
    <div className="p-8 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-4">
        <span className="text-5xl font-heading font-bold text-gray-100 group-hover:text-pgi-clay/10 transition-colors">
          {course.id}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-pgi-teal bg-pgi-teal/10 px-2 py-1 rounded">
          {course.duration}
        </span>
      </div>
      <h3 className="font-heading text-xl font-bold text-pgi-dark mb-3 group-hover:text-pgi-teal transition-colors">
        {course.title}
      </h3>
      <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">
        {course.description}
      </p>
      <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
        <span className="text-gray-400">Eligibility: <span className="text-pgi-dark font-semibold">{course.eligibility}</span></span>
      </div>
    </div>
  </div>
);

const CoursesSection: React.FC = () => (
  <section id="courses" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="font-heading text-4xl font-bold text-pgi-dark mb-4">Our Specialized Modules</h2>
        <div className="w-20 h-1 bg-pgi-gold mx-auto mb-6"></div>
        <p className="text-gray-600 text-lg">
          Nine comprehensive modules designed to transform your professional capabilities and personal confidence.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSE_DATA.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  </section>
);

const ContactSection: React.FC = () => (
  <section id="contact" className="py-24 bg-pgi-light/30">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="font-heading text-4xl font-bold text-pgi-dark mb-4">Get in Touch</h2>
            <div className="w-20 h-1 bg-pgi-gold mb-6"></div>
            <p className="text-gray-600 text-lg">
              Ready to excel? Contact us today to learn more about our upcoming batches and admission process.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pgi-teal/10 rounded-full flex items-center justify-center text-pgi-teal shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-heading font-bold text-pgi-dark">Phone</h4>
                <p className="text-gray-500">+92 51 123 4567</p>
                <p className="text-gray-500">+92 300 987 6543</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pgi-teal/10 rounded-full flex items-center justify-center text-pgi-teal shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-heading font-bold text-pgi-dark">Email</h4>
                <p className="text-gray-500">admissions@pgi-institute.edu.pk</p>
                <p className="text-gray-500">info@pgi-institute.edu.pk</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-pgi-teal/10 rounded-full flex items-center justify-center text-pgi-teal shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="font-heading font-bold text-pgi-dark">Location</h4>
                <p className="text-gray-500">
                  Plot 14-B, Sector F-7/2,<br />
                  Islamabad, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden relative shadow-inner">
             <img src="https://picsum.photos/seed/mapislamabad/800/400" className="w-full h-full object-cover opacity-60" alt="Map Location" />
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-white/90 px-4 py-2 rounded-lg shadow-sm font-semibold text-pgi-dark flex items-center gap-2">
                 <MapPin size={16} className="text-pgi-clay" /> PGI Campus
               </div>
             </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border-t-4 border-pgi-teal">
          <h3 className="font-heading text-2xl font-bold text-pgi-dark mb-6">Send us a message</h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-pgi-dark">Full Name</label>
                <input type="text" className="w-full bg-pgi-light/20 border border-gray-200 rounded p-3 focus:outline-none focus:border-pgi-dark focus:bg-white transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-pgi-dark">Phone Number</label>
                <input type="tel" className="w-full bg-pgi-light/20 border border-gray-200 rounded p-3 focus:outline-none focus:border-pgi-dark focus:bg-white transition-colors" placeholder="+92 300..." />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-pgi-dark">Email Address</label>
              <input type="email" className="w-full bg-pgi-light/20 border border-gray-200 rounded p-3 focus:outline-none focus:border-pgi-dark focus:bg-white transition-colors" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-pgi-dark">Interested Module</label>
              <select className="w-full bg-pgi-light/20 border border-gray-200 rounded p-3 focus:outline-none focus:border-pgi-dark focus:bg-white transition-colors text-gray-600">
                <option>Select a course...</option>
                {COURSE_DATA.map(c => <option key={c.id}>{c.title}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-pgi-dark">Message</label>
              <textarea rows={4} className="w-full bg-pgi-light/20 border border-gray-200 rounded p-3 focus:outline-none focus:border-pgi-dark focus:bg-white transition-colors" placeholder="How can we help you?"></textarea>
            </div>

            <Button variant="submit" className="w-full">Submit Inquiry</Button>
          </form>
        </div>

      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-pgi-dark text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12 border-b border-gray-700 pb-12">
      <div className="space-y-4">
        <h3 className="font-heading font-bold text-2xl tracking-wider">PGI</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          The premier institute for personality development and career acceleration. Building the leaders of tomorrow.
        </p>
      </div>
      
      <div>
        <h4 className="font-heading font-bold mb-6 text-pgi-gold">Quick Links</h4>
        <ul className="space-y-3 text-sm text-gray-400">
          <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
          <li><a href="#courses" className="hover:text-white transition-colors">All Courses</a></li>
          <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
          <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
        </ul>
      </div>

      <div>
        <h4 className="font-heading font-bold mb-6 text-pgi-gold">Courses</h4>
        <ul className="space-y-3 text-sm text-gray-400">
          <li>Communication Skills</li>
          <li>Leadership</li>
          <li>Public Speaking</li>
          <li>Corporate Etiquette</li>
        </ul>
      </div>

      <div>
        <h4 className="font-heading font-bold mb-6 text-pgi-gold">Connect</h4>
        <div className="flex gap-4">
           {/* Social Placeholders */}
           <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-pgi-teal transition-colors cursor-pointer">
             <span className="font-bold text-xs">FB</span>
           </div>
           <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-pgi-teal transition-colors cursor-pointer">
             <span className="font-bold text-xs">IG</span>
           </div>
           <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center hover:bg-pgi-teal transition-colors cursor-pointer">
             <span className="font-bold text-xs">LI</span>
           </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-600">
      &copy; {new Date().getFullYear()} PGI Institute. All Rights Reserved.
    </div>
  </footer>
);

const Website: React.FC = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Website;