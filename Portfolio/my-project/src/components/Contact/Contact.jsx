import React, { useState } from "react";
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import emailjs from 'emailjs-com';
import Swal from 'sweetalert2';
import Navbar from "../Navbar/Navbar";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    // Debugging log to see the changes
    console.log("Field changed:", name, value);

    // Correctly update state without mutation
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  }

  function sendEmail(e) {
    e.preventDefault();

    // Form validation to ensure all fields are filled out
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      Swal.fire({
        icon: 'error',
        title: 'Oops!',
        text: 'All fields are required.'
      });
      return;
    }

    setIsSubmitting(true);

    // Use formData to send the email
    emailjs.send('service_q388qxm', 'template_2zz523l', {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    }, 'gfAkgIhxc_2S7ZzB5')
      .then((result) => {
        console.log("Email sent successfully:", result.text);
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Message sent successfully.'
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
        setIsSubmitting(false);
      }, (error) => {
        console.log("Failed to send email:", error.text);
        Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: 'Failed to send the message, please try again later.'
        });
        setIsSubmitting(false);
      });
  }

  return (
    <div>
      <Navbar />
      <section className="min-h-screen contact bg-black text-white py-12">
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
                  <label htmlFor="name" className="text-black">Your Name</label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    placeholder="Your Name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-4">
                  <label htmlFor="email" className="text-black">Your Email</label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-4">
                  <label htmlFor="subject" className="text-black">Subject</label>
                  <input
                    name="subject"
                    type="text"
                    id="subject"
                    placeholder="Subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-field mb-4">
                  <label htmlFor="message" className="text-black">Your Message</label>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-400 text-black"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <input
                  id="form-btn"
                  type="submit"
                  value={isSubmitting ? "Sending..." : "Send"}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-md cursor-pointer"
                  disabled={isSubmitting}
                />
              </form>
            </div>

            <div className="contact-info bg-white p-6 rounded-md shadow-lg w-full md:w-5/12">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-black">Email Me At</h3>
                <a href="mailto:akshaysubramanian55@gmail.com" className="text-blue-500">akshaysubramanian@gmail.com</a>
              </div>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-black">Call Me At</h3>
                <p className="text-blue-500">+91-8606570103</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Find Me On</h3>
                <div className="flex space-x-4 mt-2">
                  <a
                    href="https://www.linkedin.com/in/akshay-subramanian"
                    className="text-blue-500"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="https://github.com/Akshaysubramanian55"
                    className="text-blue-500"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
