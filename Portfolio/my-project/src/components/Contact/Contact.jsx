import React from "react";
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

function Contact() {
  return (
    <section className="  min-h-screen contact bg-gradient-to-r from-black via-purple-600 to-red-800 text-white py-12">
      <div className="container mx-auto">
        <div className="contact-header mb-8 text-center">
          <h3 id="co-title" className="text-lg font-semibold">Contact Me</h3>
          <h1 id="co-text" className="text-2xl lg:text-4xl font-bold">Reach out for a new project or to say hello</h1>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-8">
          <div className="contact-form bg-white p-6 rounded-md shadow-lg w-full md:w-1/2">
            <h3 id="form-title" className="text-lg font-semibold mb-4">Send me a message</h3>
            <form action="mailto:npeel3497@gmail.com" method="post" encType="text/plain">
              <div className="form-field mb-4">
                <input name="name" type="text" id="name" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400"></input>
              </div>
              <div className="form-field mb-4">
                <input name="email" type="email" id="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400"></input>
              </div>
              <div className="form-field mb-4">
                <input name="subject" type="text" id="subject" placeholder="Subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400"></input>
              </div>
              <div className="form-field mb-4">
                <textarea name="message" id="message" placeholder="Your Message" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400"></textarea>
              </div>
              <input id="form-btn" type="submit" value="Send" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-md cursor-pointer"></input>
            </form>
          </div>
          
          <div className="contact-info bg-white p-6 rounded-md shadow-lg w-full md:w-5/12">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-black">Email Me At</h3>
              <a href="mailto:npeel3497@gmail.com" className="text-blue-500">akshaysubramanian@gmail.com</a>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Find Me On</h3>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="text-blue-500"><FaLinkedin className="w-6 h-6" /></a>
                <a href="#" className="text-blue-500"><FaGithub className="w-6 h-6" /></a>
                <a href="#" className="text-blue-500"><FaInstagram className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;







