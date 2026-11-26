import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Droplet, BarChart3, MapPin, BookOpen, Info, ListTree, Menu, X } from 'lucide-react';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Overview', path: '/', icon: Droplet },
    { name: 'Districts', path: '/districts', icon: ListTree },
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'Map', path: '/map', icon: MapPin },
    { name: 'Data & Methods', path: '/data-and-methods', icon: BookOpen },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container header-container">
        <Link
          to="/"
          className="brand-logo"
          aria-label="Groundwater Trend Dashboard Home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">
            <Droplet className="icon-droplet" aria-hidden="true" />
          </span>
          <span className="brand-text">Groundwater Trend Dashboard</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav id="primary-navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.path} className="nav-item">
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    onClick={() => setMenuOpen(false)}
                  >
                    <IconComponent className="nav-icon" size={16} aria-hidden="true" />
                    <span>{item.name}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
