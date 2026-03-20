// Mock data for precious metals
const metalPrices = {
  gold: {
    id: 'gold',
    name: 'Gold',
    currentPrice: 6500,
    previousOpen: 6400,
    previousClose: 6480,
    symbol: 'AU',
    unit: '₹ per gram'
  },
  silver: {
    id: 'silver',
    name: 'Silver',
    currentPrice: 85,
    previousOpen: 82,
    previousClose: 84,
    symbol: 'AG',
    unit: '₹ per gram'
  },
  platinum: {
    id: 'platinum',
    name: 'Platinum',
    currentPrice: 2800,
    previousOpen: 2750,
    previousClose: 2780,
    symbol: 'PT',
    unit: '₹ per gram'
  },
  palladium: {
    id: 'palladium',
    name: 'Palladium',
    currentPrice: 3200,
    previousOpen: 3100,
    previousClose: 3150,
    symbol: 'PD',
    unit: '₹ per gram'
  }
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Get all metal prices
export const fetchAllMetals = async () => {
  await delay(800);
  return Object.values(metalPrices);
};

// Get individual metal price (simulates independent loading)
export const fetchMetalPrice = async (metalId) => {
  await delay(Math.random() * 1000 + 500); // Random delay between 500-1500ms
  
  const metal = metalPrices[metalId.toLowerCase()];
  if (!metal) {
    throw new Error(`Metal with id "${metalId}" not found`);
  }
  
  return {
    ...metal,
    lastUpdated: new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  };
};

// Get details for a specific metal
export const fetchMetalDetails = async (metalId) => {
  await delay(800);
  
  const metal = metalPrices[metalId.toLowerCase()];
  if (!metal) {
    throw new Error(`Metal with id "${metalId}" not found`);
  }
  
  const now = new Date();
  
  return {
    ...metal,
    currentDate: now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    currentTime: now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    lastUpdated: now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  };
};
