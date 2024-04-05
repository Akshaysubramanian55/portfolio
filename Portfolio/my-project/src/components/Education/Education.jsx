import React, { useState } from "react";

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
      <div className="container mx-auto py-8">
        <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-white">
          Education
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="mb-8">
              {/* Education Cards */}
              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4" onClick={toggleEducationDetails}>
                <h2 className="text-xl font-semibold mb-2 text-black">Bachelor Of Electronics & Communication</h2>
                <p className="text-black">Adi Shankara Institute Of Engineering & Technology, Kerala Technological University 2019-2023</p>
              </div>

              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4" onClick={toggleEducationDetails}>
                <h2 className="text-xl font-semibold mb-2 text-black">Higher Secondary Education</h2>
                <p className="text-black">Government Higher Secondary School Cheranalloor, Kerala State Board</p>
              </div>

              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105" onClick={toggleEducationDetails}>
                <h2 className="text-xl font-semibold mb-2 text-black">Secondary Education</h2>
                <p className="text-black">S.T Joseph's Public School Thottuva, Central Board Of Secondary Education</p>
              </div>
            </div>

            {/* Detailed Education Information */}
            {showEducationDetails && (
              <div className="bg-black rounded-lg p-4 mt-4">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    Adi Shankara Institute Of Engineering & Technology
                  </h2>
                  <p className="text-white">
                    Kerala Technological University 2019-2023
                  </p>
                </div>
                <div className="mb-4">
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    Government Higher Secondary School Cheranalloor
                  </h2>
                  <p className="text-white">
                    Kerala State Board
                  </p>
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    S.T Joseph's Public School Thottuva
                  </h2>
                  <p className="text-white">
                    Central Board Of Secondary Education
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Internship Section */}
      <div className="container mx-auto py-8">
        <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-white">
          Internship
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="mb-8">
              {/* Internship Cards */}
              <div className="bg-white rounded-lg p-4 cursor-pointer transition duration-500 ease-in-out transform hover:scale-105 mb-4" onClick={toggleInternshipDetails}>
                <h2 className="text-xl font-semibold mb-2 text-black">Mern Stack Development</h2>
                <h2 className="text-xl font-semibold mb-2 text-black">6 Month Course and Internship</h2>
                <p className="text-black">Syneffo Solution</p>
              </div>
            </div>

            {/* Detailed Internship Information */}
            {showInternshipDetails && (
              <div className="bg-black rounded-lg p-4 mt-4">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    Mern Stack Development
                  </h2>
                  <h2 className="text-xl font-semibold mb-2 text-white">6 Month Course and Internship</h2>
                  <p className="text-white">
                    Syneffo Solution
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;



