import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { KPICard } from './KPICard';

interface KPIMetric {
  icon: LucideIcon;
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
}

interface StepKPISectionProps {
  stepNumber: string;
  stepTitle: string;
  gradient: string;
  kpis: KPIMetric[];
}

export function StepKPISection({ stepNumber, stepTitle, gradient, kpis }: StepKPISectionProps) {
  return (
    <div className="mt-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border-2 border-gray-200 bg-white shadow-sm">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: gradient }}
          >
            {stepNumber}
          </div>
          <span className="font-bold text-gray-900">KPI Metrics - {stepTitle}</span>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <KPICard
            key={index}
            {...kpi}
            gradient={gradient}
            delay={index * 0.1}
          />
        ))}
      </div>
    </div>
  );
}
