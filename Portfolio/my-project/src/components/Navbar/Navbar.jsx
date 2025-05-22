import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gradient-to-b from-gray-900 to-gray-800 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        <Link
          to="/"
          className="text-white text-2xl font-bold hover:text-purple-400"
        >
          My Portfolio
        </Link>

        
        <button
          className="text-white md:hidden focus:outline-none"
          onClick={toggleMenu}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>

        
        <ul
          className={`md:flex md:items-center md:space-x-8 transition-all duration-300 ease-in-out ${
            isOpen ? "block" : "hidden"
          } md:block absolute md:static top-16 left-0 w-full md:w-auto bg-black md:bg-transparent z-20 md:z-auto text-center md:text-left`}
        >
          <li className="my-2 md:my-0">
            <Link
              to="/education"
              className="block text-white py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300"
            >
              Education 
            </Link>
          </li>
          <li className="my-2 md:my-0">
            <Link
              to="/project"
              className="block text-white py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300"
            >
              Projects
            </Link>
          </li>
          <li className="my-2 md:my-0">
            <Link
              to="/experience"
              className="block text-white py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300"
            >
              Experience
            </Link>
          </li>
          <li className="my-2 md:my-0">
            <Link
              to="/contact"
              className="block text-white py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
