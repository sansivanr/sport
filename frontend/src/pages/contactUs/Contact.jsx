import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import "./Contact.css";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";

function Contact({ userProfile , handleLogout}) {
  const form = useRef();
  const [message, setMessage] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_tqsxd84', 
        'template_qea3tlx',
        form.current,
        'g8AAzk7gt-qfmqoD_' 
      )
      .then(
        (result) => {
          setMessage('Message sent successfully!');
          e.target.reset();
          console.log('SUCCESS!', result.text);
        },
        (error) => {
          setMessage('Failed to send message, please try again.');
          console.log('FAILED...', error.text);
        }
      );
  };

  return (
    <>
      <div>
      <Navbar userProfile={userProfile} handleLogout={handleLogout}/>
      </div>
      <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-500 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 p-8 bg-white shadow-lg rounded-lg">
          <div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              Contact Us
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              We’d love to hear from you!
            </p>
          </div>

          <form ref={form} onSubmit={sendEmail} className="mt-8 space-y-6">
            <div className="rounded-md shadow-sm space-y-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <label htmlFor="from_name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="from_name"
                  name="from_name" 
                  type="text"
                  required
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your Name"
                />
              </motion.div>

              {/* <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <label htmlFor="to_name" className="sr-only">
                  Recipient's Name
                </label>
                <input
                  id="to_name"
                  name="to_name" // Corresponds to {{to_name}} in your template
                  type="text"
                  required
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Recipient's Name"
                />
              </motion.div> */}

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <label htmlFor="email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email" // Corresponds to sender's email
                  type="email"
                  required
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your Email"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <label htmlFor="message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message" // Corresponds to {{message}} in your template
                  rows="4"
                  required
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Your Message"
                />
              </motion.div>
            </div>

            <motion.div
              className="text-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                type="submit"
                className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-bold rounded-md shadow-lg focus:outline-none"
              
              >
                Send Message
              </button>
            </motion.div>
          </form>
          {message && <p className="text-center text-sm text-gray-600 mt-4">{message}</p>}
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}

export default Contact;