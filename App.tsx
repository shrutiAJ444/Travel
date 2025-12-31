
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CMSProvider } from './services/CMSContext';
import { PublicLayout } from './components/Layout';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Contact from './pages/Contact';
import AdminDashboard from './admin/AdminDashboard';

// Simple placeholder components for other pages
const About = () => (
  <div className="py-24 text-center">
    <h1 className="text-4xl font-bold serif mb-4">Our Story</h1>
    <p className="text-slate-500 max-w-2xl mx-auto">WorldClass was founded with a simple mission: to bridge the gap between imagination and exploration.</p>
  </div>
);

const Services = () => (
  <div className="py-24 text-center">
    <h1 className="text-4xl font-bold serif mb-4">Premium Travel Services</h1>
    <p className="text-slate-500 max-w-2xl mx-auto">We provide comprehensive logistics and planning for every type of traveler.</p>
  </div>
);

const Blog = () => (
  <div className="py-24 text-center">
    <h1 className="text-4xl font-bold serif mb-4">Travel Journal</h1>
    <p className="text-slate-500 max-w-2xl mx-auto">Insights, stories, and tips from our global network of explorers.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <CMSProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/destinations" element={<PublicLayout><Destinations /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
          <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          
          {/* Admin Routes (Standalone Layout) */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </CMSProvider>
  );
};

export default App;
