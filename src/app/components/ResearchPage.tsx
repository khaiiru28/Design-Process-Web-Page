import { motion } from 'motion/react';
import { 
  Figma, 
  Database, 
  Github, 
  Workflow, 
  Rocket, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Code2,
  Zap,
  GitBranch,
  Cloud,
  Lock,
  Bell,
  TrendingUp,
  Layers
} from 'lucide-react';
import workflowDiagram from '../../assets/eaa988fc26e400e48f2586c24442e2cd079719e6.png';

export function ResearchPage() {
  const tools = [
    {
      name: 'Supabase',
      role: 'Core Relational Database (PostgreSQL), Auth, and Row-Level Security (RLS).',
      icon: Database,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      name: 'Firebase',
      role: 'Specialized services like Cloud Messaging (Push Notifications) or Analytics.',
      icon: Cloud,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)'
    }
  ];

  const workflowSteps = [
    {
      number: '1',
      title: 'Design & Prototype (Figma + Figma Make)',
      icon: Figma,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      subtitle: 'The "Make" tool within Figma allows you to skip the manual "drawing" phase and jump straight into functional UI.',
      points: [
        {
          title: 'Prompt-to-UI',
          description: 'Use Figma Make to generate your app screens. Be specific about your needs (e.g., "Build a CRM dashboard with a lead-tracking table and a sidebar").',
          icon: Sparkles
        },
        {
          title: 'Live Data Connection',
          description: 'Connect your Supabase project directly inside Figma Make. Figma Make can automatically generate a Postgres schema in Supabase based on your UI components (e.g., if you have a "Users" list, it creates a profiles table).',
          icon: Database
        }
      ],
      proTip: 'Use the AI chat in Figma Make to say "Add Supabase Auth" to automatically wire up login/signup flows.'
    },
    {
      number: '2',
      title: 'Infrastructure Setup (Supabase & Firebase)',
      icon: Layers,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      subtitle: 'In a modern stack, these two often play complementary roles rather than competing ones.',
      points: [
        {
          title: 'Supabase (The Core)',
          description: 'Link your Figma project to a Supabase "Development" project for your core database, authentication, and row-level security.',
          icon: Database
        },
        {
          title: 'Firebase (The Add-on)',
          description: 'If your app needs real-time mobile push notifications, initialize a Firebase project specifically for the Firebase Cloud Messaging (FCM) SDK.',
          icon: Bell
        }
      ],
      proTip: 'Use Supabase for structured data and Firebase for specialized mobile services like push notifications.'
    },
    {
      number: '3',
      title: 'Version Control & Development (GitHub)',
      icon: Github,
      gradient: 'linear-gradient(135deg, #333333 0%, #000000 100%)',
      subtitle: 'Once your prototype in Figma Make is ready for custom logic, you need to move it into a real codebase.',
      points: [
        {
          title: 'Push from Figma to GitHub',
          description: 'Use the native "Push to GitHub" feature in Figma Make. This creates a repository with the generated React/Next.js code.',
          icon: GitBranch
        },
        {
          title: 'Local Development',
          description: 'Clone the repo. Use Supabase CLI to pull the database schema locally so you can work offline.',
          icon: Code2,
          command: 'supabase db pull'
        }
      ],
      proTip: 'Command: supabase db pull (to sync your Figma-generated tables to your local machine).'
    },
    {
      number: '4',
      title: 'Automation & Sync (Make.com)',
      icon: Workflow,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      subtitle: 'Use Make.com (formerly Integromat) to bridge the gaps between your tools where native integrations don\'t exist.',
      points: [
        {
          title: 'The Glue',
          description: 'Set up a "Scenario" in Make.com that triggers when a new user signs up in Supabase (via Webhook) and automatically adds them to a Mailchimp list or sends a Slack notification to your team.',
          icon: Zap
        },
        {
          title: 'Content Sync',
          description: 'Use Make.com to sync design assets from Figma to your Supabase Storage buckets automatically.',
          icon: TrendingUp
        }
      ],
      proTip: 'Make.com scenarios can watch Supabase webhooks and trigger actions across your entire tool stack.'
    },
    {
      number: '5',
      title: 'Deployment & CI/CD (Vercel)',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      subtitle: 'Vercel acts as the "Engine Room" that hosts your frontend and triggers deployments.',
      points: [
        {
          title: 'Connect GitHub to Vercel',
          description: 'Import your GitHub repository into Vercel for automatic deployment pipelines.',
          icon: GitBranch
        },
        {
          title: 'Automated Previews',
          description: 'Every time you push a change to a branch, Vercel generates a Preview URL. You can share this with stakeholders to test before merging.',
          icon: Cloud
        },
        {
          title: 'Production Launch',
          description: 'When you merge your code into the main branch, Vercel automatically deploys the live version.',
          icon: Rocket
        },
        {
          title: 'Environment Variables',
          description: 'Store your SUPABASE_URL, SUPABASE_ANON_KEY, and Firebase config keys in Vercel\'s Environment Variables settings for security.',
          icon: Lock
        }
      ],
      proTip: 'Use Vercel preview deployments to test changes before they go live in production.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 mb-6">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">2026 Industry Standard</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              The Golden Loop Workflow
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
            Creating a professional workflow using these tools leverages the latest "Design-to-Code" and "GitOps" movements. In 2026, the integration between Figma Make and Supabase has become the gold standard for rapid full-stack prototyping, while Vercel and GitHub handle the production-grade delivery.
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-lg border border-gray-200">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <span className="font-semibold text-gray-900">High-velocity workflow from prompt to production</span>
          </div>
        </motion.div>

        {/* Workflow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Modern Design-to-Code & GitOps Workflow (2026)
            </h2>
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={workflowDiagram} 
                alt="Modern Design-to-Code & GitOps Workflow showing the integration between Figma Make, Supabase, Firebase, GitHub, and Vercel" 
                className="w-full h-auto"
              />
            </div>
            <p className="text-center text-gray-600 mt-4 text-sm">
              Complete workflow from design to deployment using modern tools and best practices
            </p>
          </div>
        </motion.div>

        {/* Context Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white mb-20 shadow-2xl"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-3">The 2026 Standard</h2>
              <p className="text-xl text-white/90 leading-relaxed">
                This workflow represents the convergence of Design-to-Code automation, GitOps best practices, and serverless architecture. Teams using this stack report <span className="font-bold">10x faster</span> time-to-market compared to traditional development approaches.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Workflow Steps */}
        <div className="space-y-16 mb-20">
          {workflowSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative">
                {/* Step Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl"
                    style={{ background: step.gradient }}
                  >
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-500 mb-1">STEP {step.number}</div>
                    <h3 className="text-3xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                </div>

                {/* Subtitle */}
                <p className="text-lg text-gray-600 mb-8 pl-20 leading-relaxed">
                  {step.subtitle}
                </p>

                {/* Points */}
                <div className="space-y-6 pl-20">
                  {step.points.map((point, pointIndex) => (
                    <motion.div
                      key={pointIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + pointIndex * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                          style={{ background: step.gradient }}
                        >
                          <point.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">{point.title}</h4>
                          <p className="text-gray-700 leading-relaxed mb-3">{point.description}</p>
                          {point.command && (
                            <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-green-400">
                              <code>$ {point.command}</code>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Pro Tip */}
                {step.proTip && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="mt-6 ml-20 p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-400"
                  >
                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-orange-900">Pro Tip: </span>
                        <span className="text-orange-800">{step.proTip}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Connector */}
              {index < workflowSteps.length - 1 && (
                <div className="flex justify-center py-8">
                  <ArrowRight className="w-8 h-8 text-gray-300 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Infrastructure Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Infrastructure Roles
            </span>
          </h2>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left font-bold text-gray-900 text-lg">Tool</th>
                    <th className="px-6 py-4 text-left font-bold text-gray-900 text-lg">Primary Role in this Workflow</th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                            style={{ background: tool.gradient }}
                          >
                            <tool.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="font-bold text-gray-900 text-lg">{tool.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-gray-700">{tool.role}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Golden Loop Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur-2xl opacity-20" />
          
          <div className="relative bg-white rounded-3xl p-10 md:p-16 shadow-2xl border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Summary of the "Golden Loop"
              </h2>
            </div>

            <div className="space-y-4">
              {[
                { step: 'Design in Figma Make', action: 'Connect Supabase', icon: Figma },
                { step: 'Push code to GitHub', action: 'Version control', icon: Github },
                { step: 'Automate logic via Make.com', action: 'Workflow automation', icon: Workflow },
                { step: 'Deploy to Vercel', action: 'Production', icon: Rocket }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-6 p-6 rounded-2xl bg-gradient-to-r from-gray-50 to-purple-50 border border-gray-200 hover:border-purple-300 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900 text-lg">{item.step}</div>
                    <div className="text-gray-600">{item.action}</div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-purple-400 group-hover:translate-x-2 transition-transform" />
                </motion.div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white">
              <p className="text-xl leading-relaxed">
                <span className="font-bold">Ready to start?</span> This workflow can generate a Supabase schema (SQL) for any app idea. Define your data models in Figma Make, and watch as the entire stack comes together automatically.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}