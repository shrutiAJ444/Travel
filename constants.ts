
import { CMSState } from './types';

export const INITIAL_CMS_STATE: CMSState = {
  settings: {
    siteName: 'WorldClass',
    primaryColor: '#0f172a',
    secondaryColor: '#3b82f6',
    contactEmail: 'hello@worldclass.travel',
    contactPhone: '+1 (555) 123-4567',
    address: '123 Explorer Way, Wanderlust Plaza, New York, NY 10001',
    logoText: 'WorldClass',
    socials: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com'
    }
  },
  destinations: [
    {
      id: '1',
      name: 'Santorini',
      country: 'Greece',
      continent: 'Europe',
      description: 'The gem of the Aegean Sea with blue-domed churches and breathtaking sunsets.',
      longDescription: 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera (crater).',
      imageUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
      price: 1299,
      featured: true,
      category: 'luxury'
    },
    {
      id: '2',
      name: 'Kyoto',
      country: 'Japan',
      continent: 'Asia',
      description: 'Explore ancient temples, traditional tea houses, and beautiful zen gardens.',
      longDescription: 'Kyoto, once the capital of Japan, is a city on the island of Honshu. It\'s famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses.',
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
      price: 1850,
      featured: true,
      category: 'cultural'
    },
    {
      id: '3',
      name: 'Bora Bora',
      country: 'French Polynesia',
      continent: 'Oceania',
      description: 'Overwater bungalows and turquoise lagoons in the heart of the Pacific.',
      longDescription: 'Bora Bora is a small South Pacific island northwest of Tahiti in French Polynesia. Surrounded by sand-fringed motus (islets) and a turquoise lagoon protected by a coral reef, it’s known for its scuba diving.',
      imageUrl: 'https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&q=80&w=800',
      price: 2400,
      featured: false,
      category: 'relaxation'
    },
    {
      id: '4',
      name: 'Machu Picchu',
      country: 'Peru',
      continent: 'South America',
      description: 'Discover the lost city of the Incas high in the Andes Mountains.',
      longDescription: 'Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley. Built in the 15th century and later abandoned, it’s renowned for its sophisticated dry-stone walls that fuse huge blocks without the use of mortar.',
      imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=800',
      price: 1550,
      featured: true,
      category: 'adventure'
    }
  ],
  posts: [
    {
      id: '1',
      title: '10 Essential Tips for Solo Travelers',
      excerpt: 'Traveling alone can be one of the most rewarding experiences of your life. Here is how to do it right.',
      content: 'Solo travel is a journey of self-discovery... [Full Content Placeholder]',
      author: 'Elena Rossi',
      date: '2024-03-15',
      imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800',
      tags: ['Solo Travel', 'Tips'],
      published: true
    },
    {
      id: '2',
      title: 'Finding Hidden Gems in Southern Italy',
      excerpt: 'Beyond Rome and Florence lies a world of charming villages and untouched coastlines.',
      content: 'Southern Italy offers a rugged beauty... [Full Content Placeholder]',
      author: 'Marco V.',
      date: '2024-04-02',
      imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800',
      tags: ['Europe', 'Hidden Gems'],
      published: true
    }
  ],
  services: [
    {
      id: '1',
      title: 'Travel Planning',
      description: 'Expert itinerary design tailored to your personal preferences and budget.',
      icon: 'Map'
    },
    {
      id: '2',
      title: 'Hotel Bookings',
      description: 'Access to exclusive rates at the world\'s most prestigious hotels and resorts.',
      icon: 'Hotel'
    },
    {
      id: '3',
      title: 'Visa Assistance',
      description: 'Hassle-free visa processing for international travel across all continents.',
      icon: 'FileText'
    }
  ],
  team: [
    {
      id: '1',
      name: 'Sarah Jenkins',
      role: 'Founder & CEO',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      bio: 'With 15 years in luxury travel, Sarah leads our vision for excellence.'
    },
    {
      id: '2',
      name: 'David Chen',
      role: 'Lead Adventure Guide',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      bio: 'David has climbed the seven summits and brings unmatched adventure expertise.'
    }
  ],
  isLoggedIn: false
};
