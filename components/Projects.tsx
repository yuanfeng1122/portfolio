'use client';

import { motion } from 'framer-motion';

interface Project {
  title: string;
  tech: string[];
  description: string;
  highlights: string[];
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'AI Customer Sentiment Analysis Platform',
      tech: ['React', 'Flask', 'PostgreSQL', 'Hugging Face', 'SVM', 'Selenium'],
      description: 'Developed a full-stack AI application that collects Google Maps reviews, performs sentiment analysis using machine learning models and visualizes business insights.',
      highlights: ['Full Stack', 'AI Integration', 'Web Scraping', 'Machine Learning']
    },
    {
      title: 'Sports Direct E-Commerce System',
      tech: ['ASP.NET Web Forms', 'C#', 'SQL Server'],
      description: 'Developed an e-commerce platform with authentication, shopping cart, checkout workflow and admin management.',
      highlights: ['Full CRUD', 'Authentication', 'Database Design']
    },
    {
      title: 'Employee Attrition Prediction System',
      tech: ['Python', 'Machine Learning', 'Streamlit'],
      description: 'Built a machine learning application to predict employee attrition using data preprocessing, visualization and classification models.',
      highlights: ['Data Science', 'Predictive Analytics', 'Streamlit Dashboard']
    },
    {
      title: 'Enterprise Business Automation',
      tech: ['ASP.NET MVC', 'SQL Server', 'Hangfire', 'Selenium'],
      description: 'Developed enterprise automation workflows during internship including scheduled exports, automated data persistence and database optimization.',
      highlights: ['Enterprise System', 'Automation', 'Background Jobs']
    }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold mb-16 text-center"
        >
          Featured Projects
        </motion.h2>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-slate-600 transition-all"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.highlights.map((highlight, hIdx) => (
                  <span
                    key={hIdx}
                    className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium"
                  >
                    {highlight}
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

export default Projects;
