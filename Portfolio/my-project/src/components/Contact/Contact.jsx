import React from "react";
import email from './images/email.png'
import insta from './images/insta.png'
import linkedin from './images/linkedin.png'
import phone from './images/phone.png'

function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center">
            <img src={phone} alt="Phone Icon" className="w-8 h-8 mr-4" />
            <h6 className="text-lg">8606570103</h6>
          </div>
          <div className="flex items-center">
            <img src={email} alt="Email Icon" className="w-8 h-8 mr-4" />
            <h6 className="text-lg">akshaysubramanian55@gmail.com</h6>
          </div>
          <div className="flex items-center">
            <img src={linkedin} alt="LinkedIn Icon" className="w-8 h-8 mr-4" />
            <h6 className="text-lg">Your LinkedIn Profile</h6>
          </div>
          <div className="flex items-center">
            <img src={insta} alt="Instagram Icon" className="w-8 h-8 mr-4" />
            <h6 className="text-lg">Your Instagram Profile</h6>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;


