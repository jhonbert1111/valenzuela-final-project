import React from 'react';
import './index.css';

import Header from './components/Header';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-orange-100 min-h-screen">

      <Header />

      <div className="p-6">
        <Education />
        <AboutMe />
        <Skills />
        <Contact />
      </div>

    </div>
  );
}

export default App;