import React, { useState, useEffect } from "react";
import Navbar from "../Navbar/Navbar";
import { Link } from 'react-router-dom';
import Akshay from './Images/akshay.jpg';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import 'animate.css/animate.min.css';
import Resumepdf from './Images/AkshaySubramanianresume.pdf'

function About() {

    const [linkedinUsername, setLinkedinUsername] = useState("akshay-subramanian");
    const downloadResume = () => {
        window.open(Resumepdf, '_blank');
    };


    const [score, setScore] = useState(0);
    const [showGame, setShowGame] = useState(true);
    const [position, setPosition] = useState({ x: 50, y: 50 });

    useEffect(() => {
        let timer;
        if (showGame) {
            timer = setTimeout(() => {
                setShowGame(false);
            }, 5000); // 5 seconds
        }
        return () => clearTimeout(timer);
    }, [showGame]);

    const handleMouseMove = () => {
        if (showGame) {
            const newX = Math.random() * 90; // Generate a random x coordinate
            const newY = Math.random() * 90; // Generate a random y coordinate
            setPosition({ x: newX, y: newY });
        }
    };

    const handleClick = () => {
        if (showGame) {
            setScore(score + 1);
            const newX = Math.random() * 90; // Generate a random x coordinate
            const newY = Math.random() * 90; // Generate a random y coordinate
            setPosition({ x: newX, y: newY });
        }
    };



    return (
        <div className="min-h-screen bg-black" onMouseMove={handleMouseMove} onClick={handleClick}>
            <Navbar />

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between h-full">
                <div className="lg:mr-20">
                    <div className="lg:hidden mb-6 text-center animate__animated animate__fadeInLeft">
                        <img src={Akshay} alt="Akshaypic" className="h-48 w-48 mx-auto rounded-full" />
                    </div>
                    <div className="hidden lg:block animate__animated animate__fadeInLeft">
                        <img src={Akshay} alt="Akshaypic" className="h-106 w-96 mt-10 mx-auto rounded-full" />
                    </div>
                </div>

                <div className="text-white lg:w-1/2">
                    <h1 className="text-6xl lg:text-4xl mb-4 text-white animate__animated animate__fadeInLeft">Hello I'm <b className="text-white">Akshay Subramanian</b></h1>
                    <p className="text-lg lg:text-2xl animate__animated animate__fadeInLeft animate__delay-1s text-white font-bold">I AM A FULL STACK WEB DEVELOPER</p>

                    <div className="flex justify-center lg:justify-start animate__animated animate__fadeInLeft animate__delay-2s">
                        <div className="flex mt-4">
                            <a
                                href={`https://www.linkedin.com/in/${linkedinUsername}`}
                                className="text-blue-500 mr-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaLinkedin className="w-10 h-10" />
                            </a>
                            <a
                                href="https://github.com/Akshaysubramanian55"
                                className="text-blue-500 mr-4"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub className="w-10 h-10" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="text-white mt-10 animate__animated animate__fadeInUp animate__delay-3s">I'm a budding MERN stack developer who loves to create engaging online content. My passion for creating user-centered applications and finding solutions to practical issues led me to pursue a career in web development. I enjoy challenges and I'm excited to bring my energy and expertise to innovative initiatives. Together, let's work to develop effective answers!</p>
                    </div>

                    <div className="text-center lg:text-left mt-8 animate__animated animate__fadeInLeft animate__delay-3s">
                        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start">
                            <button className="bg-white text-purple-800 font-bold py-2 px-4 rounded mt-4 lg:mt-0 lg:mr-4" onClick={downloadResume}>
                                Download Resume
                            </button>

                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center">
                <div className="text-center mt-10 lg:mt-40 p-8 rounded-lg max-w-screen-lg w-full lg:ml-30 animate__animated animate__fadeInLeft animate__delay-4s">
                    <h1 className="text-white mb-4 font-bold text-4xl">Skills</h1>

                    <div className="flex flex-wrap justify-around items-center gap-8">
                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaHtml5 className="w-20 h-20 mb-2 text-red-500" />
                            <p className="text-white text-lg">HTML</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaCss3Alt className="w-20 h-20 mb-2 text-blue-500" />
                            <p className="text-white text-lg">CSS</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaJs className="w-20 h-20 mb-2 text-yellow-500" />
                            <p className="text-white text-lg">JavaScript</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaReact className="w-20 h-20 mb-2 text-blue-300" />
                            <p className="text-white text-lg">Reactjs</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaNodeJs className="w-20 h-20 mb-2 text-green-500" />
                            <p className="text-white text-lg">Nodejs</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaDatabase className="w-20 h-20 mb-2 text-green-500" />
                            <p className="text-white text-lg">MongoDB</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <FaDatabase className="w-20 h-20 mb-2 text-blue-600" /> {/* You can change the icon if needed */}
                            <p className="text-white text-lg">SQL</p>
                        </div>
                    </div>
                </div>

            </div>

            {showGame && (
                <div className="fixed bottom-10 right-10">
                    <div className="text-white text-lg font-bold">Catch Me! Score: {score}</div>
                    <div className="absolute top-0 left-0 w-16 h-16 text-4xl text-center flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-red-500 hover:animate-bounce cursor-pointer" style={{ left: `${position.x}%`, top: `${position.y}%` }}>🎯</div>
                </div>
            )}
        </div>
    );
}

export default About;










