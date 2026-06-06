// components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { Sun, Moon, ShieldAlert, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  isAdminPage?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isAdminPage = false }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Initial theme setup
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      document.body.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.body.classList.remove('dark');
      setIsDarkMode(false);
    }

    // Check login state
    setIsLoggedIn(!!localStorage.getItem('ujjwal_admin_token'));

    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    if (isAdminPage) {
      window.location.href = `/${id}`;
      return;
    }
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '0.8rem 0' : '1.5rem 0',
        background: isScrolled 
          ? 'var(--glass-bg)' 
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all var(--transition-normal)',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Brand Logo */}
        <a 
          href="/" 
          style={{ 
            display: 'flex', 
            flexDirection: 'column',
            lineHeight: 1
          }}
        >
          <span 
            style={{ 
              fontFamily: 'var(--font-headings)', 
              fontWeight: 700, 
              fontSize: '1.4rem', 
              letterSpacing: '0.12em',
              color: 'var(--text)'
            }}
          >
            UJJWAL
          </span>
          <span 
            style={{ 
              fontSize: '0.65rem', 
              letterSpacing: '0.45em', 
              color: 'var(--secondary)',
              fontWeight: 600,
              marginTop: '2px'
            }}
          >
            INTERIOR
          </span>
        </a>

        {/* Desktop Navigation */}
        {!isAdminPage && (
          <div 
            style={{ 
              display: 'flex', 
              gap: '2rem', 
              alignItems: 'center' 
            }}
            className="desktop-only"
          >
            {['services', 'projects', 'process', 'calculator', 'testimonials', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text)',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  padding: '0.25rem 0',
                  position: 'relative',
                  fontFamily: 'var(--font-body)'
                }}
                className="nav-link"
              >
                {item === 'testimonials' ? 'Reviews' : item}
              </button>
            ))}
          </div>
        )}

        {/* Buttons & Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            title="Toggle Theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Admin Dashboard lock icon */}
          <a
            href={isLoggedIn ? '/admin' : '/login'}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isLoggedIn ? 'var(--secondary)' : 'var(--text)',
              transition: 'all var(--transition-fast)'
            }}
            title={isLoggedIn ? 'Go to CRM Dashboard' : 'Admin Login'}
            className="admin-link-btn"
          >
            <ShieldAlert size={18} />
          </a>

          {/* Call to Action (Desktop) */}
          {!isAdminPage && (
            <button 
              className="btn btn-gold desktop-only"
              onClick={() => handleNavClick('calculator')}
              style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}
            >
              Get Free Quote <ArrowRight size={14} />
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              cursor: 'pointer',
              display: 'none'
            }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && !isAdminPage && (
        <div
          style={{
            position: 'fixed',
            top: '70px',
            left: 0,
            right: 0,
            background: 'var(--card-bg)',
            borderBottom: '1px solid var(--border)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            boxShadow: 'var(--shadow-lg)',
            animation: 'slideUp 0.3s ease forwards',
            zIndex: 999
          }}
        >
          {['services', 'projects', 'process', 'calculator', 'testimonials', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text)',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '0.5rem 0',
                borderBottom: '1px solid rgba(201,166,107,0.05)'
              }}
            >
              {item === 'testimonials' ? 'Reviews' : item}
            </button>
          ))}
          <button 
            className="btn btn-gold"
            onClick={() => handleNavClick('calculator')}
            style={{ width: '100%', marginTop: '1rem' }}
          >
            Get Free Quote <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Media query selectors injected via CSS styles tag for desktop-only / mobile visibility */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: var(--secondary);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .admin-link-btn:hover {
          border-color: var(--secondary);
          background-color: rgba(201, 166, 107, 0.05);
        }
      `}</style>
    </nav>
  );
};
export default Navbar;
