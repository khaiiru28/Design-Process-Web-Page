import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  details: string[];
  delay?: number;
}

export function ProcessStep({ number, title, description, icon: Icon, gradient, details, delay = 0 }: ProcessStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" 
           style={{ background: gradient }} />
      
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300"
              style={{ background: gradient }}
            >
              <Icon className="w-8 h-8" />
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold tracking-wider px-3 py-1 rounded-full bg-gradient-to-r text-white"
                    style={{ background: gradient }}>
                STEP {number}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
            
            <div className="space-y-3">
              {details.map((detail, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: delay + (index * 0.1) }}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                       style={{ background: gradient }} />
                  <span className="leading-relaxed">{detail}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
