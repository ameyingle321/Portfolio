import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SectionWrapper from "./SectionWrapper";
import SkillBadge from "./SkillBadge";
import { skills } from "../data/skills";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.3 } },
};

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.05 });

  const categories = [
    { key: "frontend", title: "Frontend", icon: "🎨" },
    { key: "backend", title: "Backend", icon: "⚙️" },
    { key: "tools", title: "Tools & DevOps", icon: "🛠️" },
  ];

  return (
    <SectionWrapper id="skills" className="bg-dark-light/50">
      <motion.div
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? "visible" : "exit"}
      >
        <motion.div variants={childVariants} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="space-y-10">
          {categories.map((category) => (
            <motion.div key={category.key} variants={childVariants}>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <span>{category.icon}</span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills[category.key].map((skill, index) => (
                  <SkillBadge
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default Skills;
