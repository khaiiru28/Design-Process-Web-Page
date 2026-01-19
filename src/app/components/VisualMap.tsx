import { Figma, Sparkles, Database, Rocket, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function VisualMap() {
  const nodes = [
    {
      icon: Figma,
      label: 'Design',
      sublabel: 'Figma',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      delay: 0.1
    },
    {
      icon: Sparkles,
      label: 'Build',
      sublabel: 'Figma Make',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      delay: 0.2
    },
    {
      icon: Database,
      label: 'Backend',
      sublabel: 'Supabase',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      delay: 0.3
    },
    {
      icon: Rocket,
      label: 'Deploy',
      sublabel: 'Production',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      delay: 0.4
    }
  ];

  return (
    <div className="relative py-12">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" />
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
          className="absolute top-0 -right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            The Complete Journey
          </h2>
          <p className="text-gray-600 text-lg">From concept to production in four seamless steps</p>
        </motion.div>

        {/* Desktop Flow */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            {nodes.map((node, index) => (
              <div key={index} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: node.delay }}
                  className="flex flex-col items-center group cursor-pointer"
                >
                  {/* Node */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative mb-4"
                  >
                    <div className="absolute inset-0 rounded-3xl blur-xl opacity-50"
                         style={{ background: node.gradient }} />
                    <div
                      className="relative w-24 h-24 rounded-3xl flex items-center justify-center text-white shadow-2xl"
                      style={{ background: node.gradient }}
                    >
                      <node.icon className="w-12 h-12" />
                    </div>
                  </motion.div>

                  {/* Labels */}
                  <div className="text-center">
                    <p className="font-bold text-gray-900 text-lg mb-1">{node.label}</p>
                    <p className="text-sm text-gray-500">{node.sublabel}</p>
                  </div>
                </motion.div>

                {/* Connector Line */}
                {index < nodes.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: node.delay + 0.2 }}
                    className="flex-1 mx-4 origin-left"
                  >
                    <div className="relative h-0.5 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300">
                      <motion.div
                        animate={{ x: [0, 100, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Flow */}
        <div className="lg:hidden space-y-8 max-w-md mx-auto">
          {nodes.map((node, index) => (
            <div key={index}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: node.delay }}
                className="flex items-center gap-6"
              >
                {/* Node */}
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 rounded-2xl blur-lg opacity-50"
                       style={{ background: node.gradient }} />
                  <div
                    className="relative w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-xl"
                    style={{ background: node.gradient }}
                  >
                    <node.icon className="w-10 h-10" />
                  </div>
                </div>

                {/* Labels */}
                <div>
                  <p className="font-bold text-gray-900 text-xl mb-1">{node.label}</p>
                  <p className="text-gray-500">{node.sublabel}</p>
                </div>
              </motion.div>

              {/* Connector */}
              {index < nodes.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: node.delay + 0.2 }}
                  className="ml-10 my-4 origin-top"
                >
                  <div className="relative w-0.5 h-12 bg-gradient-to-b from-purple-300 via-pink-300 to-blue-300 ml-10">
                    <motion.div
                      animate={{ y: [0, 48, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gradient-to-b from-purple-500 to-pink-500"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Deployment Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-purple-200 mb-4">
              <Zap className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Deployment Options</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-black to-gray-800 flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Vercel</h3>
              <p className="text-gray-600 mb-4">Instant Git-based deployments with preview URLs and automatic scaling</p>
              <div className="flex items-center gap-2 text-sm text-purple-600 font-semibold">
                <span>Deploy now</span>
                <span>→</span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Firebase</h3>
              <p className="text-gray-600 mb-4">Google Cloud infrastructure with hosting, analytics, and more</p>
              <div className="flex items-center gap-2 text-sm text-purple-600 font-semibold">
                <span>Deploy now</span>
                <span>→</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
