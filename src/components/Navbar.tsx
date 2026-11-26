import { Link, NavLink } from 'react-router-dom';
import { Droplet, BarChart3, MapPin, BookOpen, Info, ListTree } from 'lucide-react';

export function Navbar() {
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
      <div className="container header-container">
        <Link to="/" className="brand-logo" aria-label="Groundwater Trend Dashboard Home">
          <span className="brand-icon">
            <Droplet className="icon-droplet" aria-hidden="true" />
          </span>
          <span className="brand-text">Groundwater Trend Dashboard</span>
        </Link>
        <nav className="site-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.path} className="nav-item">
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      isActive ? 'nav-link active' : 'nav-link'
                    }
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
