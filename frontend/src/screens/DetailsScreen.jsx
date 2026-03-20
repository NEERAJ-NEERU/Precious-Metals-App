import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchMetalDetails } from '../services/metalPricesService';
import './DetailsScreen.css';

export default function DetailsScreen() {
  const { metalId } = useParams();
  const navigate = useNavigate();
  const [metal, setMetal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    fetchMetalDetails(metalId)
      .then(data => {
        setMetal(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Failed to fetch metal details');
        setLoading(false);
      });
  }, [metalId]);

  return (
    <div className="details-screen">
      <div className="details-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
        <h1>Metal Details</h1>
      </div>

      <div className="details-container">
        {loading ? (
          <div className="loading-state">
            <div className="spinner large"></div>
            <p>Loading metal details...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p className="error-icon">⚠️</p>
            <p className="error-message">{error}</p>
            <button className="retry-button" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        ) : metal ? (
          <div className="details-card">
            <div className="metal-header">
              <h2>{metal.name}</h2>
              <p className="symbol">{metal.symbol}</p>
            </div>

            <div className="details-content">
              <div className="detail-row">
                <span className="label">Current Price:</span>
                <span className="value price">₹{metal.currentPrice.toLocaleString()}</span>
                <span className="unit">{metal.unit}</span>
              </div>

              <div className="detail-row">
                <span className="label">Previous Open:</span>
                <span className="value">₹{metal.previousOpen.toLocaleString()}</span>
              </div>

              <div className="detail-row">
                <span className="label">Previous Close:</span>
                <span className="value">₹{metal.previousClose.toLocaleString()}</span>
              </div>

              <div className="divider"></div>

              <div className="detail-row">
                <span className="label">Current Date:</span>
                <span className="value">{metal.currentDate}</span>
              </div>

              <div className="detail-row">
                <span className="label">Current Time:</span>
                <span className="value">{metal.currentTime}</span>
              </div>

              <div className="detail-row">
                <span className="label">Last Updated:</span>
                <span className="value">{metal.lastUpdated}</span>
              </div>
            </div>

            <div className="details-footer">
              <button className="back-button" onClick={() => navigate('/')}>
                ← Back to Home
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
