import React from 'react';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Header from './components/Header';

function App() {
  return (
    <div>
      <Header />
      <Education />
      <AboutMe />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;