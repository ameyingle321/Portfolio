import { motion } from "framer-motion";

const SkillBadge = ({ name, icon, index }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -5 }}
      className="glass rounded-xl px-4 py-3 flex items-center gap-2 hover:shadow-lg hover:shadow-primary/10 cursor-default"
    >
      <span className="text-lg">{icon}</span>
      <span className="text-sm font-medium text-gray-200">{name}</span>
    </motion.div>
  );
};

export default SkillBadge;
