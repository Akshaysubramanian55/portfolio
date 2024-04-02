import React from "react";
import education from './images/edu.jpg';

function Education() {
    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="container mx-auto py-8">
                <div className="max-w-4xl mx-auto flex flex-col lg:flex-row items-center h-full">
                    <div className="lg:w-1/2 lg:pr-8 mb-8 lg:mb-0">
                        <h1 className="text-3xl lg:text-4xl font-bold mb-8">Education</h1>

                        <div className="mb-8">
                            <h2 className="text-xl font-semibold">Mern Stack Development</h2>
                            <p>Syneffo Solutions</p>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-xl font-semibold">Bachelor Of Electronics & Communication</h2>
                            <p>Adi Shankara Institute Of Engineering & Technology</p>
                            <p>Kerala Technological University 2019-2023</p>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-xl font-semibold">Higher Secondary Education</h2>
                            <p>Government Higher Secondary School Cheranalloor</p>
                            <p>Kerala State Board</p>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-xl font-semibold">Secondary Education</h2>
                            <p>S.T Joseph's Public School Thottuva</p>
                            <p>Central Board Of Secondary Education</p>
                        </div>
                    </div>

                    <img src={education} alt="Education"className="lg:w-1/2 lg:h-auto rounded-lg shadow-lg" style={{ maxWidth: "100%", height: "auto" }}
                    />
                </div>
            </div>
        </div>
    );
}

export default Education;


