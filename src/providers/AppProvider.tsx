import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as strapi from '../lib/strapi';

interface AppContextType {
  navigationLinks: strapi.NavigationLink[];
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [navigationLinks, setNavigationLinks] = useState<strapi.NavigationLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    strapi.getNavigationLinks()
      .then(setNavigationLinks)
      .catch(() => {
        // Fallback to default navigation
        setNavigationLinks([
          { id: 1, label: 'About us', href: '/about', isRoute: true },
          { id: 2, label: 'Services', href: '/services', isRoute: true },
          { id: 3, label: 'Use Cases', href: '/use-cases', isRoute: true },
          { id: 4, label: 'Pricing', href: '/pricing', isRoute: true },
          { id: 5, label: 'Blog', href: '/blog', isRoute: true },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppContext.Provider value={{ navigationLinks, loading }}>
      {children}
    </AppContext.Provider>
  );
}

