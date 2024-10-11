import React from "react";
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-black py-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to='/' className="text-white text-2xl font-bold hover:text-gray-300">My Portfolio</Link>
        <ul className="hidden md:flex flex-col md:flex-row md:items-center md:space-x-6 mt-4 md:mt-0">
          <li>
            <Link to='/education' className="mt-6 bg-white text-purple-600 py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300">Education & Internship</Link>
          </li>
          <li>
            <Link to='/project' className="mt-6 bg-white text-purple-600 py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300">Projects</Link> 
          </li>
          <li>
            <Link to='/experience' className="mt-6 bg-white text-purple-600 py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300">Experience</Link>
          </li>
          <li>
            <Link to='/contact' className="mt-6 bg-white text-purple-600 py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition duration-300">Contact</Link>
          </li>
        </ul>
        <div className="md:hidden flex flex-col">
          <Link to='/education' className="mt-2 text-white hover:text-gray-300"> Education & Internship</Link>
          <Link to='/project' className="mt-2 text-white hover:text-gray-300">Projects</Link>
          <Link to='/experience' className="mt-2 text-white hover:text-gray-300">Experience</Link>
          <Link to='/contact' className="mt-2 text-white hover:text-gray-300">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
