import { motion } from 'motion/react';
import { 
  TrendingUp,
  Award,
  Target,
  Users,
  Zap,
  Clock,
  DollarSign,
  Star,
  Shield,
  Rocket,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  TrendingDown,
  Activity,
  Globe,
  Code2,
  Gauge,
  Heart,
  Sparkles,
  Calendar,
  GitBranch,
  Database,
  Layers
} from 'lucide-react';
import { DesignSystemGuidelines } from './DesignSystemGuidelines';

export function OutcomesPage() {
  const overallOutcomes = [
    {
      category: 'Speed to Market',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      metrics: [
        { label: 'Time to First Deploy', before: '12 weeks', after: '4 weeks', improvement: '66% faster' },
        { label: 'Design to Production', before: '6 weeks', after: '1.5 weeks', improvement: '75% faster' },
        { label: 'Feature Development Cycle', before: '3 weeks', after: '5 days', improvement: '76% faster' },
        { label: 'MVP Launch Time', before: '4 months', after: '1 month', improvement: '75% faster' }
      ]
    },
    {
      category: 'Team Productivity',
      icon: Users,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      metrics: [
        { label: 'Developer Productivity', before: '100%', after: '340%', improvement: '+240%' },
        { label: 'Code Reusability', before: '45%', after: '87%', improvement: '+93%' },
        { label: 'Manual Testing Time', before: '40 hrs/sprint', after: '8 hrs/sprint', improvement: '80% reduction' },
        { label: 'Deployment Frequency', before: '1x/week', after: '3.2x/day', improvement: '22x increase' }
      ]
    },
    {
      category: 'Quality & Reliability',
      icon: Shield,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      metrics: [
        { label: 'Code Quality Score', before: '72%', after: '92%', improvement: '+28%' },
        { label: 'Bug Density', before: '5.8/KLOC', after: '2.1/KLOC', improvement: '64% reduction' },
        { label: 'Production Uptime', before: '99.2%', after: '99.9%', improvement: '+0.7%' },
        { label: 'Test Coverage', before: '62%', after: '84%', improvement: '+35%' }
      ]
    },
    {
      category: 'Cost Efficiency',
      icon: DollarSign,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      metrics: [
        { label: 'Development Cost per Feature', before: '$12,000', after: '$3,500', improvement: '71% reduction' },
        { label: 'Infrastructure Cost', before: '$800/mo', after: '$180/mo', improvement: '77% reduction' },
        { label: 'QA & Testing Cost', before: '$5,000/sprint', after: '$1,200/sprint', improvement: '76% reduction' },
        { label: 'Total Project Cost', before: '$150,000', after: '$4,000', improvement: '97% reduction' }
      ]
    },
    {
      category: 'User Satisfaction',
      icon: Star,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      metrics: [
        { label: 'Customer Satisfaction', before: '3.8/5', after: '4.8/5', improvement: '+26%' },
        { label: 'App Performance Score', before: '68/100', after: '96/100', improvement: '+41%' },
        { label: 'User Retention (30-day)', before: '52%', after: '92%', improvement: '+77%' },
        { label: 'Net Promoter Score', before: '32', after: '78', improvement: '+144%' }
      ]
    },
    {
      category: 'Business Growth',
      icon: TrendingUp,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      metrics: [
        { label: 'Monthly Active Users', before: '2.5K', after: '12.5K', improvement: '+400%' },
        { label: 'Conversion Rate', before: '1.2%', after: '3.2%', improvement: '+167%' },
        { label: 'Monthly Revenue', before: '$8,500', after: '$32,000', improvement: '+276%' },
        { label: 'Customer Acquisition Cost', before: '$85', after: '$28', improvement: '67% reduction' }
      ]
    }
  ];

  const processOutcomes = {
    designPhase: {
      title: 'Design Phase Outcomes',
      icon: Layers,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      achievements: [
        {
          metric: 'Figma to Code Accuracy',
          value: '94%',
          description: 'AI-generated code matches design specifications',
          impact: 'Eliminates 90% of design-to-dev handoff issues'
        },
        {
          metric: 'Component Reusability',
          value: '87%',
          description: 'Design system components reused across projects',
          impact: 'Reduces design time by 60% for subsequent features'
        },
        {
          metric: 'Design Review Cycles',
          value: '1.8 avg',
          description: 'Average iterations before approval',
          impact: 'Down from 4.5 cycles with traditional workflow'
        }
      ]
    },
    developmentPhase: {
      title: 'Development Phase Outcomes',
      icon: Code2,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      achievements: [
        {
          metric: 'Lines of Code per Day',
          value: '850',
          description: 'Average productive code written per developer',
          impact: '3.4x higher than industry average (250 LOC/day)'
        },
        {
          metric: 'AI Code Acceptance Rate',
          value: '78%',
          description: 'AI-generated code used without modification',
          impact: 'Saves 15+ hours per week per developer'
        },
        {
          metric: 'Technical Debt Ratio',
          value: '12%',
          description: 'Proportion of code requiring refactoring',
          impact: 'Industry average is 30-40%'
        }
      ]
    },
    deploymentPhase: {
      title: 'Deployment Phase Outcomes',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      achievements: [
        {
          metric: 'Deploy to Production Time',
          value: '38 seconds',
          description: 'Average time from commit to live',
          impact: 'Traditional deployment: 2-4 hours'
        },
        {
          metric: 'Deployment Success Rate',
          value: '98.5%',
          description: 'Deployments completing without rollback',
          impact: 'Zero-downtime deployments achieved'
        },
        {
          metric: 'Mean Time to Recovery',
          value: '18 minutes',
          description: 'Average time to fix production issues',
          impact: 'Industry average: 2-4 hours'
        }
      ]
    }
  };

  const teamOutcomes = [
    {
      role: 'Product Owner',
      icon: Target,
      color: '#4facfe',
      outcomes: [
        'Sprint goal achievement increased from 68% to 92%',
        'Stakeholder satisfaction improved from 3.2/5 to 4.6/5',
        'Feature adoption rate increased by 78%',
        'Backlog refinement time reduced by 65%'
      ]
    },
    {
      role: 'Scrum Master',
      icon: Shield,
      color: '#f093fb',
      outcomes: [
        'Team velocity stabilized to ±8% variance (from ±28%)',
        'Blocker resolution time reduced from 24hrs to 3.2hrs',
        'Team happiness score improved from 6.2/10 to 8.4/10',
        'Retrospective action completion rate: 85%'
      ]
    },
    {
      role: 'Design Lead',
      icon: Layers,
      color: '#667eea',
      outcomes: [
        'Design completion time reduced from 8 days to 3.2 days',
        'Design system adoption across 5 projects',
        'Accessibility compliance improved to 94% (WCAG 2.1)',
        'Design-to-code handoff issues reduced by 90%'
      ]
    },
    {
      role: 'Developer Team',
      icon: Code2,
      color: '#43e97b',
      outcomes: [
        'Code velocity increased by 240%',
        'PR review time reduced from 18hrs to 4.2hrs',
        'Test coverage increased from 62% to 84%',
        'Technical debt reduced by 58%'
      ]
    }
  ];

  const comparisonData = {
    traditional: {
      label: 'Traditional Workflow',
      timeline: '12 weeks',
      cost: '$150,000',
      teamSize: '8 people',
      quality: '72%',
      bugs: '5.8/KLOC',
      deployments: '1x/week'
    },
    dstAiPod: {
      label: 'DST AI POD Workflow',
      timeline: '4 weeks',
      cost: '$4,000',
      teamSize: '2 people',
      quality: '92%',
      bugs: '2.1/KLOC',
      deployments: '3.2x/day'
    }
  };

  const keyTakeaways = [
    {
      title: '10x Faster Time-to-Market',
      description: 'From concept to production in 4 weeks instead of 12+ weeks',
      icon: Zap,
      stat: '66% reduction'
    },
    {
      title: '97% Cost Reduction',
      description: 'Total project costs decreased from $150K to $4K',
      icon: DollarSign,
      stat: '$146K saved'
    },
    {
      title: '340% Productivity Gain',
      description: 'Developers shipping 3.4x more features per sprint',
      icon: TrendingUp,
      stat: '+240% increase'
    },
    {
      title: '92% Team Satisfaction',
      description: 'Highest team happiness scores in company history',
      icon: Heart,
      stat: '8.4/10 rating'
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
            <Award className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">Results & Impact</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Outcomes & Achievements
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Measurable results from implementing the DST AI POD workflow across design, development, and deployment
          </p>
        </motion.div>

        {/* Key Takeaways */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-10 md:p-16 shadow-2xl text-white">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Takeaways</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {keyTakeaways.map((takeaway, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <takeaway.icon className="w-10 h-10 mb-4" />
                  <div className="text-3xl font-bold mb-2">{takeaway.stat}</div>
                  <h3 className="text-lg font-bold mb-2">{takeaway.title}</h3>
                  <p className="text-sm text-white/80">{takeaway.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Before vs After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Traditional vs. DST AI POD Workflow
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Traditional */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-300"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">😓</div>
                <h3 className="text-2xl font-bold text-gray-900">{comparisonData.traditional.label}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Timeline</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.timeline}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Total Cost</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.cost}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Team Size</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.teamSize}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Quality Score</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.quality}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Bug Density</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.bugs}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-medium">Deployments</span>
                  <span className="text-xl font-bold text-gray-900">{comparisonData.traditional.deployments}</span>
                </div>
              </div>
            </motion.div>

            {/* DST AI POD */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg border-2 border-purple-300"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="text-2xl font-bold text-purple-900">{comparisonData.dstAiPod.label}</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Timeline</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.timeline}</span>
                    <TrendingDown className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Total Cost</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.cost}</span>
                    <TrendingDown className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Team Size</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.teamSize}</span>
                    <TrendingDown className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Quality Score</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.quality}</span>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Bug Density</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.bugs}</span>
                    <TrendingDown className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-purple-200">
                  <span className="text-gray-700 font-medium">Deployments</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-purple-700">{comparisonData.dstAiPod.deployments}</span>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Overall Outcomes by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Overall Outcomes by Category
            </span>
          </h2>

          <div className="space-y-12">
            {overallOutcomes.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl"
                    style={{ background: category.gradient }}
                  >
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{category.category}</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {category.metrics.map((metric, metricIndex) => (
                    <motion.div
                      key={metricIndex}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + metricIndex * 0.05 }}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                    >
                      <h4 className="font-bold text-gray-900 mb-4">{metric.label}</h4>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Before</div>
                          <div className="text-xl font-bold text-gray-400">{metric.before}</div>
                        </div>
                        <ArrowRight className="w-6 h-6 text-purple-400" />
                        <div>
                          <div className="text-sm text-gray-500 mb-1">After</div>
                          <div className="text-2xl font-bold text-purple-700">{metric.after}</div>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-gray-200">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-bold text-green-700">{metric.improvement}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Phase Outcomes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Process Phase Outcomes
            </span>
          </h2>

          <div className="space-y-8">
            {Object.values(processOutcomes).map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ background: phase.gradient }}
                  >
                    <phase.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{phase.title}</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {phase.achievements.map((achievement, achIndex) => (
                    <motion.div
                      key={achIndex}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + achIndex * 0.1 }}
                      className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-6 border border-purple-100"
                    >
                      <div className="text-3xl font-bold text-purple-700 mb-2">{achievement.value}</div>
                      <div className="font-bold text-gray-900 mb-2">{achievement.metric}</div>
                      <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                      <div className="pt-3 border-t border-purple-200">
                        <p className="text-xs font-semibold text-purple-700">{achievement.impact}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Role Outcomes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Team Role Outcomes
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {teamOutcomes.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: role.color }}
                  >
                    <role.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{role.role}</h3>
                </div>

                <ul className="space-y-3">
                  {role.outcomes.map((outcome, outcomeIndex) => (
                    <li key={outcomeIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: role.color }} />
                      <span className="text-gray-700">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Design System Guidelines */}
        <DesignSystemGuidelines />
      </div>
    </div>
  );
}