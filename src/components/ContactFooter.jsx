import React from 'react';
import { motion } from 'framer-motion';
import assets from "../assets/assets";

const ContactFooter = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="w-full bg-white dark:bg-black transition-colors duration-300">
      {/* --- CONTACT SECTION --- */}
      <div className="max-w-7xl mx-auto py-24 px-6 flex flex-col items-center border-b border-gray-100 dark:border-zinc-800">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-semibold text-[#1E2633] dark:text-white mb-8">
            Reach out to us
          </h2>
          <p className="text-gray-400 dark:text-gray-500 text-xl md:text-2xl font-light max-w-3xl mx-auto leading-relaxed">
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.form 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="w-full max-w-4xl space-y-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Name Input */}
            <div className="space-y-3">
              <label className="text-lg font-medium text-[#1E2633] dark:text-white ml-1">Your name</label>
              <div className="relative flex items-center">
                <img src={assets.person_icon} alt="" className="absolute left-4 w-5 opacity-40 dark:invert" />
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-3">
              <label className="text-lg font-medium text-[#1E2633] dark:text-white ml-1">Email id</label>
              <div className="relative flex items-center">
                <img src={assets.email_icon} alt="" className="absolute left-4 w-5 opacity-40 dark:invert" />
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-3">
            <label className="text-lg font-medium text-[#1E2633] dark:text-white ml-1">Message</label>
            <textarea 
              rows="6"
              placeholder="Enter your message"
              className="w-full p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-full text-lg font-medium flex items-center gap-3 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
            >
              Submit <img src={assets.arrow_icon} alt="" className="w-4 invert" />
            </motion.button>
          </div>
        </motion.form>
      </div>

      {/* --- FOOTER SECTION --- */}
      <footer className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Left: Branding */}
          <div className="space-y-8">
            <img src={assets.logo} alt="Logo" className="h-10 dark:invert" />
            <p className="text-gray-500 dark:text-gray-400 text-xl leading-relaxed max-w-md">
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>
            {/* Nav Links */}
            <div className="flex gap-8 text-lg font-medium text-gray-600 dark:text-gray-300">
              <a href="#home" className="hover:text-indigo-600 transition-colors">Home</a>
              <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
              <a href="#work" className="hover:text-indigo-600 transition-colors">Our Work</a>
              <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact Us</a>
            </div>
          </div>

          {/* Right: Newsletter */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#1E2633] dark:text-white">Subscribe to our newsletter</h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              The latest news, articles, and resources, sent to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl border border-gray-100 dark:border-zinc-800 dark:bg-zinc-900 focus:outline-none"
              />
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-indigo-700 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-gray-100 dark:border-zinc-800 flex flex-col md:row justify-between items-center gap-6 text-gray-400">
          <p>© 2025 GreatStack - All Right Reserved.</p>
          <div className="flex gap-6">
            <img src={assets.facebook_icon} alt="" className="w-6 opacity-40 hover:opacity-100 cursor-pointer dark:invert transition-opacity" />
            <img src={assets.twitter_icon} alt="" className="w-6 opacity-40 hover:opacity-100 cursor-pointer dark:invert transition-opacity" />
            <img src={assets.instagram_icon} alt="" className="w-6 opacity-40 hover:opacity-100 cursor-pointer dark:invert transition-opacity" />
            <img src={assets.linkedin_icon} alt="" className="w-6 opacity-40 hover:opacity-100 cursor-pointer dark:invert transition-opacity" />
          </div>
        </div>
      </footer>
    </section>
  );
};

export default ContactFooter;