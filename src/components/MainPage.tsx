import React from 'react';
import BackgroundGradients from './BackgroundGradients';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import Products from './Products';
import Process from './Process';
import WhyUs from './WhyUs';
import CaseStudies from './CaseStudies';
import Partners from './Partners';
import Contact from './Contact';
import Footer from './Footer';

const MainPage: React.FC = () => {
  return (
    <div className="antialiased text-zinc-100 bg-black font-inter overflow-x-hidden">
      <BackgroundGradients />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Process />
        <WhyUs />
        <CaseStudies />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default MainPage;
