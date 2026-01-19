import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

interface ComparisonRow {
  feature: string;
  vercel: boolean | string;
  firebase: boolean | string;
}

export function ComparisonTable() {
  const comparisons: ComparisonRow[] = [
    { feature: 'Free Tier', vercel: true, firebase: true },
    { feature: 'Custom Domains', vercel: true, firebase: true },
    { feature: 'Automatic SSL', vercel: true, firebase: true },
    { feature: 'Git Integration', vercel: 'GitHub, GitLab, Bitbucket', firebase: 'Manual deployment' },
    { feature: 'Preview Deployments', vercel: true, firebase: false },
    { feature: 'Edge Network', vercel: 'Global Edge Network', firebase: 'Google Cloud CDN' },
    { feature: 'Build Time', vercel: 'Very Fast', firebase: 'Fast' },
    { feature: 'Serverless Functions', vercel: true, firebase: 'Cloud Functions' },
    { feature: 'Analytics', vercel: 'Built-in', firebase: 'Google Analytics' },
    { feature: 'Environment Variables', vercel: 'Dashboard + CLI', firebase: 'Config files' },
    { feature: 'Rollback', vercel: 'One-click', firebase: 'Manual' },
    { feature: 'Team Collaboration', vercel: 'Advanced', firebase: 'Basic' },
  ];

  const renderCell = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-500 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-gray-300 mx-auto" />
      );
    }
    return <span className="text-sm text-gray-700">{value}</span>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left font-bold text-gray-900">Feature</th>
              <th className="px-6 py-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">▲</span>
                  <span className="font-bold text-gray-900">Vercel</span>
                </div>
              </th>
              <th className="px-6 py-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl">🔥</span>
                  <span className="font-bold text-gray-900">Firebase</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                <td className="px-6 py-4 text-center">{renderCell(row.vercel)}</td>
                <td className="px-6 py-4 text-center">{renderCell(row.firebase)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
