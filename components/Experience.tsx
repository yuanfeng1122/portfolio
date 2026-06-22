'use client';

import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: 'Sunway Integrated Properties',
      role: 'Web Developer Intern',
      items: [
        'ASP.NET MVC Development',
        'SQL Stored Procedures',
        'Hangfire Automation',
        'Selenium Automation',
        'Enterprise Systems'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
          Experience Timeline
        </motion.h2>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-700" />
          
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative pl-24 pb-12 last:pb-0"
            >
              <div className="absolute left-5 top-0 w-6 h-6 bg-blue-500 rounded-full border-4 border-slate-900" />
              
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {exp.company}
                </h3>
                <p className="text-gray-400 text-lg mb-4 font-medium">
                  {exp.role}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
