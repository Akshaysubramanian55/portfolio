import React from "react";
import Navbar from "../Navbar/Navbar";

function Experience() {
    return (
        <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen pt-16">
            <Navbar />
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="text-center mb-16">
                        <h3 className="text-lg font-semibold text-blue-600 tracking-wide uppercase">
                            Experience
                        </h3>
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
                            My Professional Journey
                        </h1>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
                            A glance at my career trajectory, reflecting dedication, skills, and continuous learning in the world of technology.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-indigo-500 z-0"></div>

                        <div className="space-y-20 relative z-10">

                            <div className="flex flex-col md:flex-row items-center relative">
                                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                                    <div className="bg-white rounded-xl shadow-lg p-8 border-r-4 border-blue-500 hover:shadow-xl transition-all duration-300 hover:border-blue-600">
                                        <h2 className="text-2xl font-bold text-gray-900">Full Stack Developer</h2>
                                        <h3 className="text-lg font-semibold text-blue-600 mt-1">Az eWallet</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Currently developing and maintaining scalable full-stack solutions using <span className="font-medium text-gray-900">React</span> for frontend development, focusing on modern web technologies and best practices.</p>
                                            <p>Building responsive user interfaces and implementing robust frontend architectures to enhance user experience and application performance.</p>
                                            <p>Collaborating with cross-functional teams to deliver high-quality software solutions while maintaining code quality and following industry standards.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2 justify-end">
                                            {["React", "JavaScript", "HTML", "CSS", "Git", "REST APIs"].map(skill => (
                                                <span key={skill} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full border border-blue-200">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-blue-500 z-10 shadow-md">
                                    <div className="h-3 w-3 bg-blue-600 rounded-full"></div>
                                </div>

                                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 mb-6 md:mb-0">
                                    <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-2 rounded-full shadow-md font-medium">
                                        May 26, 2025 - Present
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center relative">
                                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-12 md:text-right">
                                    <div className="inline-block bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-5 py-2 rounded-full shadow-md md:ml-auto font-medium">
                                        June 03, 2024 - May 19, 2025
                                    </div>
                                </div>
                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-indigo-500 z-10 shadow-md">
                                    <div className="h-3 w-3 bg-indigo-600 rounded-full"></div>
                                </div>
                                <div className="md:w-1/2 md:pl-12">
                                    <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-indigo-500 hover:shadow-xl transition-all duration-300 hover:border-indigo-600">
                                        <h2 className="text-2xl font-bold text-gray-900">Software Developer</h2>
                                        <h3 className="text-lg font-semibold text-indigo-600 mt-1">ZENYZE LABS</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Worked on scalable software systems using <span className="font-medium text-gray-900">Node.js</span>, <span className="font-medium text-gray-900">React</span>, and <span className="font-medium text-gray-900">SQL</span>.</p>
                                            <p>Enhanced system architecture and participated in refactoring and lifecycle improvements.</p>
                                            <p>Used <span className="font-medium text-gray-900">Git</span> and Agile for team collaboration and delivery.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {["React", "Node.js", "SQL", "Git", "Agile", "MongoDB"].map(skill => (
                                                <span key={skill} className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full border border-indigo-200">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center relative">
                                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1">
                                    <div className="bg-white rounded-xl shadow-lg p-8 border-r-4 border-slate-500 hover:shadow-xl transition-all duration-300 hover:border-slate-600">
                                        <h2 className="text-2xl font-bold text-gray-900">MERN Stack Development Intern</h2>
                                        <h3 className="text-lg font-semibold text-slate-600 mt-1">Syneffo Solution</h3>
                                        <div className="mt-4 text-gray-700 space-y-3 leading-relaxed">
                                            <p>Built full-stack apps using the MERN stack, following modern UI/UX design practices.</p>
                                            <p>Worked closely with senior devs to implement features and resolve issues.</p>
                                            <p>Developed REST APIs and integrated them into frontend components.</p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-2 justify-end">
                                            {["MongoDB", "Express.js", "React", "Node.js", "HTML", "CSS", "JavaScript"].map(skill => (
                                                <span key={skill} className="bg-slate-50 text-slate-700 text-xs font-medium px-3 py-1 rounded-full border border-slate-200">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 bg-white p-1 rounded-full border-4 border-slate-500 z-10 shadow-md">
                                    <div className="h-3 w-3 bg-slate-600 rounded-full"></div>
                                </div>
                                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 mb-6 md:mb-0">
                                    <div className="inline-block bg-gradient-to-r from-slate-600 to-slate-700 text-white px-5 py-2 rounded-full shadow-md font-medium">
                                        October 2023 - April 2024
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 text-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-12 border border-blue-200 shadow-lg">
                        <p className="text-gray-700 text-lg mb-6">Interested in my professional background?</p>
                        <a
                            href="/contact"
                            className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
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