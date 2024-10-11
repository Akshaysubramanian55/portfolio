import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import pushup from './images/pushup.png';
import pushup2 from './images/push2.png';
import Navbar from "../Navbar/Navbar";

function Project() {
    const [expanded, setExpanded] = useState(null);

    const toggleExpand = (index) => {
        if (expanded === index) {
            setExpanded(null);
        } else {
            setExpanded(index);
        }
    };

    return (
        <div>
            <Navbar />

            <div className="bg-black min-h-screen flex justify-center items-center">
                <div className="max-w-6xl mx-auto flex flex-col gap-4">

                    {/* E-Commerce Website Project */}
                    <div className="border rounded-md overflow-hidden bg-white shadow-md">
                        <div className="bg-gray-200 p-4 flex justify-between items-center cursor-pointer" onClick={() => toggleExpand(2)}>
                            <h1 className="text-xl font-semibold">E-Commerce Website</h1>
                            {expanded === 2 ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expanded === 2 && (
                            <div className="p-4">
                                <p className="text-gray-700 text-justify mb-4">
                                    Built an E-Commerce website from scratch using technologies including React, Node.js, and MongoDB. This project demonstrates my ability to independently plan, execute, and deliver a complex web application while showcasing proficiency in both front-end and back-end development.
                                    <br />
                                    Features include product browsing, adding items to the cart, placing orders, and allowing sellers to add new products. It provides a comprehensive online shopping experience and seller management platform.
                                    <br />
                                    <a href="https://github.com/Akshaysubramanian55/ecommerceproject" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                                        GitHub Repository
                                    </a>
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Smart Gym Project */}
                    <div className="border rounded-md overflow-hidden bg-white shadow-md">
                        <div className="bg-gray-200 p-4 flex justify-between items-center cursor-pointer" onClick={() => toggleExpand(0)}>
                            <h1 className="text-xl font-semibold">Smart Gym : Implementing Machine Learning For A More Efficient Workout Experience</h1>
                            {expanded === 0 ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expanded === 0 && (
                            <div className="p-4">
                                <p className="text-gray-700 text-justify mb-4">
                                    The Smart Gym application utilizes a technology called MediaPipe to analyze and correct the user's posture during workout sessions. MediaPipe is an open-source framework developed by Google that offers ready-to-use ML solutions for various perception tasks, including pose estimation, hand tracking, and object detection.
                                    <br />
                                    By integrating MediaPipe into the Smart Gym application, users can receive real-time feedback on their posture while performing exercises. This feedback is crucial for ensuring proper form and technique, which are essential for maximizing the effectiveness of workouts and reducing the risk of injury.
                                </p>

                                <div className="grid grid-cols-2 gap-4">
                                    <img src={pushup} alt="Pushup" className="rounded-lg shadow-lg" />
                                    <img src={pushup2} alt="Pushup2" className="rounded-lg shadow-lg" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Solar Tracker Project */}
                    <div className="border rounded-md overflow-hidden bg-white shadow-md">
                        <div className="bg-gray-200 p-4 flex justify-between items-center cursor-pointer" onClick={() => toggleExpand(1)}>
                            <h1 className="text-xl font-semibold">Solar Tracker</h1>
                            {expanded === 1 ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                        {expanded === 1 && (
                            <div className="p-4">
                                <p className="text-gray-700 text-justify mb-4">
                                    The project aims to develop a solar energy system that maximizes energy production by optimizing the alignment of photovoltaic modules with the sunbeam. This optimization increases the exposure of the solar plant to sunlight, enhancing efficiency, and consequently boosting the amount of power generated by the solar plant.
                                </p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Project;
