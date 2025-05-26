import React from "react";
import Navbar from "../Navbar/Navbar";

function Experience() {
    return (
        <div className="bg-gradient-to-b from-gray-900 to-black min-h-screen">
            <Navbar />
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="text-center mb-16">
                        <h3 className="text-lg font-semibold text-blue-400 tracking-widest uppercase">
                            Experience
                        </h3>
                        <h1 className="text-4xl lg:text-5xl font-bold text-white mt-2">
                            My Professional Journey
                        </h1>
                        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
                            A glance at my career trajectory, reflecting dedication, skills, and continuous learning in the world of technology.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Vertical Line in Middle */}
                        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-purple-500 z-0"></div>

                        {/* Experience Blocks */}
                        <div className="space-y-20 relative z-10">

                            {/* Experience 1 */}
                            <div className="flex flex-col md:flex-row items-center relative">
                                {/* Date */}
                                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-12 md:text-right">
                                    <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-full shadow-lg md:ml-auto">
                                        May 26 2025 - Present
                                    </div>
                                </div>

                                {/* Timeline Dot */}
                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-blue-500 z-10">
                                    <div className="h-3 w-3 bg-blue-700 rounded-full"></div>
                                </div>

                                {/* Card */}
                                <div className="md:w-1/2 md:pl-12">
                                    <div className="bg-white rounded-xl shadow-xl p-8 border-l-4 border-blue-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                        <h2 className="text-2xl font-bold text-gray-800">Full Stack Developer</h2>
                                        <h3 className="text-lg font-semibold text-blue-600 mt-1">Az eWallet</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Collaborated with cross-functional teams to design, develop, and deploy scalable software solutions tailored to client needs using <span className="font-medium text-gray-900">Node.js</span>, <span className="font-medium text-gray-900">React</span>, and <span className="font-medium text-gray-900">SQL</span>.</p>
                                            <p>Focused on performance, scalability, and maintainability throughout the software development lifecycle.</p>
                                            <p>Streamlined workflows using <span className="font-medium text-gray-900">Git</span>, Agile methodologies, and stakeholder communication.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {["React", "Node.js", "SQL", "Git", "Agile","MongoDb"].map(skill => (
                                                <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Experience 2 */}
                            <div className="flex flex-col md:flex-row items-center relative">
                                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-12 md:text-right">
                                    <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-full shadow-lg md:ml-auto">
                                        June 03, 2024 - May 19,2025
                                    </div>
                                </div>
                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-blue-500 z-10">
                                    <div className="h-3 w-3 bg-blue-700 rounded-full"></div>
                                </div>
                                <div className="md:w-1/2 md:pl-12">
                                    <div className="bg-white rounded-xl shadow-xl p-8 border-l-4 border-blue-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                        <h2 className="text-2xl font-bold text-gray-800">Software Developer</h2>
                                        <h3 className="text-lg font-semibold text-blue-600 mt-1">ZENYZE LABS</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Worked on scalable software systems using <span className="font-medium text-gray-900">Node.js</span>, <span className="font-medium text-gray-900">React</span>, and <span className="font-medium text-gray-900">SQL</span>.</p>
                                            <p>Enhanced system architecture and participated in refactoring and lifecycle improvements.</p>
                                            <p>Used <span className="font-medium text-gray-900">Git</span> and Agile for team collaboration and delivery.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {["React", "Node.js", "SQL", "Git", "Agile","MongoDb"].map(skill => (
                                                <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Internship Experience */}
                            <div className="flex flex-col md:flex-row items-center relative">
                                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                                    <div className="bg-white rounded-xl shadow-xl p-8 border-r-4 border-purple-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                        <h2 className="text-2xl font-bold text-gray-800">MERN Stack Development Intern</h2>
                                        <h3 className="text-lg font-semibold text-purple-600 mt-1">Syneffo Solution</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Built full-stack apps using the MERN stack, following modern UI/UX design practices.</p>
                                            <p>Worked closely with senior devs to implement features and resolve issues.</p>
                                            <p>Developed REST APIs and integrated them into frontend components.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2 justify-end">
                                            {["MongoDB", "Express.js", "React", "Node.js", "HTML", "CSS", "JavaScript"].map(skill => (
                                                <span key={skill} className="bg-purple-100 text-purple-800 text-xs font-medium px-3 py-1 rounded-full">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-purple-500 z-10">
                                    <div className="h-3 w-3 bg-purple-700 rounded-full"></div>
                                </div>
                                <div className="md:w-1/2 md:pl-12 order-1 md:order-2">
                                    <div className="inline-block bg-gradient-to-r from-purple-500 to-purple-700 text-white px-4 py-2 rounded-full shadow-lg">
                                        October 2023 - April 2024
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="mt-16 text-center">
                        <p className="text-gray-300 mb-6">Interested in my professional background?</p>
                        <a
                            href="/contact"
                            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Let's Connect
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Experience;
