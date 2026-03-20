import { useState, useEffect } from 'react';
import MetalCard from '../components/MetalCard';
import { fetchMetalPrice } from '../services/metalPricesService';
import './HomeScreen.css';

export default function HomeScreen() {
  // Individual loading, error, and data states for each metal
  const metalIds = ['gold', 'silver', 'platinum', 'palladium'];
  
  const [metals, setMetals] = useState({
    gold: { data: null, loading: true, error: null },
    silver: { data: null, loading: true, error: null },
    platinum: { data: null, loading: true, error: null },
    palladium: { data: null, loading: true, error: null }
  });

  useEffect(() => {
    // Fetch each metal independently
    metalIds.forEach(metalId => {
      fetchMetalPrice(metalId)
        .then(data => {
          setMetals(prev => ({
            ...prev,
            [metalId]: { data, loading: false, error: null }
          }));
        })
        .catch(err => {
          setMetals(prev => ({
            ...prev,
            [metalId]: { 
              data: null, 
              loading: false, 
              error: err.message || 'Failed to fetch data'
            }
          }));
        });
    });
  }, []);

  return (
    <div className="home-screen">
      <div className="header">
        <h1>💎 Precious Metals Prices</h1>
        <p className="subtitle">Real-time price tracking</p>
      </div>

      <div className="metals-grid">
        {metalIds.map(metalId => (
          <MetalCard
            key={metalId}
            metal={metals[metalId].data}
            loading={metals[metalId].loading}
            error={metals[metalId].error}
          />
        ))}
      </div>
    </div>
  );
}
