import map from '../assets/map.jpg';
import world from '../assets/world.jpg';

export const CASE_STUDIES = [
  {
    id: 'smart-city-infrastructure',
    title: 'Smart City Infrastructure',
    client: 'Metropolis X',
    industry: 'Urban Planning & Utilities',
    challenge: 'The city was struggling with a decentralized water utility network. Without a unified view, tracking underground leaks was inefficient, leading to massive water waste and delayed repair times.',
    solution: 'We deployed a custom implementation of the TerraStream Dashboard, integrating real-time IoT sensor data with their existing GIS infrastructure. This created a live digital twin of the city\'s water network, complete with predictive leak detection algorithms.',
    result: 'Achieved a 22% reduction in water waste and decreased average leak response time from 48 hours to just 4 hours.',
    metric: '22% reduction in water waste',
    image: map,
    date: '2025-11-15'
  },
  {
    id: 'coastal-erosion-study',
    title: 'Coastal Erosion Study',
    client: 'GreenShore NGO',
    industry: 'Environmental Conservation',
    challenge: 'GreenShore needed to analyze 10 years of coastline loss to allocate funding for coastal defense. However, their historical data was fragmented, coming from different satellite providers with varying resolutions and projection systems.',
    solution: 'Our Spatial Data Science team harmonized the multi-temporal satellite imagery and developed a machine learning model to track pixel-level changes over the decade. We delivered an interactive web map highlighting vulnerable regions.',
    result: 'Successfully identified 15 high-risk zones, allowing the NGO to secure $2.5M in targeted conservation funding.',
    metric: 'Identified 15 high-risk zones',
    image: world,
    date: '2026-01-20'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: "Location Technologies transformed how we view our supply chain. Their routing algorithms are incredibly precise and saved us thousands in fuel costs within the first quarter.",
    name: "Sarah Jenkins",
    role: "VP of Logistics",
    company: "GlobalFreight Systems"
  },
  {
    id: 2,
    quote: "The ability to visualize our real estate portfolio in 3D alongside live demographic data was a game changer for our investment strategy. Highly recommend their custom GIS services.",
    name: "Marcus Chen",
    role: "Director of Acquisitions",
    company: "Pinnacle Holdings"
  },
  {
    id: 3,
    quote: "Their team's expertise in spatial data science is unmatched. They took our messy, unstructured geospatial data and turned it into actionable, crystal-clear insights.",
    name: "Elena Rodriguez",
    role: "Chief Data Officer",
    company: "AgriTech Solutions"
  }
];

export const TEAM_MEMBERS = [
  {
    id: 'dr-alex-mercer',
    name: 'Dr. Alex Mercer',
    role: 'Chief Executive Officer',
    bio: 'Former lead researcher at the National Geospatial Agency with over 15 years of experience in satellite image analysis and GIS software architecture.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256&h=256',
    linkedin: '#'
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Head of Spatial Data Science',
    bio: 'An expert in machine learning applied to remote sensing. Priya leads the development of our predictive models and data pipelines.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256',
    linkedin: '#'
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Lead GIS Developer',
    bio: 'Full-stack developer specializing in WebGL, Mapbox, and high-performance geospatial visualizations for enterprise clients.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256',
    linkedin: '#'
  }
];
