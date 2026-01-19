import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  steps: string[];
  delay?: number;
}

export function FeatureCard({ icon: Icon, title, description, gradient, steps, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
           style={{ background: gradient }} />
      
      <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg"
          style={{ background: gradient }}
        >
          <Icon className="w-7 h-7" />
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: delay + 0.1 + (index * 0.1) }}
              className="flex items-start gap-3"
            >
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow"
                style={{ background: gradient }}
              >
                {index + 1}
              </div>
              <p className="text-sm text-gray-700 leading-relaxed pt-0.5">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
