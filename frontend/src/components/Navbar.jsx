import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; 
import { Menu, X, ShieldCheck } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // To check current page

  // Helper to highlight active link
  const isActive = (path) => location.pathname === path ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-600";

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <Link to="/" className="flex items-center space-x-2 group" onClick={() => setIsOpen(false)}>
            <div className="p-2 text-white transition transform rounded-lg shadow-md bg-gradient-to-r from-blue-600 to-indigo-700 group-hover:scale-105">
              <ShieldCheck size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-800 transition group-hover:text-blue-600">
              FraudGuard AI
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="items-center hidden space-x-8 md:flex">
            <Link to="/" className={`${isActive('/')} transition`}>Home</Link>
            
            {/* NEW BULK SCAN LINK */}
            <Link to="/bulk" className={`${isActive('/bulk')} transition`}>Bulk Scan</Link> 

            <Link
              to="/detect"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-700 hover:shadow-lg transition duration-300 transform hover:-translate-y-0.5"
            >
              Launch Detector
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute left-0 w-full bg-white border-t border-gray-100 shadow-lg md:hidden animate-fade-in-down">
          <div className="flex flex-col px-4 pt-4 pb-6 space-y-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50">Home</Link>
            
            {/* NEW BULK SCAN MOBILE LINK */}
            <Link to="/bulk" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50">Bulk Scan</Link>
            
            <Link to="/detect" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-center text-white bg-blue-600 rounded-lg">Launch Detector</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;