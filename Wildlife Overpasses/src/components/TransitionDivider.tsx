import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface TransitionDividerProps {
  variant?: 'wave' | 'diagonal' | 'curve' | 'dots';
  color?: string;
  height?: number;
}

export function TransitionDivider({ 
  variant = 'wave', 
  color = '#10b981',
  height = 100 
}: TransitionDividerProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const variants = {
    wave: `M0,${height/2} Q${150},${height*0.2} ${300},${height/2} T${600},${height/2} T${900},${height/2} T${1200},${height/2} T${1500},${height/2} T${1800},${height/2}`,
    diagonal: `M0,${height} L${1800},0`,
    curve: `M0,${height} Q${450},${height*0.3} ${900},${height} T${1800},${height}`,
    dots: '' // Will render dots instead
  };

  if (variant === 'dots') {
    return (
      <motion.div 
        ref={ref}
        style={{ opacity }}
        className="py-8 flex justify-center gap-3"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div 
      ref={ref}
      style={{ opacity }}
      className="relative overflow-hidden"
    >
      <svg 
        width="100%" 
        height={height} 
        viewBox={`0 0 1800 ${height}`}
        preserveAspectRatio="none"
        className="w-full"
      >
        <motion.path
          d={variants[variant]}
          stroke={color}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </motion.div>
  );
}
