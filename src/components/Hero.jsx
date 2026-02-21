import React from "react";
import { motion } from "framer-motion"; // Added for animations
import assets from "../assets/assets";

const Hero = () => {

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="relative pt-28 pb-16 px-6 sm:px-12 lg:px-20 overflow-hidden">
      
      {/* Background Gradient Glow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/30 blur-[120px] rounded-full pointer-events-none"
      ></motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-7xl mx-auto text-center"
      >

        {/* Trusted Badge */}
        <motion.div 
          variants={fadeInUp}
          className="flex items-center justify-center gap-3 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-full w-fit mx-auto mb-8 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md"
        >
          <img
            src={assets.group_profile}
            alt="profiles"
            className="h-8"
          />
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Trusted by 10k+ people
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h1 
          variants={fadeInUp}
          className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-gray-800 dark:text-white leading-tight"
        >
          Turning imagination <br />
          into{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
            digital
          </span>{" "}
          impact.
        </motion.h1>

        {/* Description */}
        <motion.p 
          variants={fadeInUp}
          className="mt-6 text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Creating meaningful connections and turning big ideas into
          interactive digital experiences.
        </motion.p>

        {/* Hero Image */}
        <motion.div 
          variants={fadeInUp}
          whileHover={{ scale: 1.02 }} // Minimal interactive hover
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mt-14"
        >
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src={assets.hero_img}
            alt="hero"
            className="rounded-3xl shadow-xl mx-auto cursor-pointer"
          />
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;