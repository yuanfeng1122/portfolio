'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);
  const [speed, setSpeed] = useState(150);

  const titles = [
    'Software Engineer',
    'Full Stack Developer',
    'AI Enthusiast'
  ];

  useEffect(() => {
    const type = () => {
      const currentText = titles[index];

      setText(
        isDeleting 
          ? currentText.substring(0, text.length - 1) 
          : currentText.substring(0, text.length + 1)
      );

      setSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === currentText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % titles.length);
      }
    };

    const timer = setTimeout(type, speed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-aurora" 
             style={{ backgroundPosition: '0% 0%, 100% 0%', backgroundSize: '400% 400%' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-aurora" 
             style={{ backgroundPosition: '0% 0%, 100% 0%', backgroundSize: '400% 400%', animationDelay: '-20s' }} />
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-aurora" 
             style={{ backgroundPosition: '0% 0%, 100% 0%', backgroundSize: '400% 400%', animationDelay: '-40s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-1">
            <img src="/Passport_Size_picture.jpeg" alt="Profile Photo" className="w-full h-full rounded-full object-cover" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Siew Yuan Feng
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-300">
            {text}
            <span className="animate-pulse">|</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Software Engineering graduate with experience in ASP.NET, React, Python, SQL Server, AI Integration and Automation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#projects" className="px-8 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-gray-200 transition-all hover:scale-105">
            View Projects
          </a>
          <a href="/SiewYuanFeng_Resume.pdf" download className="px-8 py-3 border border-slate-600 text-white rounded-lg font-semibold hover:border-white hover:bg-white/10 transition-all hover:scale-105">
            Download Resume
          </a>
          <a href="#contact" className="px-8 py-3 border border-slate-600 text-white rounded-lg font-semibold hover:border-white hover:bg-white/10 transition-all hover:scale-105">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
