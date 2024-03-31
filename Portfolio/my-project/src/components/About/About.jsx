import React from "react";
import Navbar from "../Navbar/Navbar";
import Akshay from './Images/akshay.jpeg';

function About() {
    return (
        <div>
            <Navbar />

            <div className=" bg-gray-800 py-16 px-4 lg:px-0">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between">
                    <div className="lg:mr-20">
                        <div className="lg:hidden mb-6 text-center">
                            <img src={Akshay} alt="Akshaypic" className="h-48 w-48 rounded-lg shadow-lg  border-4 border-white mx-auto" />
                        </div>
                        <div className="hidden lg:block">
                         <img src={Akshay} alt="Akshaypic" className="h-96 w-96 rounded-lg shadow-lg  border-4 border-white" />
                        </div>
                    </div>

                    <div className="text-white lg:w-1/2">
                        <h1 className="text-3xl lg:text-4xl font-bold mb-4"> Hello, I am Akshay Subramanian</h1>
                        <p className="text-lg lg:text-xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed pulvi bibendum tincidunt. Sed vel urna vel nibh molestie tempor. Quisque nec tellus et nisi tempor vehicula. Nullam lobortis erat sed orci lacinia varius.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;




