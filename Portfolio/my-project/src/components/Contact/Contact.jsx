import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import emailjs from 'emailjs-com';

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  }

  function sendEmail(e) {
    e.preventDefault();

    emailjs.sendForm('service_q388qxm', 'template_2zz523l', e.target, 'gfAkgIhxc_2S7ZzB5')
      .then((result) => {
        console.log("email send");
        console.log(result.text);
        alert("message sent")
        
        window.location.reload();
      }, (error) => {
        console.log("email not send");
        console.log(error.text);
      });
  }

  return (
    <section className="min-h-screen contact bg-gradient-to-r from-black via-purple-600 to-red-800 text-white py-12">
      <div className="container mx-auto">
        <div className="contact-header mb-8 text-center">
          <h3 id="co-title" className="text-lg font-semibold">Contact Me</h3>
          <h1 id="co-text" className="text-2xl lg:text-4xl font-bold">Reach out for a new project or to say hello</h1>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-8">
          <div className="contact-form bg-white p-6 rounded-md shadow-lg w-full md:w-1/2">
            <h3 id="form-title" className="text-lg font-semibold mb-4">Send me a message</h3>
            <form onSubmit={sendEmail}>
              <div className="form-field mb-4">
                <input name="name" type="text" id="name" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400" value={formData.name} onChange={handleChange} />
              </div>
              <div className="form-field mb-4">
                <input name="email" type="email" id="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400" value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-field mb-4">
                <input name="subject" type="text" id="subject" placeholder="Subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black" value={formData.subject} onChange={handleChange} />
              </div>
              <div className="form-field mb-4">
                <textarea name="message" id="message" placeholder="Your Message" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black" value={formData.message} onChange={handleChange} />
              </div>
              <input id="form-btn" type="submit" value="Send" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-md cursor-pointer" />
            </form>
          </div>

          <div className="contact-info bg-white p-6 rounded-md shadow-lg w-full md:w-5/12">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-black">Email Me At</h3>
              <a href="mailto:akshaysubramanian55@gmail.com" className="text-blue-500">akshaysubramanian@gmail.com</a>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Find Me On</h3>
              <div className="flex space-x-4 mt-2">
                <a href="https://in.linkedin.com/" className="text-blue-500"><FaLinkedin className="w-6 h-6" /></a>
                <a href="https://github.com/" className="text-blue-500"><FaGithub className="w-6 h-6" /></a>
                <a href="https://www.instagram.com/accounts/login/" className="text-blue-500"><FaInstagram className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;








