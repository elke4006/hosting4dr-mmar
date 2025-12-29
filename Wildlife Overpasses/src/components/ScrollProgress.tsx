import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

interface Milestone {
  label: string;
  position: number; // 0-100
}

interface ScrollProgressProps {
  milestones?: Milestone[];
}

export function ScrollProgress({ milestones = [] }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [currentMilestone, setCurrentMilestone] = useState<string>('');

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const progress = latest * 100;
      const milestone = milestones
        .slice()
        .reverse()
        .find(m => progress >= m.position);
      
      if (milestone) {
        setCurrentMilestone(milestone.label);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, milestones]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm">
      <motion.div
        className="h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 origin-left"
        style={{ scaleX }}
      />
      {currentMilestone && (
        <div className="max-w-7xl mx-auto px-6 py-2">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-gray-600"
          >
            {currentMilestone}
          </motion.p>
        </div>
      )}
    </div>
  );
}
