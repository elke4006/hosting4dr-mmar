import { motion } from 'motion/react';

interface TimelineDotProps {
  delay?: number;
}

export function TimelineDot({ delay = 0 }: TimelineDotProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-emerald-600 rounded-full shadow-lg"
    >
      <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75" />
    </motion.div>
  );
}
