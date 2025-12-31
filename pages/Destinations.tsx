
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../services/CMSContext';

const Destinations: React.FC = () => {
  const { state } = useCMS();
  const [filter, setFilter] = useState('all');

  const continents = useMemo(() => ['all', ...Array.from(new Set(state.destinations.map(d => d.continent.toLowerCase())))], [state.destinations]);

  const filteredDestinations = state.destinations.filter(d => filter === 'all' || d.continent.toLowerCase() === filter);

  return (
    <div className="pb-24">
      <section className="bg-slate-900 py-24 text-center text-white">
        <h1 className="text-5xl font-bold mb-4 serif">Explore the World</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">From tropical islands to bustling metropolises, find your perfect escape.</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {continents.map(c => (
            <button 
              key={c}
              onClick={() => setFilter(c)}
              className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-colors ${filter === c ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map(dest => (
            <div key={dest.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all">
              <div className="relative h-64">
                <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                  from ${dest.price}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{dest.name}</h3>
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-tighter">{dest.category}</span>
                </div>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{dest.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {dest.country}
                  </span>
                  <Link to={`/destinations/${dest.id}`} className="text-blue-600 font-semibold text-sm hover:underline">View Details →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
