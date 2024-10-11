import React from "react";
import Navbar from "../Navbar/Navbar";

function Experience() {
    return (
        <div>
            <Navbar />
            <section className="min-h-screen bg-black text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h3 className="text-lg font-semibold text-gray-400">Experience</h3>
                        <h1 className="text-3xl lg:text-5xl font-bold">My Professional Journey</h1>
                    </div>
                    <div className="bg-black text-white p-6 rounded-lg shadow-lg border border-gray-600">
                        <h2 className="text-2xl font-bold border-b border-gray-600 pb-2">Software Developer</h2>
                        <h3 className="text-xl font-semibold mt-2">ZENYZE LABS</h3>
                        <p className="text-gray-300 mt-1">06/2024 - Present</p>
                        <p className="mt-4 text-gray-300">
                            Collaborate with cross-functional teams to design, develop, and deploy scalable software solutions for various client projects. Write clean, efficient, and maintainable code using modern development practices and technologies such as Node.js, React, and SQL.
                        </p>
                        <p className="mt-2 text-gray-300">
                            Participate in the full software development lifecycle, including requirements gathering, development, testing, deployment, and maintenance. Optimize and refactor existing code to improve performance, scalability, and security.
                        </p>
                        <p className="mt-2 text-gray-300">
                            Utilize version control systems (e.g., Git) and Agile methodologies to streamline workflows and ensure project deadlines are met.
                        </p>
                    </div>

                </div>
            </section>
        </div>
    );
}

export default Experience;
