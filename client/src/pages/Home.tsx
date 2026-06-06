// pages/Home.tsx
import React, { useState, useEffect } from 'react';
import { api } from '../api';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import CostCalculator from '../components/CostCalculator';
import Modal from '../components/Modal';
import { 
  Check, 
  MapPin, 
  Phone, 
  ChevronRight, 
  Play, 
  Send, 
  Compass, 
  Sparkles, 
  Wrench, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  MessageCircle
} from 'lucide-react';

export const Home: React.FC = () => {
  // Data states
  const [projects, setProjects] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // UI states
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Consultation and Contact Form states
  const [consultationName, setConsultationName] = useState('');
  const [consultationPhone, setConsultationPhone] = useState('');
  const [consultationMsg, setConsultationMsg] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState({ consult: false, contact: false });
  const [formLoading, setFormLoading] = useState({ consult: false, contact: false });

  useEffect(() => {
    // Fetch projects and testimonials
    const loadPublicData = async () => {
      try {
        const [projData, testData] = await Promise.all([
          api.getProjects(activeCategory === 'All' ? undefined : activeCategory),
          api.getTestimonials()
        ]);
        setProjects(projData);
        setTestimonials(testData);
      } catch (err) {
        console.error('Failed to load public data', err);
      }
    };
    loadPublicData();
  }, [activeCategory]);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultationName || !consultationPhone) return;
    setFormLoading({ ...formLoading, consult: true });
    try {
      await api.createLead({
        name: consultationName,
        phone: consultationPhone,
        projectType: 'Free Consultation Request',
        notes: consultationMsg || 'Requested via landing page bottom banner consultation box.'
      });
      setFormSuccess({ ...formSuccess, consult: true });
      setConsultationName('');
      setConsultationPhone('');
      setConsultationMsg('');
    } catch (err) {
      alert('Failed to send consultation request. Please try again.');
    } finally {
      setFormLoading({ ...formLoading, consult: false });
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setFormLoading({ ...formLoading, contact: true });
    try {
      await api.createContact({
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        message: contactMessage
      });
      setFormSuccess({ ...formSuccess, contact: true });
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMessage('');
    } catch (err) {
      alert('Failed to submit message. Please try again.');
    } finally {
      setFormLoading({ ...formLoading, contact: false });
    }
  };

  // Design Process Step data
  const processSteps = [
    { step: 'Step 1', title: 'Consultation', desc: 'Understanding your requirements, lifestyle preferences, and budget goals during our initial meeting.' },
    { step: 'Step 2', title: 'Site Analysis', desc: 'Comprehensive measurement checks, daylight mapping, and structural assessment of the raw space.' },
    { step: 'Step 3', title: 'Concept Design', desc: 'Creation of floor layout plans, mood boards, and aesthetic styling directions.' },
    { step: 'Step 4', title: '3D Visualization', desc: 'Developing photorealistic 3D renders so you can walk through and see your finished interiors before execution.' },
    { step: 'Step 5', title: 'Material Selection', desc: 'Visiting premium showrooms to select specific veneers, hardware, marbles, and finishes.' },
    { step: 'Step 6', title: 'Project Execution', desc: 'On-site partition setup, ceiling framing, custom joinery, carpentry, and electrical wiring.' },
    { step: 'Step 7', title: 'Final Delivery', desc: 'Deep cleaning, paint touchups, quality auditing, and the exciting keys handover ceremony!' }
  ];

  return (
    <div style={{ paddingTop: '70px' }}>
      
      {/* 1. HERO SECTION */}
      <section 
        id="hero" 
        style={{
          height: 'calc(100vh - 70px)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: '#0F172A', // Midnight deep dark background
          color: '#FAFAFA',
          overflow: 'hidden'
        }}
      >
        {/* Luxury Background Image Placeholder with golden gradient overlay */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.25,
            zIndex: 1
          }}
        />
        {/* Shadow Overlay */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.7) 100%)',
            zIndex: 2
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ maxWidth: '750px', animation: 'slideUp 0.8s ease' }}>
            <span className="gold-accent-text" style={{ display: 'inline-block', marginBottom: '1rem' }}>Luxury Interiors & Architecture</span>
            <h1 style={{ fontSize: '3.5rem', fontFamily: 'var(--font-headings)', fontWeight: 600, lineHeight: 1.15, marginBottom: '1.5rem', color: '#FAFAFA' }}>
              Transforming Spaces with Creativity, Functionality & Excellence
            </h1>
            <p style={{ fontSize: '1.15rem', color: '#CBD5E1', marginBottom: '2.5rem', lineHeight: '1.6' }}>
              Premium Interior Design & Architectural Solutions in Dhanbad. We create elegant residential and commercial spaces tailored to your lifestyle and business goals.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#calculator" className="btn btn-gold" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                Book Free Consultation <ArrowRight size={16} />
              </a>
              <a href="#projects" className="btn btn-secondary" style={{ color: '#FAFAFA', borderColor: 'rgba(255,255,255,0.2)' }}>
                View Projects
              </a>
            </div>
          </div>

          {/* Key Metric Stats overlay */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(4, 1fr)', 
              gap: '2rem', 
              marginTop: '4rem', 
              borderTop: '1px solid rgba(255,255,255,0.1)', 
              paddingTop: '2rem',
              maxWidth: '900px'
            }}
            className="hero-stats-grid"
          >
            {[
              { value: '12+', label: 'Years Experience' },
              { value: '500+', label: 'Happy Clients' },
              { value: '100+', label: 'Completed Projects' },
              { value: '4.9★', label: 'Client Rating' }
            ].map((stat, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--secondary)' }}>{stat.value}</span>
                <span style={{ fontSize: '0.85rem', color: '#94A3B8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRUST BANNER */}
      <section 
        style={{ 
          background: 'rgba(201, 166, 107, 0.05)', 
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--border)'
        }}
      >
        <div className="container">
          <div 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              flexWrap: 'wrap', 
              gap: '1.5rem',
              fontSize: '0.9rem',
              fontWeight: 500
            }}
            className="trust-flex"
          >
            {[
              '12+ Years Experience',
              'End-to-End Solutions',
              'Modern Design Concepts',
              'Transparent Management',
              'On-Time Delivery',
              'Premium Materials',
              'Affordable Pricing'
            ].map((text, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text)' }}>
                <Check size={16} style={{ color: 'var(--secondary)' }} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT COMPANY */}
      <section id="about" className="section">
        <div className="container">
          <div className="grid-2">
            {/* Column 1: Descriptive text */}
            <div style={{ paddingRight: '2rem' }}>
              <span className="gold-accent-text">Crafting Duplexes & Modular Kitchens</span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>About Ujjwal Interior</h2>
              <div className="gold-accent-line"></div>
              <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
                Ujjwal Interior is a professional interior design and architectural solutions company based in Dhanbad, Jharkhand. We specialize in creating beautiful, functional, and customized residential and commercial interiors that reflect our clients' personalities, lifestyles, and business objectives.
              </p>
              <p style={{ marginBottom: '2rem', fontSize: '1.05rem', lineHeight: '1.7' }}>
                From concept to execution, our team delivers complete turnkey interior solutions with exceptional craftsmanship, innovative design thinking, and meticulous attention to detail.
              </p>
              
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(201,166,107,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                    <Compass size={20} />
                  </div>
                  <div>
                    <h5 style={{ fontWeight: 600, fontSize: '0.95rem' }}>Creative Layouts</h5>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(201,166,107,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary)' }}>
                    <Wrench size={20} />
                  </div>
                  <div>
                    <h5 style={{ fontWeight: 600, fontSize: '0.95rem' }}>Bespoke Craft</h5>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Premium image layout overlapping */}
            <div style={{ position: 'relative', height: '450px' }} className="about-gallery">
              <img 
                src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=600" 
                alt="Living room design" 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '70%',
                  height: '75%',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border)'
                }}
              />
              <img 
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=400" 
                alt="Kitchen design" 
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '55%',
                  height: '60%',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  boxShadow: 'var(--shadow-lg)',
                  border: '3px solid var(--card-bg)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="section" style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="gold-accent-text">Bespoke Design Solutions</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Our Expert Services</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div className="grid-3">
            {/* Card 1: Residential */}
            <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ color: 'var(--secondary)' }}><Compass size={36} /></div>
              <h3 style={{ fontSize: '1.4rem' }}>Residential Interiors</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                {['Living Room Design', 'Bedroom Interiors', 'Dining Areas', 'Children Room Design', 'Luxury Home Interiors', 'Home Renovation'].map((s, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--secondary)' }} /> {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Kitchen & Modular */}
            <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ color: 'var(--secondary)' }}><Sparkles size={36} /></div>
              <h3 style={{ fontSize: '1.4rem' }}>Modular Kitchen & Storage</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                {['Custom Cabinet Layouts', 'Premium Acrylic Cabinets', 'Smart Corner Storage', 'Modern Quartz Countertops', 'Integrated Profile Lighting', 'Space Optimization'].map((s, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--secondary)' }} /> {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Commercial */}
            <div className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ color: 'var(--secondary)' }}><Layers size={36} /></div>
              <h3 style={{ fontSize: '1.4rem' }}>Commercial & Corporate</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
                {['Office Interiors', 'Corporate Workspaces', 'Reception Areas', 'Retail Showrooms', 'Restaurants & Cafes', 'False Ceilings & Lighting'].map((s, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--secondary)' }} /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS PORTFOLIO */}
      <section id="projects" className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4.5rem', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <span className="gold-accent-text">Finished Showcases</span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Featured Projects</h2>
            </div>
            
            {/* Filter buttons */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['All', 'Residential', 'Commercial', 'Modular Kitchen', 'Office', 'Architecture'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    background: activeCategory === cat ? 'var(--secondary)' : 'transparent',
                    color: activeCategory === cat ? '#0F172A' : 'var(--text)',
                    fontWeight: 600,
                    transition: 'all 0.3s'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project List / Cards */}
          <div className="grid-2" style={{ gap: '3rem' }}>
            {projects.map((proj) => (
              <div 
                key={proj.id} 
                className="glass-card" 
                style={{ 
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'var(--card-bg)'
                }}
              >
                {/* Render Before/After slider if images are available, else render main image */}
                {proj.beforeImage && proj.afterImage ? (
                  <BeforeAfterSlider beforeImage={proj.beforeImage} afterImage={proj.afterImage} />
                ) : (
                  <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
                    <img 
                      src={proj.images ? proj.images.split(',')[0] : 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'} 
                      alt={proj.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => {
                        setLightboxImage(proj.images ? proj.images.split(',')[0] : '');
                        setLightboxOpen(true);
                      }}
                    />
                    <button 
                      onClick={() => {
                        setLightboxImage(proj.images ? proj.images.split(',')[0] : '');
                        setLightboxOpen(true);
                      }}
                      style={{
                        position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(15,23,42,0.8)', color: '#fff', border: '1px solid var(--border)', padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px', cursor: 'pointer'
                      }}
                    >
                      Enlarge View
                    </button>
                  </div>
                )}

                {/* Details Body */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>{proj.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Timeline: {proj.timeline}</span>
                  </div>
                  
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text)' }}>{proj.title}</h3>
                  <p style={{ fontSize: '0.95rem' }}>{proj.description}</p>

                  <div 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      background: 'rgba(201,166,107,0.06)', 
                      padding: '0.8rem 1.2rem', 
                      borderRadius: '4px',
                      border: '1px solid var(--border)',
                      marginTop: '1rem'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Project Area</span>
                      <p style={{ fontWeight: 600, color: 'var(--text)' }}>{proj.area}</p>
                    </div>
                    
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Budget Value</span>
                      <p style={{ fontWeight: 600, color: 'var(--secondary)' }}>{proj.budgetRange}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR DESIGN PROCESS */}
      <section id="process" className="section" style={{ background: '#0F172A', color: '#FAFAFA', borderTop: '1px solid rgba(201,166,107,0.15)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="gold-accent-text">Step by Step Execution</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem', color: '#FAFAFA' }}>Our Design Process</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', alignItems: 'center' }} className="process-grid">
            {/* Left selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {processSteps.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveProcessStep(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.2rem 1.5rem',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-headings)',
                    fontSize: '1.1rem',
                    textAlign: 'left',
                    background: activeProcessStep === idx ? 'var(--secondary)' : 'rgba(255,255,255,0.03)',
                    color: activeProcessStep === idx ? '#0F172A' : '#FAFAFA',
                    transition: 'all 0.3s'
                  }}
                >
                  <span>{p.step}: {p.title}</span>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>

            {/* Right detail panel */}
            <div 
              className="glass-card" 
              style={{ 
                padding: '4rem 3rem', 
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(201, 166, 107, 0.15)',
                minHeight: '280px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                animation: 'fadeIn 0.5s ease'
              }}
            >
              <span className="gold-accent-text" style={{ fontSize: '1rem' }}>{processSteps[activeProcessStep].step}</span>
              <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-headings)', color: '#FAFAFA', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                {processSteps[activeProcessStep].title}
              </h3>
              <p style={{ fontSize: '1.1rem', color: '#94A3B8', lineHeight: '1.7' }}>
                {processSteps[activeProcessStep].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section id="why-us" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="gold-accent-text">Why Choose Ujjwal Interior</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Luxury Quality Guaranteed</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div className="grid-4">
            {[
              { icon: <Compass />, title: 'Customized Designs', desc: 'No cookie-cutter designs. We model layouts to reflect your daily life.' },
              { icon: <Award />, title: '12+ Years Experience', desc: 'A rich legacy of architectural execution inside Dhanbad and Jharkhand.' },
              { icon: <CheckCircle2 />, title: 'Premium Materials', desc: 'Verified top-tier branded acrylic counters, marine ply boards, soft-closers.' },
              { icon: <ShieldCheck />, title: 'Turnkey Execution', desc: 'We coordinate all labor: masons, carpenters, false ceiling experts, painters.' }
            ].map((reason, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '2.5rem 1.8rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--secondary)', display: 'inline-flex' }}>{reason.icon}</div>
                <h4 style={{ fontSize: '1.15rem' }}>{reason.title}</h4>
                <p style={{ fontSize: '0.85rem' }}>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE */}
      <section style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }} className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <span className="gold-accent-text">Sectors We Handle</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Spaces We Serve</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div className="grid-3">
            {[
              { title: 'Homes & Villas', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400', desc: 'Private luxury residential transformations.' },
              { title: 'Offices & Workspace', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400', desc: 'Acoustic layouts built to spark corporate output.' },
              { title: 'Cafes & Retail Shops', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400', desc: 'Eye-catching storefront spaces designed to draw customers.' }
            ].map((space, idx) => (
              <div key={idx} className="glass-card" style={{ overflow: 'hidden', background: 'var(--card-bg)' }}>
                <img src={space.img} alt={space.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1.8rem' }}>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{space.title}</h4>
                  <p style={{ fontSize: '0.9rem' }}>{space.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SLIDER & REVIEWS */}
      <section id="testimonials" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="gold-accent-text">Client Testimonials</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Review Stories</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div className="grid-3" style={{ gap: '2rem' }}>
            {testimonials.map((t) => (
              <div key={t.id} className="glass-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div>
                  <div style={{ color: 'var(--accent)', marginBottom: '1.2rem', fontSize: '1.2rem' }}>
                    {'★'.repeat(t.rating)}
                  </div>
                  <p style={{ fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: '1.6' }}>
                    "{t.review}"
                  </p>
                  
                  {t.beforeAfterStory && (
                    <div style={{ borderLeft: '2px solid var(--secondary)', paddingLeft: '0.75rem', marginBottom: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      <strong>Before/After:</strong> {t.beforeAfterStory}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border)', paddingTop: '1.2rem' }}>
                  {t.imageUrl ? (
                    <img src={t.imageUrl} alt={t.clientName} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(201,166,107,0.2)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                      {t.clientName[0]}
                    </div>
                  )}
                  <div>
                    <h5 style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>{t.clientName}</h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.companyName}</span>
                  </div>

                  {/* Play video testimonial if link exists */}
                  {t.videoUrl && (
                    <button
                      onClick={() => {
                        setActiveVideoUrl(t.videoUrl);
                        setVideoModalOpen(true);
                      }}
                      style={{
                        marginLeft: 'auto',
                        background: 'rgba(201,166,107,0.1)',
                        border: 'none',
                        color: 'var(--secondary)',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      title="Watch Video Review"
                    >
                      <Play size={14} fill="currentColor" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INTERIOR DESIGN CALCULATOR */}
      <section id="calculator" className="section" style={{ background: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="gold-accent-text">Calculate Cost</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Interior Design Calculator</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
            <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>
              Get a quick, personalized cost estimate for your home or modular kitchen design in Dhanbad. Select details below.
            </p>
          </div>

          <CostCalculator />
        </div>
      </section>

      {/* 11. FREE CONSULTATION CTA BANNER */}
      <section 
        style={{ 
          background: 'linear-gradient(135deg, #0F172A 0%, #080D16 100%)', 
          color: '#FAFAFA', 
          padding: '6rem 0',
          position: 'relative'
        }}
      >
        <div className="container cta-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <span className="gold-accent-text">Consult Our Experts</span>
            <h2 style={{ fontSize: '2.5rem', color: '#FAFAFA', marginTop: '0.5rem', marginBottom: '1rem', fontFamily: 'var(--font-headings)' }}>
              Ready to Transform Your Space?
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '2rem' }}>
              Schedule a free design discussion layout meeting. Speak with Ujjwal Kumar or Anoop Singh and outline your modular kitchen, living room, or elevation plan.
            </p>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone size={24} style={{ color: 'var(--secondary)' }} />
              <div>
                <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block', textTransform: 'uppercase' }}>Direct Call Office</span>
                <a href="tel:+919972815385" style={{ fontSize: '1.3rem', fontWeight: 600, color: '#FAFAFA' }}>099728 15385</a>
              </div>
            </div>
          </div>

          {/* Inline Lead request form */}
          <div className="glass-card" style={{ padding: '2.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,166,107,0.15)' }}>
            {formSuccess.consult ? (
              <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                <CheckCircle2 size={48} style={{ color: 'var(--secondary)', marginBottom: '1rem' }} />
                <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Consultation Booked!</h4>
                <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>We have sent a text alert and will call you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit}>
                <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1.5rem' }}>Secure Free Consultation</h4>
                <div className="form-group">
                  <input 
                    type="text" 
                    required 
                    className="form-control" 
                    style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} 
                    placeholder="Your Name *"
                    value={consultationName}
                    onChange={(e) => setConsultationName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="tel" 
                    required 
                    className="form-control" 
                    style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} 
                    placeholder="Your Phone Number *"
                    value={consultationPhone}
                    onChange={(e) => setConsultationPhone(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="text" 
                    className="form-control" 
                    style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} 
                    placeholder="Specific space details (e.g. 2BHK Kitchen)?"
                    value={consultationMsg}
                    onChange={(e) => setConsultationMsg(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: '1rem' }} disabled={formLoading.consult}>
                  {formLoading.consult ? 'Submitting request...' : 'Book Free Consultation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 12. CONTACT SECTION */}
      <section id="contact" className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span className="gold-accent-text">Contact Office</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Visit Our Design Studio</h2>
            <div className="gold-accent-line" style={{ margin: '1.5rem auto' }}></div>
          </div>

          <div className="grid-2" style={{ gap: '4rem', alignItems: 'flex-start' }}>
            {/* Column 1: Info and Map */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <h4 style={{ fontSize: '1.2rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <MapPin style={{ color: 'var(--secondary)' }} /> Head Office Address
                </h4>
                <p style={{ lineHeight: '1.5', fontSize: '0.95rem' }}>
                  Shop No. 301, Equinox Plaza,<br />
                  Opposite Royal Enfield Showroom, Govindpur Road,<br />
                  Saraidhela, Dhanbad, Jharkhand – 828127
                </p>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '1rem', fontSize: '0.85rem' }}>
                  <div>
                    <strong>Working Hours:</strong>
                    <p>9:00 AM – 9:00 PM</p>
                  </div>
                  <div>
                    <strong>Design Desk:</strong>
                    <p>Available on Sunday</p>
                  </div>
                </div>
              </div>

              {/* Styled WhatsApp Chat link and call */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a 
                  href="tel:+919972815385" 
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '0.8rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Phone size={16} /> Click to Call
                </a>
                
                <a 
                  href="https://wa.me/919972815385?text=Hello%20Ujjwal%20Interior,%20I%20am%20interested%20in%20modular%20kitchen%20design/duplex%20solutions."
                  target="_blank" 
                  rel="noreferrer"
                  className="btn btn-gold" 
                  style={{ flex: 1, padding: '0.8rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', background: '#25D366', borderColor: '#25D366', color: '#fff' }}
                >
                  <MessageCircle size={16} /> WhatsApp Chat
                </a>
              </div>

              {/* Styled maps frame mock */}
              <div 
                style={{ 
                  borderRadius: '8px', 
                  overflow: 'hidden', 
                  border: '1px solid var(--border)', 
                  height: '240px',
                  position: 'relative'
                }}
              >
                {/* Embed standard Dhanbad area map */}
                <iframe 
                  title="Ujjwal Office location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.012354854932!2d86.4468!3d23.8127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6bc!2sSaraidhela%2C%20Dhanbad!5e0!3m2!1sen!2sin!4v16000000000" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 2: Email form */}
            <div className="glass-card" style={{ padding: '3rem' }}>
              {formSuccess.contact ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <CheckCircle2 size={52} style={{ color: 'var(--secondary)', marginBottom: '1.2rem' }} />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Message Dispatched!</h3>
                  <p style={{ color: 'var(--text-muted)' }}>Thank you for writing. Our Dhanbad customer desk will revert shortly.</p>
                  <button className="btn btn-gold" style={{ marginTop: '2rem' }} onClick={() => setFormSuccess({ ...formSuccess, contact: false })}>Write Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <h4 style={{ fontSize: '1.3rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Send Message</h4>
                  
                  <div className="form-group">
                    <label className="form-label">Client Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-control" 
                      placeholder="Your Full Name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      className="form-control" 
                      placeholder="name@email.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Contact Number (Optional)</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      placeholder="e.g. +91 99..."
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: '2rem' }}>
                    <label className="form-label">Project Details / Message *</label>
                    <textarea 
                      required 
                      className="form-control" 
                      placeholder="Tell us about your space. E.g. modular kitchen installation or villa structural analysis..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-gold" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem', alignItems: 'center' }} disabled={formLoading.contact}>
                    {formLoading.contact ? 'Sending...' : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonial Modal Dialog */}
      <Modal isOpen={videoModalOpen} onClose={() => { setVideoModalOpen(false); setActiveVideoUrl(''); }} title="Client Video Testimony">
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '4px', border: '1px solid var(--border)' }}>
          <iframe
            src={activeVideoUrl}
            title="Video testimonial player"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Modal>

      {/* Image Lightbox Dialog */}
      <Modal isOpen={lightboxOpen} onClose={() => { setLightboxOpen(false); setLightboxImage(''); }} title="Bespoke Showcase Gallery">
        <img 
          src={lightboxImage} 
          alt="Enlarged Project Design" 
          style={{ width: '100%', height: 'auto', objectFit: 'contain', border: '1px solid var(--border)', borderRadius: '4px' }} 
        />
      </Modal>

      {/* Media query selectors injected via CSS styles tag for desktop-only / mobile visibility */}
      <style>{`
        @media (max-width: 768px) {
          .cta-grid, .process-grid, .about-gallery {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .hero-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};
export default Home;
