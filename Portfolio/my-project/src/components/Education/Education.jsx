import React from "react";

function Education() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-purple-600 to-red-800 text-white">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-center">
          Education
        </h1>

        <div className="max-w-4xl mx-auto">
          <div className="relative">

            <div className="mb-8 flex justify-between items-center">

              <div className="flex flex-col items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Bachelor Of Electronics & Communication</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Higher Secondary Education</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Secondary Education</p>
              </div>
            </div>


            <div className="mb-8 flex justify-between items-start">

              <div className="w-1/4 text-center text-white">
                <h2 className="text-xl font-semibold mb-2 text-white">
                  Adi Shankara Institute Of Engineering & Technology
                </h2>
                <p className="text-white">Kerala Technological University 2019-2023</p>
              </div>
              <div className="w-1/4 text-center text-white">
                <h2 className="text-xl font-semibold mb-2 text-white ml-20">
                  Government Higher Secondary School Cheranalloor
                </h2>
                <p className="text-white ml-20">Kerala State Board</p>
              </div>
              <div className="w-1/4 text-center text-white">
                <h2 className="text-xl font-semibold mb-2 text-white ml-20">
                  S.T Joseph's Public School Thottuva
                </h2>
                <p className="text-white ml-20">Central Board Of Secondary Education</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center mt-8">
            <h1 className="text-2xl font-semibold mb-2 text-white">INTERNSHIPS</h1>
            <p className="text-white">6 Month Course and internship</p>
            <p className="text-white">Mern Stack Development</p>
            <p className="text-white">Syneffo Solution</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;

