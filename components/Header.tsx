import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-[#004040]/80 backdrop-blur-sm border-b border-[#FFDF00]/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-12"/>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;