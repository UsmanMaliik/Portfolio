import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 'terrastream',
      name: 'TerraStream Dashboard',
      tagline: 'Real-time Environmental Monitoring',
      description: 'A cloud-based SaaS platform that aggregates satellite imagery and sensor data to monitor land use changes in real-time.',
      features: ['Automated alerts', '3D terrain visualization', 'Historical change-detection'],
      color: '#38bdf8' 
    },
    {
      id: 'routeoptima',
      name: 'RouteOptima API',
      tagline: 'Advanced Logistics Routing',
      description: 'A high-precision routing engine designed for fleet management that accounts for live traffic and carbon emission tracking.',
      features: ['Multi-stop optimization', 'Geofencing', 'RESTful API integration'],
      color: '#818cf8'
    }
  ]
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export default productsSlice.reducer;