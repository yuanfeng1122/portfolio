'use client';

import { motion } from 'framer-motion';

interface SkillCategory {
  category: string;
  skills: string[];
  color: string;
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      category: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Backend',
      skills: ['ASP.NET MVC', 'ASP.NET Web Forms', 'Flask', 'C#'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      category: 'Database',
      skills: ['SQL Server', 'PostgreSQL', 'MySQL'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'AI & Automation',
      skills: ['Hugging Face', 'Machine Learning', 'Selenium', 'Hangfire'],
      color: 'from-orange-500 to-red-500'
    },
    {
      category: 'Tools',
      skills: ['Git', 'GitHub', 'Agile', 'Software Testing'],
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-slate-600 transition-all"
            >
              <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
