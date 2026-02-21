import React from 'react';
import { motion } from 'framer-motion';
import assets from "../assets/assets";

const SecureServices = () => {
  const logos = [
    { name: 'Microsoft', file: 'microsoft_logo.png' },
    { name: 'Zoom', file: 'zoom_logo.png' },
    { name: 'Rakuten', file: 'rakuten_logo.png' },
    { name: 'Coinbase', file: 'coinbase_logo.png' },
    { name: 'Airbnb', file: 'airbnb_logo.svg' },
    { name: 'Google', file: 'google_logo.svg' },
  ];

  const services = [
    {
      title: 'Advertising',
      description: 'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon: assets.ads_icon, // Updated to match your code screenshot
    },
    {
      title: 'Content marketing',
      description: 'We help you execute your plan and deliver results.',
      icon: assets.marketing_icon, // Updated to match your code screenshot
    },
    {
      title: 'Content writing',
      description: 'We help you create a marketing strategy that drives results.',
      icon: assets.content_icon, // Updated to match your code screenshot
    },
    {
      title: 'Social media',
      description: 'We help you build a strong social media presence and engage with your audience.',
      icon: assets.social_icon, // Updated to match your code screenshot
    },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="w-full bg-[#FAF9FF] dark:bg-black py-24 px-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Social Proof (Logos) */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={containerVariants}
          className="text-center mb-20 w-full"
        >
          <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mb-12">
            Trusted by Leading Companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 dark:invert">
            {logos.map((logo) => (
              <motion.img 
                variants={itemVariants}
                key={logo.name}
                src={`/src/assets/${logo.file}`}
                alt={logo.name}
                className="h-6 md:h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        </motion.div>

        {/* Decorative Divider */}
        <motion.div 
          initial={{ scale: 0 }} 
          whileInView={{ scale: 1 }} 
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="w-10 h-10 rounded-full border border-indigo-100 dark:border-zinc-800 flex items-center justify-center relative bg-white dark:bg-zinc-950">
             <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
             <div className="absolute inset-0 rounded-full border border-indigo-400 animate-ping opacity-20"></div>
          </div>
        </motion.div>

        {/* Hero-style Heading */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={itemVariants}
          className="text-center max-w-3xl mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-semibold text-[#1E2633] dark:text-white mb-6">
            How can we help?
          </h2>
          <p className="text-gray-400 dark:text-gray-500 text-lg md:text-xl font-light leading-relaxed">
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
        </motion.div>

        {/* Service Grid - Exact Design from Reference */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-10 rounded-3xl flex items-center gap-10 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group"
            >
              {/* Layered Circular Icon Container */}
              <div className="flex-shrink-0 relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center">
                {/* Outer decorative ring */}
                <div className="absolute inset-0 rounded-full bg-[#F3F5F8] dark:bg-zinc-800 opacity-60"></div>
                {/* Inner white circle */}
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-white dark:bg-zinc-900 shadow-md flex items-center justify-center">
                  <img src={service.icon} alt={service.title} className="w-8 h-8 md:w-10 md:h-10 object-contain" />
                </div>
              </div>
              
              {/* Content */}
              <div className="text-left">
                <h3 className="text-xl md:text-2xl font-semibold text-[#2D3648] dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default SecureServices;