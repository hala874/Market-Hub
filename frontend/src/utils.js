export const getError = (error) => {
  return error.response && error.response.data.message
    ? error.response.data.message
    : error.message;
};

// Calculate shipping price based on country and order value
export const calculateShippingPrice = (itemsPrice, country) => {
  const round2 = (num) => Math.round(num * 100 + Number.EPSILON) / 100;
  
  // Free shipping threshold
  const freeShippingThreshold = 100;
  
  // Country-specific shipping rates
  const shippingRates = {
    'Ethiopia': {
      base: 15,      // Base shipping cost for Ethiopia
      free: 150,     // Free shipping threshold for Ethiopia
    },
    'USA': {
      base: 10,
      free: 100,
    },
    'Canada': {
      base: 12,
      free: 120,
    },
    'UK': {
      base: 8,
      free: 80,
    },
    'Germany': {
      base: 9,
      free: 90,
    },
    'France': {
      base: 9,
      free: 90,
    },
    'Italy': {
      base: 10,
      free: 100,
    },
    'Spain': {
      base: 10,
      free: 100,
    },
    'Australia': {
      base: 20,
      free: 200,
    },
    'Japan': {
      base: 18,
      free: 180,
    },
    'China': {
      base: 16,
      free: 160,
    },
    'India': {
      base: 14,
      free: 140,
    },
    'Brazil': {
      base: 22,
      free: 220,
    },
    'Mexico': {
      base: 13,
      free: 130,
    },
    'South Africa': {
      base: 17,
      free: 170,
    },
    'Nigeria': {
      base: 16,
      free: 160,
    },
    'Kenya': {
      base: 15,
      free: 150,
    },
    'Egypt': {
      base: 14,
      free: 140,
    },
  };
  
  // Get shipping rate for the country, default to USA rates if country not found
  const rate = shippingRates[country] || shippingRates['USA'];
  
  // Return free shipping if order value exceeds threshold, otherwise return base rate
  return itemsPrice >= rate.free ? round2(0) : round2(rate.base);
};

// Validate postal code based on country
export const validatePostalCode = (postalCode, country) => {
  const postalCodePatterns = {
    'Ethiopia': /^[0-9]{4,5}$/,
    'USA': /^[0-9]{5}(-[0-9]{4})?$/,
    'Canada': /^[A-Za-z][0-9][A-Za-z] [0-9][A-Za-z][0-9]$/,
    'UK': /^[A-Z]{1,2}[0-9][A-Z0-9]? [0-9][A-Z]{2}$/i,
    'Germany': /^[0-9]{5}$/,
    'France': /^[0-9]{5}$/,
    'Italy': /^[0-9]{5}$/,
    'Spain': /^[0-9]{5}$/,
    'Australia': /^[0-9]{4}$/,
    'Japan': /^[0-9]{3}-[0-9]{4}$/,
    'China': /^[0-9]{6}$/,
    'India': /^[0-9]{6}$/,
    'Brazil': /^[0-9]{5}-[0-9]{3}$/,
    'Mexico': /^[0-9]{5}$/,
    'South Africa': /^[0-9]{4}$/,
    'Nigeria': /^[0-9]{6}$/,
    'Kenya': /^[0-9]{5}$/,
    'Egypt': /^[0-9]{5}$/,
  };
  
  const pattern = postalCodePatterns[country];
  return pattern ? pattern.test(postalCode) : /^[0-9A-Za-z\s-]{3,10}$/.test(postalCode);
};
