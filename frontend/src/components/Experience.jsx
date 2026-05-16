import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionWrapper from "./SectionWrapper";
import ExperienceCard from "./ExperienceCard";
import { experience } from "../data/experience";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const childVariants = {
  hidden: { opacity: 0, x: -30, scale: 0.97 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
  exit: { opacity: 0, x: 20, scale: 0.97, transition: { duration: 0.3 } },
};

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.05 });

  return (
    <SectionWrapper id="experience" className="bg-dark-light/50">
      <motion.div
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? "visible" : "exit"}
      >
        <motion.div variants={childVariants} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            My professional journey and educational background
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experience.map((exp) => (
            <motion.div key={exp.id} variants={childVariants}>
              <ExperienceCard experience={exp} index={0} isLast={false} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default Experience;
