import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface TimelineSectionProps {
  children: ReactNode;
  imageUrl?: string;
  reverse?: boolean;
  delay?: number;
}

export function TimelineSection({ children, imageUrl, reverse = false, delay = 0 }: TimelineSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
      className={`min-h-screen flex items-center justify-center px-6 py-20 ${
        reverse ? 'bg-emerald-50' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl w-full">
        <div
          className={`grid md:grid-cols-2 gap-12 items-center ${
            reverse ? 'md:grid-flow-dense' : ''
          }`}
        >
          <div className={reverse ? 'md:col-start-2' : ''}>
            {children}
          </div>
          {imageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: delay + 0.2 }}
              className={`relative h-[400px] rounded-2xl overflow-hidden shadow-2xl ${
                reverse ? 'md:col-start-1 md:row-start-1' : ''
              }`}
            >
              <img
                src={imageUrl}
                alt=""
                className="w-full h-full object-cover scale-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}