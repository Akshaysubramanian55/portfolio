import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
function Education() {
  const [showEducationDetails, setShowEducationDetails] = useState(false);
  const [showInternshipDetails, setShowInternshipDetails] = useState(false);

  const toggleEducationDetails = () => {
    setShowEducationDetails(!showEducationDetails);
  };

  const toggleInternshipDetails = () => {
    setShowInternshipDetails(!showInternshipDetails);
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar/>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl lg:text-4xl font-extrabold mb-8 text-center text-white ">
          Education
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="mb-8">
              {/* Education Cards */}
              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4 shadow-lg">
                <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-purple-700 transition duration-300 ease-in-out">
                  Bachelor Of Electronics & Communication
                </h2>
                <p className="text-gray-700">
                  Adi Shankara Institute Of Engineering & Technology, Kerala Technological University 2019-2023
                </p>
                <p className="text-gray-600">Kerala Technological University, 2019-2023</p>
              </div>

              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4 shadow-lg">
                <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-purple-700 transition duration-300 ease-in-out">
                  Higher Secondary Education
                </h2>
                <p className="text-gray-700">
                  Government Higher Secondary School Cheranalloor
                </p>
                <p className="text-gray-600">Kerala State Board, 2017-2019</p>
              </div>

              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 shadow-lg">
                <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-purple-700 transition duration-300 ease-in-out">
                  Secondary Education
                </h2>
                <p className="text-gray-700">
                  S.T Joseph's Public School Thottuva, Central Board Of Secondary Education
                </p>
                <p className="text-gray-600">Central Board Of Secondary Education</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Internship Section */}
      <div className="container mx-auto py-8">
        <h1 className="text-3xl lg:text-4xl font-extrabold mb-8 text-center text-white ">
          Internship
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="mb-8">
              {/* Internship Cards */}
              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4 shadow-lg">
                <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-purple-700 transition duration-300 ease-in-out">
                  MERN Stack Development
                </h2>
                <h2 className="text-xl font-bold mb-2 text-gray-800 hover:text-purple-700 transition duration-300 ease-in-out">
                  6 Month Course and Internship
                </h2>
                <p className="text-gray-700">Syneffo Solution</p>
                <p className="text-gray-600">Duration: 10/2023 - 4/2024</p>
                <p className="text-gray-600">
                  Skills: React, Node.js, Express.js, MongoDB, HTML, CSS, JavaScript
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
