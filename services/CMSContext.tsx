
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CMSState, SiteSettings, Destination, BlogPost, Service, TeamMember } from '../types';
import { INITIAL_CMS_STATE } from '../constants';

interface CMSContextType {
  state: CMSState;
  updateSettings: (settings: SiteSettings) => void;
  updateDestinations: (destinations: Destination[]) => void;
  updatePosts: (posts: BlogPost[]) => void;
  updateServices: (services: Service[]) => void;
  updateTeam: (team: TeamMember[]) => void;
  login: () => void;
  logout: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CMSState>(() => {
    const saved = localStorage.getItem('worldclass_cms_state');
    return saved ? JSON.parse(saved) : INITIAL_CMS_STATE;
  });

  useEffect(() => {
    localStorage.setItem('worldclass_cms_state', JSON.stringify(state));
  }, [state]);

  const updateSettings = (settings: SiteSettings) => setState(prev => ({ ...prev, settings }));
  const updateDestinations = (destinations: Destination[]) => setState(prev => ({ ...prev, destinations }));
  const updatePosts = (posts: BlogPost[]) => setState(prev => ({ ...prev, posts }));
  const updateServices = (services: Service[]) => setState(prev => ({ ...prev, services }));
  const updateTeam = (team: TeamMember[]) => setState(prev => ({ ...prev, team }));
  
  const login = () => setState(prev => ({ ...prev, isLoggedIn: true }));
  const logout = () => setState(prev => ({ ...prev, isLoggedIn: false }));

  return (
    <CMSContext.Provider value={{ 
      state, 
      updateSettings, 
      updateDestinations, 
      updatePosts, 
      updateServices, 
      updateTeam,
      login,
      logout
    }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within a CMSProvider');
  return context;
};
