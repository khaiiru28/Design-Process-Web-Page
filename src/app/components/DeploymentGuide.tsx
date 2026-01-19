import { motion } from 'motion/react';
import { LucideIcon, Terminal, GitBranch, Globe, Zap, Shield, BarChart, CheckCircle2 } from 'lucide-react';

interface DeploymentPlatformProps {
  name: string;
  icon: string;
  gradient: string;
  tagline: string;
  features: { icon: LucideIcon; title: string; description: string }[];
  steps: { title: string; command?: string; description: string }[];
  pros: string[];
  bestFor: string;
  delay?: number;
}

export function DeploymentGuide({ 
  name, 
  icon, 
  gradient, 
  tagline, 
  features, 
  steps, 
  pros, 
  bestFor,
  delay = 0 
}: DeploymentPlatformProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
    >
      {/* Header */}
      <div className="relative p-8 overflow-hidden" style={{ background: gradient }}>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
        />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">{icon}</div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-1">{name}</h3>
              <p className="text-white/90">{tagline}</p>
            </div>
          </div>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mt-2">
            <Zap className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white">Best for: {bestFor}</span>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="p-8 bg-gray-50">
        <h4 className="text-xl font-bold text-gray-900 mb-6">Key Features</h4>
        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.1 + (index * 0.05) }}
              className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{ background: gradient }}
              >
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">{feature.title}</p>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Deployment Steps */}
      <div className="p-8">
        <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Terminal className="w-6 h-6" />
          Deployment Steps
        </h4>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.2 + (index * 0.1) }}
              className="group"
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform"
                  style={{ background: gradient }}
                >
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 mb-1">{step.title}</p>
                  <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                  {step.command && (
                    <div className="bg-gray-900 rounded-lg p-3 font-mono text-sm text-green-400 overflow-x-auto">
                      <code>$ {step.command}</code>
                    </div>
                  )}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="ml-4 my-3 w-0.5 h-6 bg-gradient-to-b from-gray-300 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Advantages */}
      <div className="p-8 bg-gradient-to-br from-gray-50 to-white border-t border-gray-100">
        <h4 className="text-xl font-bold text-gray-900 mb-6">Why Choose {name}?</h4>
        <div className="space-y-3">
          {pros.map((pro, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.3 + (index * 0.05) }}
              className="flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: gradient.match(/#[0-9a-f]{6}/i)?.[0] || '#667eea' }} />
              <p className="text-gray-700">{pro}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
