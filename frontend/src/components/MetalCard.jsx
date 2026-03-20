import { useNavigate } from 'react-router-dom';
import './MetalCard.css';

export default function MetalCard({ metal, loading, error }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!loading && !error && metal) {
      navigate(`/details/${metal.id}`, { state: { metal } });
    }
  };

  return (
    <div
      className={`metal-card ${loading ? 'loading' : ''} ${error ? 'error' : ''}`}
      onClick={handleClick}
      style={{ cursor: loading || error ? 'not-allowed' : 'pointer' }}
    >
      {loading ? (
        <div className="card-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading...</p>
        </div>
      ) : error ? (
        <div className="card-content error-content">
          <p className="error-text">⚠️ {error}</p>
          <p className="error-subtext">Please try again</p>
        </div>
      ) : metal ? (
        <div className="card-content">
          <h3 className="metal-name">{metal.name}</h3>
          <div className="price-section">
            <p className="price-label">Current Price</p>
            <p className="price-value">₹{metal.currentPrice.toLocaleString()}</p>
            <p className="unit">{metal.unit}</p>
          </div>
          <div className="timestamp">
            <p>Last Updated: {metal.lastUpdated}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
