import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Showcase from './components/Showcase';
import Audience from './components/Audience';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('web');

  return (
    <>
      <Navbar />
      <main>
        <Hero onSelectNode={setActiveTab} />
        <Timeline />
        <Showcase activeTab={activeTab} setActiveTab={setActiveTab} />
        <Audience />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
