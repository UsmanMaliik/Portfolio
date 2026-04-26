import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 'terrastream',
      name: 'TerraStream Dashboard',
      tagline: 'Real-time Environmental Monitoring',
      description: 'A cloud-based SaaS platform that aggregates satellite imagery and sensor data to monitor land use changes in real-time.',
      longDescription: 'TerraStream Dashboard is an enterprise-grade platform designed for organizations that need continuous oversight of large land areas. By fusing multi-spectral satellite imagery with ground-level IoT sensors, it provides a live, continuously updating digital twin of your environment. Whether you are tracking deforestation, urban sprawl, or agricultural health, TerraStream delivers pixel-perfect insights.',
      features: ['Automated alerts', '3D terrain visualization', 'Historical change-detection'],
      extendedFeatures: [
        { title: 'Automated Alerts', description: 'Set custom geographical thresholds and receive instant SMS/Email notifications when changes occur.' },
        { title: '3D Terrain Visualization', description: 'Interact with your data in a fully 3D environment powered by WebGL and Mapbox GL JS.' },
        { title: 'Historical Change-Detection', description: 'Travel back in time with access to 5+ years of historical satellite imagery to run comparative analyses.' },
        { title: 'API Integration', description: 'Seamlessly connect TerraStream data into your existing enterprise software via our secure REST APIs.' }
      ],
      useCases: [
        'Forestry & Conservation',
        'Urban Planning',
        'Agricultural Yield Prediction'
      ],
      color: '#38bdf8' 
    },
    {
      id: 'routeoptima',
      name: 'RouteOptima API',
      tagline: 'Advanced Logistics Routing',
      description: 'A high-precision routing engine designed for fleet management that accounts for live traffic and carbon emission tracking.',
      longDescription: 'RouteOptima API goes beyond standard A-to-B navigation. Built for complex fleet logistics, it calculates the most efficient paths across thousands of waypoints simultaneously. Our proprietary algorithm factors in real-time traffic, vehicle weight restrictions, road closures, and even estimates carbon emissions for sustainability reporting.',
      features: ['Multi-stop optimization', 'Geofencing', 'RESTful API integration'],
      extendedFeatures: [
        { title: 'Multi-stop Optimization', description: 'Solve the traveling salesperson problem in milliseconds for up to 5,000 stops.' },
        { title: 'Dynamic Geofencing', description: 'Create complex polygonal geofences and trigger events when vehicles enter or exit zones.' },
        { title: 'Carbon Emission Tracking', description: 'Automatically calculate projected CO2 emissions for routes to help meet sustainability goals.' },
        { title: 'Live Traffic Integration', description: 'Reroute vehicles dynamically based on live, minute-by-minute traffic and weather conditions.' }
      ],
      useCases: [
        'Last-Mile Delivery',
        'Waste Management Collection',
        'Emergency Response Routing'
      ],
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