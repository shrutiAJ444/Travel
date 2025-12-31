
export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  price: number;
  featured: boolean;
  category: 'adventure' | 'luxury' | 'cultural' | 'relaxation';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
  published: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
}

export interface SiteSettings {
  siteName: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  logoText: string;
  socials: {
    facebook: string;
    instagram: string;
    twitter: string;
    linkedin: string;
  };
}

export interface CMSState {
  settings: SiteSettings;
  destinations: Destination[];
  posts: BlogPost[];
  services: Service[];
  team: TeamMember[];
  isLoggedIn: boolean;
}
