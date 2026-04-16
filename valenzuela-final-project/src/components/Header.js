import React from 'react';

const Header = () => {
  return (
    <div className="flex justify-between items-center p-6 bg-orange-400">
      
      <div>
        <h1 className="text-2xl font-bold">Valenzuela Online Portfolio</h1>
        <h3>Jhon Bert Valenzuela</h3>
        <h3>CITCS 2F-A</h3>
      </div>

      <img 
        src="/images/Profile.jpg" 
        alt="Profile"
        className="w-24 h-32 border-2 border-orange-600"
      />

    </div>
  );
};

export default Header;