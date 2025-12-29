import { motion } from 'motion/react';

interface SDGBadgeProps {
  number: number;
  title: string;
  color: string;
  delay?: number;
}

export function SDGBadge({ number, title, color, delay = 0 }: SDGBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="inline-block"
    >
      <div
        className="flex items-center gap-3 px-6 py-3 rounded-full shadow-lg"
        style={{ backgroundColor: color }}
      >
        <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full">
          <span className="text-black">{number}</span>
        </div>
        <span className="text-white">{title}</span>
      </div>
    </motion.div>
  );
}
