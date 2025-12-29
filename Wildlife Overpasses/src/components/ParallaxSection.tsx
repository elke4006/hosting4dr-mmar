import { motion, useScroll, useTransform } from 'motion/react';
import { ReactNode, useRef } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  imageUrl: string;
  speed?: number;
  overlay?: boolean;
}

export function ParallaxSection({ 
  children, 
  imageUrl, 
  speed = 0.5,
  overlay = true 
}: ParallaxSectionProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <div ref={ref} className="relative min-h-screen overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 w-full h-[120%]"
        style={{ y }}
      >
        <div className="relative w-full h-full">
          <img 
            src={imageUrl} 
            alt="" 
            className="w-full h-full object-cover"
          />
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
          )}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div 
        className="relative z-10 flex items-center justify-center min-h-screen px-6 py-20"
        style={{ opacity }}
      >
        <div className="max-w-4xl">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
