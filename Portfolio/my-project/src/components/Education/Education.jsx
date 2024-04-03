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
            {/* Green dots */}
            <div className="mb-8 flex justify-between items-center">
              <div className="flex flex-col items-center ">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Mern Stack Development</p> {/* Changed text color to white */}
              </div>
              <div className="flex flex-col items-center  ">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Bachelor Of Electronics & Communication</p> {/* Changed text color to white */}
              </div>
              <div className="flex flex-col items-center ">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Higher Secondary Education</p> {/* Changed text color to white */}
              </div>
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 flex items-center justify-center bg-green-500 rounded-full"></div>
                <p className="mt-2 text-center text-white">Secondary Education</p> {/* Changed text color to white */}
              </div>
            </div>

            {/* Text Content */}
            <div className="mb-8 flex justify-between items-start">
              <div className="w-1/4 text-center text-white"> {/* Changed text color to white */}
                <h2 className="text-xl font-semibold mb-2 text-white">Syneffo Solutions</h2> {/* Changed text color to white */}
              </div>
              <div className="w-1/4 text-center text-white"> {/* Changed text color to white */}
                <h2 className="text-xl font-semibold mb-2 text-white">
                  Adi Shankara Institute Of Engineering & Technology
                </h2>
                <p className="text-white">Kerala Technological University 2019-2023</p> {/* Changed text color to white */}
              </div>
              <div className="w-1/4 text-center text-white">
                <h2 className="text-xl font-semibold mb-2 text-white ml-20">
                  Government Higher Secondary School Cheranalloor
                </h2>
                <p className="text-white ml-20">Kerala State Board</p> {/* Changed text color to white */}
              </div>
              <div className="w-1/4 text-center text-white">
                <h2 className="text-xl font-semibold mb-2 text-white ml-20">
                  S.T Joseph's Public School Thottuva
                </h2>
                <p className="text-white ml-20">Central Board Of Secondary Education</p> {/* Changed text color to white */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
