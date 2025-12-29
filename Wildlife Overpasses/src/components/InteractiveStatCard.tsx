import { motion } from 'motion/react';
import { ReactNode, useState } from 'react';
import { Info } from 'lucide-react';

interface InteractiveStatCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  description: string;
  expandedContent?: string;
  color?: string;
}

export function InteractiveStatCard({ 
  icon, 
  title, 
  value, 
  description, 
  expandedContent,
  color = 'emerald' 
}: InteractiveStatCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const colorClasses = {
    emerald: 'from-emerald-500 to-emerald-600',
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    red: 'from-red-500 to-red-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Gradient Header */}
      <div className={`h-2 bg-gradient-to-r ${colorClasses[color as keyof typeof colorClasses] || colorClasses.emerald}`} />
      
      <div className="p-6">
        {/* Icon and Title */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses] || colorClasses.emerald} text-white`}>
              {icon}
            </div>
            <div>
              <h4 className="text-lg">{title}</h4>
            </div>
          </div>
          {expandedContent && (
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Info className="w-5 h-5 text-gray-400" />
            </motion.div>
          )}
        </div>

        {/* Value */}
        <div className="text-4xl mb-2">{value}</div>
        
        {/* Description */}
        <p className="text-gray-600 text-sm">{description}</p>

        {/* Expanded Content */}
        <motion.div
          initial={false}
          animate={{ 
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {expandedContent && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-700 text-sm">{expandedContent}</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
