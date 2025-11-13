import React from 'react';

const Header = () => {
  return (
    <header className="bg-cyan-950 text-white text-center py-8">
      <h1 className="text-4xl font-bold mb-2">EVA MUTHONI</h1>
      <p className="text-xl mb-4">Full Stack Developer</p>
      <p className="text-md max-w-xl mx-auto mb-4">
        I am an enthusiastic Software Engineer and Full Stack Web Developer,
        passionate about creating innovative web applications and solving
        complex problems with code.
      </p>
      <div className="space-x-4">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Connect with me
        </button>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          RESUME
        </button>
      </div>
    </header>
  );
};

export default Header;
