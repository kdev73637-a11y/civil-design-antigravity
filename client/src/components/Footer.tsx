// components/Footer.tsx
import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer 
      style={{
        background: '#070C16', // ultra deep dark background
        color: '#94A3B8',
        borderTop: '1px solid rgba(201, 166, 107, 0.15)',
        padding: '5rem 0 2rem 0',
        fontFamily: 'var(--font-body)'
      }}
    >
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '4rem' }}>
          {/* Column 1: Company Profile */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <a href="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontFamily: 'var(--font-headings)', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '0.12em', color: '#FAFAFA' }}>
                UJJWAL
              </span>
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.45em', color: 'var(--secondary)', fontWeight: 600, marginTop: '2px' }}>
                INTERIOR
              </span>
            </a>
            <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Crafting premium luxury interior solutions in Dhanbad, Jharkhand. Over 12+ years of experience transforming residential and commercial dreams into breathtaking reality.
            </p>
          </div>

          {/* Column 2: Spaces We Serve */}
          <div>
            <h4 style={{ color: '#FAFAFA', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
              What We Do
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
              <li><a href="#services">Modular Kitchen Design</a></li>
              <li><a href="#services">Living Room Design</a></li>
              <li><a href="#services">Bedroom & Wardrobes</a></li>
              <li><a href="#services">Corporate Office Spaces</a></li>
              <li><a href="#services">Cafe & Restaurant Decor</a></li>
              <li><a href="#services">3D Elevation Planning</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h4 style={{ color: '#FAFAFA', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
              <li><button onClick={() => handleNavClick('services')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Services</button></li>
              <li><button onClick={() => handleNavClick('projects')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Portfolio Projects</button></li>
              <li><button onClick={() => handleNavClick('process')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Our Design Process</button></li>
              <li><button onClick={() => handleNavClick('calculator')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Budget Calculator</button></li>
              <li><button onClick={() => handleNavClick('testimonials')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Client Reviews</button></li>
              <li><button onClick={() => handleNavClick('contact')} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>Contact Office</button></li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
            <h4 style={{ color: '#FAFAFA', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              Get In Touch
            </h4>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
              <MapPin size={18} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
              <span>Shop No. 301, Equinox Plaza, Govindpur Road, Saraidhela, Dhanbad, JH - 828127</span>
            </div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <Phone size={18} style={{ color: 'var(--secondary)' }} />
              <a href="tel:+919972815385" style={{ color: '#FAFAFA', fontWeight: 500 }}>099728 15385</a>
            </div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <Mail size={18} style={{ color: 'var(--secondary)' }} />
              <a href="mailto:info@ujjwalinterior.com">info@ujjwalinterior.com</a>
            </div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <Clock size={18} style={{ color: 'var(--secondary)' }} />
              <span>Mon - Sun: 9:00 AM - 9:00 PM</span>
            </div>
          </div>
        </div>

        {/* Lower footer copyright */}
        <div 
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: '#64748B'
          }}
        >
          <p>© {currentYear} Ujjwal Interior. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <a href="/login" style={{ color: '#64748B' }}>Admin Login</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
