import React, { useState, useEffect } from 'react';
import MainPage from './MainPage';
import AboutUsPage from './AboutUsPage';
import ServicesPage from './ServicesPage';

const AppRouter: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'main' | 'about' | 'services'>('main');

  useEffect(() => {
    // Handle browser back/forward buttons
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/about') {
        setCurrentPage('about');
      } else if (path === '/services') {
        setCurrentPage('services');
      } else {
        setCurrentPage('main');
      }
    };

    // Handle initial route
    const path = window.location.pathname;
    if (path === '/about') {
      setCurrentPage('about');
    } else if (path === '/services') {
      setCurrentPage('services');
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: 'main' | 'about' | 'services') => {
    setCurrentPage(page);
    if (page === 'about') {
      window.history.pushState({}, '', '/about');
    } else if (page === 'services') {
      window.history.pushState({}, '', '/services');
    } else {
      window.history.pushState({}, '', '/');
    }
  };

  // Expose navigation function globally for header links
  useEffect(() => {
    (window as any).navigateTo = navigateTo;
  }, []);

  return (
    <>
      {currentPage === 'main' && <MainPage />}
      {currentPage === 'about' && <AboutUsPage />}
      {currentPage === 'services' && <ServicesPage />}
    </>
  );
};

export default AppRouter;
