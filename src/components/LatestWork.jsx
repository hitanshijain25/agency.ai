import React from 'react';
import { motion } from 'framer-motion';
import assets, { teamData } from "../assets/assets"; 

const LatestWork = () => {
  const projects = [
    {
      title: 'Mobile app marketing',
      image: assets.work_mobile_app, 
      bgColor: 'bg-[#DEE7F0]'
    },
    {
      title: 'Dashboard management',
      image: assets.work_dashboard_management, 
      bgColor: 'bg-[#C6DBFF]'
    },
    {
      title: 'Fitness app promotion',
      image: assets.work_fitness_app, 
      bgColor: 'bg-[#DEE7F0]'
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1, 
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" }
    })
  };

  return (
    <section className="w-full bg-white dark:bg-black py-24 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* --- LATEST WORK SECTION --- */}
        <div className="flex flex-col items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-semibold text-[#2D3648] dark:text-white mb-6">
              Our latest work
            </h2>
            <p className="text-gray-400 dark:text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto">
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
            {projects.map((project, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="group">
                <div className={`${project.bgColor} rounded-[2.5rem] p-10 mb-6 transition-all duration-500 hover:shadow-2xl`}>
                  <img src={project.image} alt={project.title} className="w-full h-auto object-contain rounded-2xl shadow-lg" />
                </div>
                <h3 className="text-2xl font-medium text-[#2D3648] dark:text-gray-200 px-2">{project.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- MEET THE TEAM SECTION --- */}
        <div className="flex flex-col items-center">
          <div className="mb-14 flex justify-center">
            <div className="w-10 h-10 rounded-full border border-indigo-100 flex items-center justify-center relative bg-[#FAF9FF]">
               <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
               <div className="absolute inset-0 rounded-full border border-indigo-400 animate-ping opacity-20"></div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-7xl font-semibold text-[#1E2633] dark:text-white mb-8">
              Meet the team
            </h2>
            <p className="text-gray-400 dark:text-gray-500 text-xl md:text-2xl font-light max-w-3xl mx-auto">
              A passionate team of digital experts dedicated to your brand's success.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          >
            
            {teamData.map((member, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl flex items-center gap-5 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-white dark:border-zinc-700 bg-gray-50">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-[#1E2633] dark:text-white leading-tight">{member.name}</h3>
                  <p className="text-gray-400 dark:text-gray-500 text-sm md:text-base font-light mt-1">{member.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default LatestWork;