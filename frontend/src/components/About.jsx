import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionWrapper from "./SectionWrapper";

const AnimatedCounter = ({ value, label, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const [count, setCount] = useState(0);

  const num = parseInt(value, 10);
  const suffix = value.replace(/[\d]/g, "");

  useEffect(() => {
    if (!inView) return;

    const timer = setTimeout(() => {
      const duration = 1500;
      const steps = 30;
      const increment = num / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= num) {
          setCount(num);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className="text-center p-4 rounded-lg glass cursor-default hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300"
    >
      <div className="text-2xl font-bold gradient-text">
        {isNaN(num) ? value : `${count}${suffix}`}
      </div>
      <div className="text-xs text-gray-400 mt-1">{label}</div>
    </motion.div>
  );
};

const About = () => {
  const stats = [
    { label: "Year", value: "3rd Year" },
    { label: "Projects Built", value: "4+" },
    { label: "Technologies", value: "15+" },
    { label: "Location", value: "Pune" },
  ];

  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl overflow-hidden glass">
            <img
              src="/profile.jpg"
              alt="Amey Ingle"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/20 rounded-full blur-xl" />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="space-y-4 text-gray-300">
            <p>
              Passionate 3rd Year B.Tech CSE student at MIT ADT University with strong skills in full-stack web development, Python programming, and AI-assisted application development. Experienced in building modern responsive websites using React, Node.js, MongoDB, Supabase, and deployment platforms like Vercel, Netlify, and Render.
            </p>
            <p>
              Skilled in Python, JavaScript, React.js, Node.js, MongoDB, Supabase, SQL, and modern web technologies. Proficient with tools like Git & GitHub, Figma, Canva, and AI-assisted development workflows.
            </p>
            <p>
              Enthusiastic about solving real-world problems through scalable and user-friendly software solutions. Built multiple real-world projects including Lost & Found Platform, Wallpaper Download Website, Expense Tracker, and this Portfolio Website.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {stats.map((stat, index) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                label={stat.label}
                delay={index * 150}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default About;
