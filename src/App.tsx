import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import './App.css';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const DistrictsPage = lazy(() => import('./pages/DistrictsPage').then((m) => ({ default: m.DistrictsPage })));
const DistrictDetailPage = lazy(() =>
  import('./pages/DistrictDetailPage').then((m) => ({ default: m.DistrictDetailPage }))
);
const MapPage = lazy(() => import('./pages/MapPage').then((m) => ({ default: m.MapPage })));
const DataMethodsPage = lazy(() =>
  import('./pages/DataMethodsPage').then((m) => ({ default: m.DataMethodsPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="site-wrapper">
          <Navbar />
          <main id="main-content" className="site-main">
            <Suspense fallback={<div className="container loading-state">Loading page...</div>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/districts" element={<DistrictsPage />} />
                <Route path="/districts/:slug" element={<DistrictDetailPage />} />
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
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
