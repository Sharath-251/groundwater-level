import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { HelpCircle, BarChart3, MapPin, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="page not-found-page">
      <Seo
        title="Page Not Found | Groundwater Trend Dashboard"
        description="The requested page could not be found on Groundwater Trend Dashboard. Return to the dashboard or view the observation well and recharge structure map."
        path="/404"
        noIndex={true}
      />

      <div className="container not-found-container">
        <div className="not-found-card">
          <div className="not-found-icon">
            <HelpCircle size={48} />
          </div>
          <span className="error-code">HTTP 404</span>
          <h1 className="page-heading">404: Page Not Found</h1>
          <p className="not-found-message">
            The page you are looking for does not exist or may have been relocated.
            Please use the navigation links below to return to the monitoring tools.
          </p>

          <div className="not-found-actions">
            <Link to="/dashboard" className="btn btn-primary">
              <BarChart3 size={18} />
              <span>Go to Dashboard</span>
            </Link>
            <Link to="/districts" className="btn btn-secondary">
              <MapPin size={18} />
              <span>Browse Districts</span>
            </Link>
            <Link to="/" className="btn btn-outline">
              <ArrowLeft size={16} />
              <span>Back to Overview</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
