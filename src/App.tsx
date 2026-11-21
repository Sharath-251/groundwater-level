import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { MapPage } from './pages/MapPage';
import { DataMethodsPage } from './pages/DataMethodsPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="site-wrapper">
          <Navbar />
          <main id="main-content" className="site-main">
            <Routes>
              {/* Primary Canonical Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/data-and-methods" element={<DataMethodsPage />} />
              <Route path="/about" element={<AboutPage />} />

              {/* Redirects from legacy/alternative slugs */}
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/trends" element={<Navigate to="/dashboard" replace />} />
              <Route path="/wells" element={<Navigate to="/map" replace />} />
              <Route path="/wells-map" element={<Navigate to="/map" replace />} />
              <Route path="/data" element={<Navigate to="/data-and-methods" replace />} />
              <Route path="/methods" element={<Navigate to="/data-and-methods" replace />} />

              {/* Dedicated 404 Route and Catch-All */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
