import React from 'react';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import Infrastructure from './components/Infrastructure';
import Flexibility from './components/Flexibility';
import Guarantee from './components/Guarantee';
import FinalCTA from './components/FinalCTA';

const App: React.FC = () => {
  return (
    <main className="w-full bg-oled-black min-h-screen text-stark-white overflow-x-hidden selection:bg-crimson-red selection:text-white">
      <Hero />
      <Challenge />
      <Infrastructure />
      <Flexibility />
      <Guarantee />
      <FinalCTA />
      
      {/* Footer / Copyright */}
      <footer className="bg-matte-charcoal py-8 text-center border-t border-white/5">
        <p className="text-xs text-white/30 font-sans">
          &copy; 2026 The Home Tour Sprint. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
};

export default App;