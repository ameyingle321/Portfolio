import { motion, useScroll, useTransform } from "framer-motion";
import Button from "./Button";
import Particles from "./Particles";

const Hero = () => {
  const { scrollY } = useScroll();

  const particleOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Particle Background */}
      <Particles opacity={particleOpacity} />

      {/* Animated Background Elements */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            y: [-10, 10, -10],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [10, -10, 10],
            scale: [1.05, 1, 1.05],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [-5, 5, -5],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
        />
      </motion.div>

      {/* Glowing Horizon */}
      <motion.div
        style={{ y: bgY }}
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
      >
        <motion.div
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.03, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-full"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(124, 58, 237, 0.3) 0%, rgba(236, 72, 153, 0.15) 30%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary">
            Available for work
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Hi, I'm{" "}
          <span className="gradient-text">Amey Rajendra Ingle</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto"
        >
          Full Stack Developer | AI-Assisted Web Builder
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-400 mb-10 max-w-xl mx-auto"
        >
          Building Modern Web Applications with AI & Creativity - Turning Ideas into Scalable Digital Products
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="#projects" onClick={(e) => {
            e.preventDefault();
            document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
          }}>
            View My Work
          </Button>
          <Button variant="secondary" href="#contact" onClick={(e) => {
            e.preventDefault();
            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
          }}>
            Get In Touch
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 animate-bounce"
        >
          <svg
            className="w-6 h-6 mx-auto text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
