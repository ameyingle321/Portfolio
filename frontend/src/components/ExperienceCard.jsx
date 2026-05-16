import { motion } from "framer-motion";

const ExperienceCard = ({ experience, index, isLast }) => {
  const isWork = experience.type === "work";

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative pl-8 pb-8 group"
    >
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-secondary" />
      )}

      {/* Timeline Dot */}
      <div
        className={`absolute left-0 top-0 w-3 h-3 rounded-full -translate-x-1/2 ${
          isWork ? "bg-primary" : "bg-secondary"
        } ring-4 ring-dark`}
      />

      {/* Content */}
      <div className="glass rounded-xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-lg font-semibold text-white">
              {experience.role}
            </h3>
            <p className="text-primary font-medium">{experience.company}</p>
          </div>
          <span className="text-sm text-gray-400 whitespace-nowrap">
            {experience.period}
          </span>
        </div>
        <p className="text-gray-400 text-sm">{experience.description}</p>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
