import React from 'react';
import { Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <span className="text-[#1E3A8A] font-bold text-xl">A</span>
        </div>
        <h1 className="text-xl font-semibold">AI Nurse</h1>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative">
          <Bell size={24} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 bg-blue-700 rounded-full">
          <User size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;
