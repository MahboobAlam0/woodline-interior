// import api from './api';

const MOCK_PORTFOLIO = [
    {
      id: 1,
      title: 'The Obsidian Penthouse',
      description: 'A study in darkness and light. Creating a sanctuary high above the city.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      category: 'Residential',
      size: 'large',
      featured: true
    },
    {
      id: 2,
      title: 'Azure Coast Villa',
      description: 'Bringing the ocean indoors with a seamless indoor-outdoor flow.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      category: 'Renovation',
      size: 'medium',
      featured: false
    },
    {
      id: 3,
      title: 'Minimalist Sanctuary',
      description: 'Stripping away the non-essential to reveal pure form.',
      image: 'https://images.unsplash.com/photo-1616594039964-40891a90c30f?auto=format&fit=crop&w=800&q=80',
      category: 'Bedroom',
      size: 'small',
      featured: false
    },
    {
      id: 4,
      title: 'Urban Loft Renewal',
      description: 'Industrial textures meet soft, organic fabrics.',
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
      category: 'Apartment',
      size: 'tall',
      featured: true
    },
    {
      id: 5,
      title: 'Mid-Century Modern',
      description: 'A respectful nod to the past with contemporary comforts.',
      image: 'https://images.unsplash.com/photo-1556912173-3db996ea0622?auto=format&fit=crop&w=800&q=80',
      category: 'Kitchen',
      size: 'medium',
      featured: false
    },
    {
        id: 6,
        title: 'Zen Office Space',
        description: 'Productivity through tranquility.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        category: 'Commercial',
        size: 'wide',
        featured: false
      }
];

export const portfolioService = {
  getAll: async () => {
    // return api.get('/portfolio'); // Future real API call
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_PORTFOLIO), 800);
    });
  },
  
  getFeatured: async () => {
      // return api.get('/portfolio/featured');
      return new Promise((resolve) => {
          setTimeout(() => resolve(MOCK_PORTFOLIO.filter(item => item.featured)), 800);
      });
  },

  getById: async (id) => {
    return new Promise((resolve) => {
        const item = MOCK_PORTFOLIO.find(p => p.id === parseInt(id));
        setTimeout(() => resolve(item), 500);
    });
  },

  deleteItem: async (id) => {
      return new Promise((resolve) => {
          setTimeout(() => {
              console.log(`Deleted item ${id}`);
              resolve({ success: true });
          }, 800);
      });
  }
};
