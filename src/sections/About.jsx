import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const About = () => {
  const items = [
    {
      id: 1,
      icon: <FaGraduationCap size={30} className="text-cyan-400" />,
      title: "Education",
      description: (
        <div className="flex flex-col gap-4 text-left mt-2">
            <div className="relative pl-4 border-l-2 border-cyan-500/30">
                <h4 className="text-white font-bold text-lg">B.Tech in Computer Engineering</h4>
                <p className="text-cyan-400 font-medium">SAKEC, University of Mumbai</p>
                <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500">2022 - 2026</span>
                    <span className="text-sm font-semibold text-white bg-slate-700 px-2 py-0.5 rounded">CGPA: 8.56</span>
                </div>
            </div>
            <div className="relative pl-4 border-l-2 border-purple-500/30">
                <h4 className="text-white font-bold text-lg">AISSCE</h4>
                <p className="text-purple-400 font-medium">D.A.V. International School, Kharghar</p>
                <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500">2021 - 2022</span>
                    <span className="text-sm font-semibold text-white bg-slate-700 px-2 py-0.5 rounded">87.2%</span>
                </div>
            </div>
        </div>
      )
    }
  ];

  return (
    <section id="about" className="min-h-screen bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full mb-8"></div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed mb-12"
          >
            I am a Machine Learning Engineer focused on applied deep learning and time-series ML. I build end-to-end predictive systems, from data preparation and model evaluation to APIs and usable applications.
            <br /><br />
            My work spans space-weather forecasting, satellite-based crop harvest prediction, and full-stack machine learning products.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-2xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
            >
              <div className="bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto border border-slate-700">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white text-center mb-4">{item.title}</h3>
              <div className="text-gray-400 text-center leading-relaxed">
                {item.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
