import React from "react";
import Navbar from "../Navbar/Navbar";
import Akshay from './Images/akshay.jpeg';
import 'animate.css/animate.min.css';

function About() {
    return (
        <div className="min-h-screen bg-gradient-to-r from-black via-purple-600 to-red-800">
            <Navbar />

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between h-full">
                <div className="lg:mr-20">
                    <div className="lg:hidden mb-6 text-center">
                        <img src={Akshay} alt="Akshaypic" className="h-48 w-48 rounded-lg shadow-lg border-4 border-white mx-auto" />
                    </div>
                    <div className="hidden lg:block">
                        <img src={Akshay} alt="Akshaypic" className="h-96 w-96 rounded-lg shadow-lg border-4 border-white" />
                    </div>
                </div>

                <div className="text-white lg:w-1/2">
                    <h1 className="text-3xl lg:text-4xl font-bold mb-4">Hello, I am Akshay Subramanian</h1>
                    <p className="text-lg lg:text-xl animate__animated animate__fadeIn animate__infinite">I AM A FULL STACK WEB DEVELOPER</p>
                   
                </div>
            </div>
        </div>
    );
}

export default About;




