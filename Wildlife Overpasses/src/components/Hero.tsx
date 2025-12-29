import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1692900568637-5b6e603f4b0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVyJTIwZm9yZXN0JTIwaGlnaHdheXxlbnwxfHx8fDE3NjY5MjQ4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-white mb-6 font-black"
        >
          Wildlife Overpasses
        </motion.h1>
        <motion.p
          initial={{ opacity: 20, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-2xl text-white/95 mb-4 max-w-2xl mx-auto font-semibold"
        >
          Bridging the gap between infrastructure development and biodiversity conservation
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl text-white/90 mb-8 max-w-2xl mx-auto font-medium"
        >
          Exploring successful implementations in South Korea and Sweden
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <div className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold text-lg">
            SDG 15: Life on Land
          </div>
          <div className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold text-lg">
            SDG 9: Infrastructure
          </div>
          <div className="px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold text-lg">
            SDG 11: Sustainable Communities
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
      >
        <ArrowDown size={32} />
      </motion.div>
    </div>
  );
}