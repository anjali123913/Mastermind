import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo.png"
const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const navItems = [
    { name: 'Buy', href: '#' },
    { name: 'Rent', href: '#' },
    { name: 'Sell', href: '#' },
    { name: 'Off Plan', href: '#' },
    { name: 'Commercial', href: '#' },
    { name: 'Properties', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Company', href: '#' },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-white shadow-md w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center">
            <img src={logo} alt="" />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-black transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-black focus:outline-none"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar - Left Side */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 lg:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b">
          <div className="text-xl font-bold">
            <span className="text-black">Mastermind</span>
            <br />
            <span className="text-xs font-normal text-gray-600">
              REAL ESTATE BROKER
            </span>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <div className="py-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-black transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
              onClick={toggleSidebar}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;