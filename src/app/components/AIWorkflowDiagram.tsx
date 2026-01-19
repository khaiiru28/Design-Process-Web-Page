import { motion } from 'motion/react';
import { Figma, Sparkles, Database, Rocket, GitBranch, Workflow, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

export function AIWorkflowDiagram() {
  const stages = [
    {
      phase: 'Design',
      icon: Figma,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      steps: [
        { action: 'AI Prompt', tool: 'Figma Make', description: 'Generate UI from requirements' },
        { action: 'Iterate', tool: 'AI Chat', description: 'Refine components and layouts' },
        { action: 'Export', tool: 'GitHub', description: 'Push React components to repo' }
      ]
    },
    {
      phase: 'Develop',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      steps: [
        { action: 'Code Gen', tool: 'AI Assistant', description: 'Generate boilerplate & logic' },
        { action: 'Backend', tool: 'Supabase', description: 'AI creates schema & RLS' },
        { action: 'Test', tool: 'AI Suggest', description: 'Auto-generate test cases' }
      ]
    },
    {
      phase: 'Deploy',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      steps: [
        { action: 'Build', tool: 'GitHub Actions', description: 'CI/CD pipeline triggered' },
        { action: 'Preview', tool: 'Vercel', description: 'Auto-generated preview URL' },
        { action: 'Monitor', tool: 'Make.com', description: 'AI alerts on deploy status' }
      ]
    }
  ];

  const integrations = [
    { from: 'Figma Make', to: 'GitHub', label: 'Code Export' },
    { from: 'GitHub', to: 'Vercel', label: 'Auto Deploy' },
    { from: 'Vercel', to: 'Supabase', label: 'API Calls' },
    { from: 'Make.com', to: 'All Tools', label: 'Automation' }
  ];

  return (
    <div className="space-y-8">
      {/* Main Flow Diagram */}
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 shadow-2xl">
        {/* Desktop Flow */}
        <div className="hidden md:block">
          <div className="grid grid-cols-3 gap-8 mb-12">
            {stages.map((stage, stageIndex) => (
              <motion.div
                key={stageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: stageIndex * 0.2 }}
                className="relative"
              >
                {/* Stage Header */}
                <div className="mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl mb-3 mx-auto"
                    style={{ background: stage.gradient }}
                  >
                    <stage.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white text-center">{stage.phase}</h3>
                </div>

                {/* Steps */}
                <div className="space-y-4">
                  {stage.steps.map((step, stepIndex) => (
                    <motion.div
                      key={stepIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: stageIndex * 0.2 + stepIndex * 0.1 }}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="font-bold text-white text-sm">{step.action}</span>
                      </div>
                      <div className="text-xs text-purple-300 font-semibold mb-1">{step.tool}</div>
                      <div className="text-xs text-gray-400">{step.description}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Arrow to next stage */}
                {stageIndex < stages.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: stageIndex * 0.2 + 0.5 }}
                    className="absolute top-8 -right-8 z-10"
                  >
                    <ArrowRight className="w-16 h-16 text-white/30" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Feedback Loop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-400/30"
          >
            <Workflow className="w-6 h-6 text-purple-400" />
            <span className="text-white font-semibold">Continuous Feedback Loop: Deploy → Monitor → Learn → Iterate</span>
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowRight className="w-6 h-6 text-purple-400" />
            </motion.div>
          </motion.div>
        </div>

        {/* Mobile Flow */}
        <div className="md:hidden space-y-6">
          {stages.map((stage, stageIndex) => (
            <div key={stageIndex}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: stageIndex * 0.1 }}
              >
                {/* Stage Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-xl flex-shrink-0"
                    style={{ background: stage.gradient }}
                  >
                    <stage.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{stage.phase}</h3>
                </div>

                {/* Steps */}
                <div className="space-y-3 ml-4 pl-6 border-l-2 border-white/20">
                  {stage.steps.map((step, stepIndex) => (
                    <motion.div
                      key={stepIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: stageIndex * 0.1 + stepIndex * 0.05 }}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        <span className="font-bold text-white text-sm">{step.action}</span>
                      </div>
                      <div className="text-xs text-purple-300 font-semibold mb-1">{step.tool}</div>
                      <div className="text-xs text-gray-400">{step.description}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {stageIndex < stages.length - 1 && (
                <div className="flex justify-center py-3">
                  <ArrowRight className="w-6 h-6 text-white/30 rotate-90" />
                </div>
              )}
            </div>
          ))}

          {/* Feedback Loop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-4 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-400/30"
          >
            <div className="flex items-center gap-2 mb-2">
              <Workflow className="w-5 h-5 text-purple-400" />
              <span className="text-white font-semibold text-sm">Continuous Feedback Loop</span>
            </div>
            <p className="text-xs text-gray-300">Deploy → Monitor → Learn → Iterate</p>
          </motion.div>
        </div>
      </div>

      {/* Integration Map */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Tool Integration Map</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg">
                    <GitBranch className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{integration.from}</div>
                    <div className="text-xs text-gray-500">Source</div>
                  </div>
                </div>
                
                <div className="flex flex-col items-center">
                  <ArrowRight className="w-6 h-6 text-purple-600" />
                  <span className="text-xs font-semibold text-purple-600 mt-1">{integration.label}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-bold text-gray-900 text-right">{integration.to}</div>
                    <div className="text-xs text-gray-500 text-right">Target</div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white shadow-lg">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Automation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-400"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-orange-900 mb-2">AI Powers Every Integration</h4>
              <p className="text-sm text-orange-800 leading-relaxed">
                Make.com watches for events across all tools and triggers automated workflows. From design updates in Figma to deployment notifications in Slack, AI keeps your entire stack synchronized and your team informed.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
