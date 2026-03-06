import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { NavItem } from '../../types';
import './Navigation.css';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState('home');
  
  const navItems = useMemo(() => [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'reviews', label: 'Reviews', href: '/reviews' },
  ], []);

  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = navItems.find(item => item.href === currentPath);
    if (activeItem) {
      setActiveLink(activeItem.id);
    }
  }, [location.pathname, navItems]);

  const handleLogoClick = () => {
    setActiveLink('home');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-branding">
          <Link to="/" className="logo-link" onClick={handleLogoClick}>
            <img 
              src="./images/UNACH_sin_fondo.png" 
              alt="Logo UNACH" 
              className="nav-logo"
            />
            <span className="brand-text">Escuela de Tecnologías Digitales Aplicadas</span>
          </Link>
        </div>
        
        <div className="nav-menu">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              className={`nav-link ${activeLink === item.id ? 'active' : ''}`}
              onClick={() => setActiveLink(item.id)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-social">
          <button 
            className="social-icon" 
            aria-label="Facebook"
            onClick={() => window.open('https://facebook.com', '_blank')}
          >
            <i className="fab fa-facebook-f"></i>
          </button>
          <button 
            className="social-icon" 
            aria-label="Twitter"
            onClick={() => window.open('https://twitter.com', '_blank')}
          >
            <i className="fab fa-twitter"></i>
          </button>
          <button 
            className="social-icon" 
            aria-label="Instagram"
            onClick={() => window.open('https://instagram.com', '_blank')}
          >
            <i className="fab fa-instagram"></i>
          </button>
          <button 
            className="social-icon" 
            aria-label="LinkedIn"
            onClick={() => window.open('https://linkedin.com', '_blank')}
          >
            <i className="fab fa-linkedin-in"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
