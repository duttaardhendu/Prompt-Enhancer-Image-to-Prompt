
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-10">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500 mb-2">
        Prompt Enhancer AI
      </h1>
      <p className="text-lg text-gray-400">
        Transform your simple ideas into powerful, professionally-crafted prompts.
      </p>
    </header>
  );
};

export default Header;
