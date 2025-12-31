
import React, { useState } from 'react';
import { useCMS } from '../services/CMSContext';
import { SiteSettings, Destination, BlogPost } from '../types';

const AdminSidebar: React.FC<{ active: string; setActive: (v: string) => void }> = ({ active, setActive }) => {
  const menu = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'settings', label: 'Site Settings', icon: '⚙️' },
    { id: 'destinations', label: 'Destinations', icon: '🌍' },
    { id: 'blog', label: 'Blog Posts', icon: '✍️' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen sticky top-0 text-slate-400 p-6 flex flex-col">
      <h2 className="text-white text-xl font-bold mb-10 flex items-center gap-2">
        <span className="text-blue-500">W</span> Admin
      </h2>
      <nav className="flex-grow space-y-2">
        {menu.map(item => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${active === item.id ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <button onClick={() => window.location.href = '/'} className="mt-auto text-sm hover:text-white">← Back to Site</button>
    </div>
  );
};

const AdminOverview: React.FC = () => {
  const { state } = useCMS();
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm mb-1">Total Destinations</p>
          <p className="text-3xl font-bold">{state.destinations.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm mb-1">Blog Posts</p>
          <p className="text-3xl font-bold">{state.posts.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm mb-1">Team Members</p>
          <p className="text-3xl font-bold">{state.team.length}</p>
        </div>
      </div>
    </div>
  );
};

const SiteSettingsEditor: React.FC = () => {
  const { state, updateSettings } = useCMS();
  const [formData, setFormData] = useState<SiteSettings>(state.settings);

  const save = () => {
    updateSettings(formData);
    alert('Settings saved!');
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 max-w-2xl space-y-6">
      <h2 className="text-xl font-bold mb-4">Edit Site Settings</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Site Name</label>
          <input value={formData.siteName} onChange={e => setFormData({...formData, siteName: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Logo Text</label>
          <input value={formData.logoText} onChange={e => setFormData({...formData, logoText: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Contact Email</label>
          <input value={formData.contactEmail} onChange={e => setFormData({...formData, contactEmail: e.target.value})} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Contact Phone</label>
          <input value={formData.contactPhone} onChange={e => setFormData({...formData, contactPhone: e.target.value})} className="w-full p-2 border rounded" />
        </div>
      </div>
      <button onClick={save} className="bg-blue-600 text-white px-6 py-2 rounded font-bold">Save Changes</button>
    </div>
  );
};

const DestinationsEditor: React.FC = () => {
  const { state, updateDestinations } = useCMS();
  
  const toggleFeatured = (id: string) => {
    const updated = state.destinations.map(d => d.id === id ? { ...d, featured: !d.featured } : d);
    updateDestinations(updated);
  };

  const removeDestination = (id: string) => {
    if(confirm('Are you sure?')) {
      updateDestinations(state.destinations.filter(d => d.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Manage Destinations</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded text-sm">+ Add New</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Country</th>
              <th className="px-6 py-4">Featured</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {state.destinations.map(dest => (
              <tr key={dest.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium">{dest.name}</td>
                <td className="px-6 py-4 text-slate-500">{dest.country}</td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => toggleFeatured(dest.id)}
                    className={`px-2 py-1 rounded text-xs font-bold ${dest.featured ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}
                  >
                    {dest.featured ? 'Featured' : 'Regular'}
                  </button>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-blue-600 text-sm">Edit</button>
                  <button onClick={() => removeDestination(dest.id)} className="text-red-600 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { state, login } = useCMS();

  if (!state.isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center serif">Admin Login</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input type="password" placeholder="Hint: anything works for demo" className="w-full px-4 py-2 border rounded-lg" />
            </div>
            <button onClick={login} className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800">Sign In</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <AdminSidebar active={activeTab} setActive={setActiveTab} />
      <main className="flex-grow p-10 max-w-6xl">
        {activeTab === 'overview' && <AdminOverview />}
        {activeTab === 'settings' && <SiteSettingsEditor />}
        {activeTab === 'destinations' && <DestinationsEditor />}
        {activeTab === 'blog' && <div className="p-8 text-slate-500 italic">Blog Editor Placeholder...</div>}
      </main>
    </div>
  );
};

export default AdminDashboard;
