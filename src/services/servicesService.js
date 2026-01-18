// import api from './api';

const MOCK_SERVICES = [
  {
    id: '01',
    title: 'Post-Possession Finishing',
    shortDesc: "Complete finishing for new flats.",
    description: 'Got the keys? We handle the rest. Complete interior solutions for newly constructed flats: from flooring and paint to woodwork and electrical. Your empty shell to a finished home.',
    features: ['Flooring & Tiling', 'False Ceiling & Paint', 'Electrical & Plumbing', 'Woodwork & Joinery'],
    image: 'https://images.unsplash.com/photo-1581094794329-cd28b6d72838?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '02',
    title: 'Custom Furniture',
    shortDesc: "Statement pieces tailored to your exact style.",
    description: 'Bespoke masterpieces crafted to define your space. We blend ergonomics with artistic expression to create furniture that is exclusively yours.',
    features: ['Hand-picked Timber', 'Artisanal Joinery', 'Ergonomic Design', 'Lifetime Warranty'],
    image: 'https://images.unsplash.com/photo-1538688535198-9b88f6d53126?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '03',
    title: 'Interior Design',
    shortDesc: "Inspiring environments for home and office.",
    description: 'Holistic spatial planning that harmonizes structure and style. We reimagine residential and commercial environments.',
    features: ['Spatial Analysis', '3D Visualization', 'Material Curation', 'Project Management'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: '04',
    title: 'Luxury Renovation',
    shortDesc: "Reimagining spaces with modern finishes.",
    description: 'Breathe new life into legacy spaces. Including modern false ceilings, wall treatments, and smart lighting solutions.',
    features: ['False Ceilings', 'Smart Automation', 'Textured Walls', 'Acoustic Solutions'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000'
  }
];

export const servicesService = {
  getAll: async () => {
    // return api.get('/services');
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_SERVICES), 800);
    });
  }
};
