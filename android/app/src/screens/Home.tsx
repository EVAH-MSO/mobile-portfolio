// src/screens/Home.tsx
import React from 'react';
import Header from '../components/Header';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';

const Home: React.FC = () => {
  return (
    <div className="home">
      <Header />
      <About />
      <Skills />
      <Projects />
    </div>
  );
};

export default Home;
