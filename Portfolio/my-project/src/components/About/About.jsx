import React from "react";
import Navbar from "../Navbar/Navbar";
import Akshay from './Images/akshay.jpg';
import { Link } from 'react-router-dom';
import Html from './Images/Html.png';
import Css from './Images/Css.jpeg';
import Js from './Images/Js.png';
import Reactlogo from './Images/React.png';
import Nodelogo from './Images/Node.png';
import Mongologo from './Images/Mongodb.png'
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import 'animate.css/animate.min.css';

function About() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between h-full">
                <div className="lg:mr-20">
                    <div className="lg:hidden mb-6 text-center animate__animated animate__fadeInLeft">
                        <img src={Akshay} alt="Akshaypic" className="h-48 w-48 mx-auto rounded-full" />
                    </div>
                    <div className="hidden lg:block animate__animated animate__fadeInLeft">
                        <img src={Akshay} alt="Akshaypic" className="h-106 w-96 mt-10 mx-auto rounded-full" /> {/* Change here */}
                    </div>


                </div>


                <div className="text-white lg:w-1/2 ">
                    <h1 className="text-6xl lg:text-4xl  mb-4 text-white animate__animated animate__fadeInLeft">Hello I'm <b className="text-white">Akshay Subramanian</b>  </h1>
                    <p className="text-lg lg:text-2xl animate__animated animate__fadeInLeft animate__delay-1s text-white font-bold">I AM A FULL STACK WEB DEVELOPER</p>

                    <div className="flex justify-center lg:justify-start animate__animated animate__fadeInLeft animate__delay-2s">
                        <div className="flex mt-4 ">
                            <a href="https://in.linkedin.com/" className="text-blue-500 mr-4"><FaLinkedin className="w-10 h-10" /></a>
                            <a href="https://github.com/" className="text-blue-500 mr-4"><FaGithub className="w-10 h-10" /></a>
                            <a href="https://www.instagram.com/accounts/login/" className="text-blue-500"><FaInstagram className="w-10 h-10" /></a>
                        </div>
                    </div>

                    <div className="text-center lg:text-left mt-8 animate__animated animate__fadeInLeft animate__delay-3s">
                        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start">
                            <button className="bg-white text-purple-800 font-bold py-2 px-4 rounded mt-4 lg:mt-0 lg:mr-4">
                                Download Resume
                            </button>
                            <Link to='/contact'>
                                <button className="bg-white  text-purple-800 font-bold py-2 px-4 rounded mt-4 lg:mt-0">
                                    Hire Me
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* <div className="flex justify-center">
                <div className="text-center mt-10 lg:mt-40 p-8 border border-gray-300 rounded-lg max-w-screen-lg w-full lg:ml-30">
                    <h1 className="text-white mb-4 font-bold text-4xl">Skills</h1>

                    <div className="flex flex-wrap justify-around items-center gap-8">
                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Html} alt="HTML Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">HTML</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Css} alt="CSS Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">CSS</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Js} alt="Js Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">JavaScript</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Reactlogo} alt="React Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">Reactjs</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Nodelogo} alt="Node Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">Nodejs</p>
                        </div>

                        <div className="max-w-xs mb-6 lg:mb-0 flex flex-col items-center">
                            <img src={Mongologo} alt="Mongo Logo" className="w-20 h-20 mb-2 rounded-full" />
                            <p className="text-white text-lg">MongoDB</p>

                            bg-gradient-to-r from-gray-800 via-gray-600 to-black
                        </div>
                    </div>
                </div>
            </div> */}





        </div>
    );
}

export default About;









