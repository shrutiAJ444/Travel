
import React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../services/CMSContext';

const Home: React.FC = () => {
  const { state } = useCMS();
  const featured = state.destinations.filter(d => d.featured).slice(0, 3);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-[0.65]"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg leading-tight">
            Discover Your Next <span className="text-blue-400">World-Class</span> Adventure
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-slate-200 font-light max-w-2xl mx-auto">
            Curated travel experiences for the discerning explorer. From hidden trails to golden horizons.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/destinations" className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-semibold transition-all shadow-xl">
              Explore Destinations
            </Link>
            <Link to="/contact" className="bg-white hover:bg-slate-100 text-slate-900 px-10 py-4 rounded-full font-semibold transition-all shadow-xl">
              Plan My Trip
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">Featured Destinations</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map(dest => (
            <Link to={`/destinations/${dest.id}`} key={dest.id} className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg hover:shadow-2xl transition-all">
              <img src={dest.imageUrl} alt={dest.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <p className="text-sm font-medium text-blue-400 mb-2 uppercase tracking-widest">{dest.country}</p>
                <h3 className="text-3xl font-bold">{dest.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-slate-900 serif">Why WorldClass is Your Perfect Travel Partner</h2>
              <div className="space-y-6">
                {[
                  { title: 'Local Expertise', desc: 'Our global network of local guides ensures you get the most authentic experiences.' },
                  { title: 'Tailored Itineraries', desc: 'Every trip is custom-built to match your pace, interests, and budget.' },
                  { title: '24/7 Support', desc: 'Travel with peace of mind knowing our support team is just a call away, anywhere in the world.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 font-bold text-lg">{i+1}</div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1517670869905-3dec67540f4b?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg mt-8" alt="Travel 1" />
              <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=400" className="rounded-2xl shadow-lg" alt="Travel 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Destinations', val: '150+' },
            { label: 'Happy Travelers', val: '50k+' },
            { label: 'Hotel Partners', val: '1.2k' },
            { label: 'Countries', val: '85' }
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-bold text-slate-900 mb-2">{stat.val}</p>
              <p className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
