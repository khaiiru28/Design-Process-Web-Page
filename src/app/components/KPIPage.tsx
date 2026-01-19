import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Target,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Zap,
  Palette,
  Code2,
  Rocket,
  Shield,
  Award,
  Activity,
  GitBranch,
  Bug,
  Star,
  Timer,
  FileText,
  MessageSquare,
  ThumbsUp,
  Globe
} from 'lucide-react';

interface KPIMetric {
  label: string;
  value: string;
  target: string;
  change: number;
  trend: 'up' | 'down';
  status: 'good' | 'warning' | 'critical';
  icon: any;
}

export function KPIPage() {
  // Sprint Phase KPIs
  const designKPIs: KPIMetric[] = [
    {
      label: 'Design Completion Time',
      value: '3.2 days',
      target: '≤4 days',
      change: 15,
      trend: 'up',
      status: 'good',
      icon: Palette
    },
    {
      label: 'Component Reusability',
      value: '87%',
      target: '≥80%',
      change: 12,
      trend: 'up',
      status: 'good',
      icon: Star
    },
    {
      label: 'Design Review Cycles',
      value: '1.8',
      target: '≤2',
      change: 8,
      trend: 'down',
      status: 'good',
      icon: MessageSquare
    },
    {
      label: 'Figma-to-Code Accuracy',
      value: '94%',
      target: '≥90%',
      change: 6,
      trend: 'up',
      status: 'good',
      icon: Target
    }
  ];

  const developKPIs: KPIMetric[] = [
    {
      label: 'Code Velocity',
      value: '45 pts/sprint',
      target: '≥40 pts',
      change: 18,
      trend: 'up',
      status: 'good',
      icon: Zap
    },
    {
      label: 'Code Quality Score',
      value: '92%',
      target: '≥85%',
      change: 8,
      trend: 'up',
      status: 'good',
      icon: Award
    },
    {
      label: 'Bug Density',
      value: '2.1 bugs/KLOC',
      target: '≤3',
      change: 15,
      trend: 'down',
      status: 'good',
      icon: Bug
    },
    {
      label: 'Test Coverage',
      value: '84%',
      target: '≥80%',
      change: 5,
      trend: 'up',
      status: 'good',
      icon: CheckCircle2
    },
    {
      label: 'PR Review Time',
      value: '4.2 hrs',
      target: '≤6 hrs',
      change: 12,
      trend: 'down',
      status: 'good',
      icon: GitBranch
    },
    {
      label: 'Build Success Rate',
      value: '96%',
      target: '≥95%',
      change: 3,
      trend: 'up',
      status: 'good',
      icon: CheckCircle2
    }
  ];

  const deployKPIs: KPIMetric[] = [
    {
      label: 'Deployment Frequency',
      value: '3.2x/day',
      target: '≥2x/day',
      change: 28,
      trend: 'up',
      status: 'good',
      icon: Rocket
    },
    {
      label: 'Lead Time to Production',
      value: '2.1 days',
      target: '≤3 days',
      change: 22,
      trend: 'down',
      status: 'good',
      icon: Timer
    },
    {
      label: 'Deployment Success Rate',
      value: '98.5%',
      target: '≥95%',
      change: 4,
      trend: 'up',
      status: 'good',
      icon: CheckCircle2
    },
    {
      label: 'Rollback Rate',
      value: '1.2%',
      target: '≤5%',
      change: 8,
      trend: 'down',
      status: 'good',
      icon: AlertCircle
    },
    {
      label: 'Production Incidents',
      value: '0.8/sprint',
      target: '≤2',
      change: 18,
      trend: 'down',
      status: 'good',
      icon: Activity
    },
    {
      label: 'Mean Time to Recovery',
      value: '18 min',
      target: '≤30 min',
      change: 25,
      trend: 'down',
      status: 'good',
      icon: Clock
    }
  ];

  // Role-specific KPIs
  const productOwnerKPIs: KPIMetric[] = [
    {
      label: 'Backlog Health Score',
      value: '89%',
      target: '≥85%',
      change: 6,
      trend: 'up',
      status: 'good',
      icon: FileText
    },
    {
      label: 'Story Clarity Index',
      value: '94%',
      target: '≥90%',
      change: 8,
      trend: 'up',
      status: 'good',
      icon: Target
    },
    {
      label: 'Sprint Goal Achievement',
      value: '92%',
      target: '≥85%',
      change: 10,
      trend: 'up',
      status: 'good',
      icon: Award
    },
    {
      label: 'Stakeholder Satisfaction',
      value: '4.6/5',
      target: '≥4/5',
      change: 5,
      trend: 'up',
      status: 'good',
      icon: ThumbsUp
    },
    {
      label: 'Feature Adoption Rate',
      value: '78%',
      target: '≥70%',
      change: 12,
      trend: 'up',
      status: 'good',
      icon: Globe
    }
  ];

  const scrumMasterKPIs: KPIMetric[] = [
    {
      label: 'Sprint Commitment Accuracy',
      value: '91%',
      target: '≥85%',
      change: 7,
      trend: 'up',
      status: 'good',
      icon: Target
    },
    {
      label: 'Team Velocity Stability',
      value: '±8%',
      target: '≤±15%',
      change: 5,
      trend: 'up',
      status: 'good',
      icon: Activity
    },
    {
      label: 'Blocker Resolution Time',
      value: '3.2 hrs',
      target: '≤6 hrs',
      change: 18,
      trend: 'down',
      status: 'good',
      icon: Shield
    },
    {
      label: 'Team Happiness Score',
      value: '8.4/10',
      target: '≥7/10',
      change: 6,
      trend: 'up',
      status: 'good',
      icon: Star
    },
    {
      label: 'Retrospective Action Items',
      value: '85%',
      target: '≥75%',
      change: 10,
      trend: 'up',
      status: 'good',
      icon: CheckCircle2
    }
  ];

  const developerTeamKPIs: KPIMetric[] = [
    {
      label: 'Story Points Completed',
      value: '45/sprint',
      target: '≥40',
      change: 12,
      trend: 'up',
      status: 'good',
      icon: TrendingUp
    },
    {
      label: 'Code Review Participation',
      value: '96%',
      target: '≥90%',
      change: 4,
      trend: 'up',
      status: 'good',
      icon: Users
    },
    {
      label: 'Technical Debt Ratio',
      value: '12%',
      target: '≤20%',
      change: 8,
      trend: 'down',
      status: 'good',
      icon: AlertCircle
    },
    {
      label: 'Pair Programming Hours',
      value: '8 hrs/week',
      target: '≥6 hrs/week',
      change: 15,
      trend: 'up',
      status: 'good',
      icon: Users
    },
    {
      label: 'Knowledge Sharing Sessions',
      value: '2/sprint',
      target: '≥1/sprint',
      change: 10,
      trend: 'up',
      status: 'good',
      icon: MessageSquare
    },
    {
      label: 'Automated Test Coverage',
      value: '84%',
      target: '≥80%',
      change: 6,
      trend: 'up',
      status: 'good',
      icon: CheckCircle2
    }
  ];

  const renderKPICard = (kpi: KPIMetric, index: number, gradient: string) => {
    const isPositiveTrend = kpi.trend === 'up';
    const changeColor = kpi.status === 'good' ? 'text-green-600' : kpi.status === 'warning' ? 'text-yellow-600' : 'text-red-600';
    const bgColor = kpi.status === 'good' ? 'bg-green-50' : kpi.status === 'warning' ? 'bg-yellow-50' : 'bg-red-50';
    
    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: gradient }}
          >
            <kpi.icon className="w-6 h-6 text-white" />
          </div>
          
          <div className={`flex items-center gap-1 px-3 py-1 rounded-lg ${bgColor}`}>
            {isPositiveTrend ? (
              <TrendingUp className={`w-4 h-4 ${changeColor}`} />
            ) : (
              <TrendingDown className={`w-4 h-4 ${changeColor}`} />
            )}
            <span className={`text-sm font-bold ${changeColor}`}>{kpi.change}%</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600 font-medium">{kpi.label}</p>
          <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-xs text-gray-500">Target: {kpi.target}</span>
            <span className={`text-xs font-semibold px-2 py-1 rounded ${bgColor} ${changeColor}`}>
              {kpi.status.toUpperCase()}
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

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
            <BarChart3 className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">Performance Metrics Dashboard</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Sprint & Team KPIs
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Comprehensive metrics tracking across sprint phases and team roles for data-driven agile excellence
          </p>
        </motion.div>

        {/* Overall Sprint Health */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 md:p-12 shadow-2xl mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8">Current Sprint Health</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Overall Velocity', value: '92/100', icon: Zap },
              { label: 'Team Morale', value: '8.4/10', icon: Star },
              { label: 'Sprint Progress', value: '67%', icon: Activity },
              { label: 'Quality Score', value: '94/100', icon: Award }
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <metric.icon className="w-8 h-8 text-white mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm text-white/80">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Design Phase KPIs */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-lg">
                <Palette className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Design Phase KPIs</h2>
                <p className="text-gray-600">Metrics for UI/UX design and Figma Make workflow</p>
              </div>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {designKPIs.map((kpi, index) => 
              renderKPICard(kpi, index, 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')
            )}
          </div>
        </section>

        {/* Development Phase KPIs */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow-lg">
                <Code2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Development Phase KPIs</h2>
                <p className="text-gray-600">Code quality, velocity, and testing metrics</p>
              </div>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developKPIs.map((kpi, index) => 
              renderKPICard(kpi, index, 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)')
            )}
          </div>
        </section>

        {/* Deployment Phase KPIs */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-800 flex items-center justify-center shadow-lg">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Deployment Phase KPIs</h2>
                <p className="text-gray-600">CI/CD, deployment frequency, and production stability</p>
              </div>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deployKPIs.map((kpi, index) => 
              renderKPICard(kpi, index, 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)')
            )}
          </div>
        </section>

        {/* Role-Based KPIs Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Role-Based Performance Metrics
              </span>
            </h2>
            <p className="text-gray-600 text-lg">Individual and team accountability metrics by role</p>
          </motion.div>

          <div className="space-y-12">
            {/* Product Owner KPIs */}
            <section>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border-2 border-blue-200">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Product Owner KPIs</h3>
                    <p className="text-gray-600">Backlog management, stakeholder satisfaction, and value delivery</p>
                  </div>
                </div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productOwnerKPIs.map((kpi, index) => 
                  renderKPICard(kpi, index, 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)')
                )}
              </div>
            </section>

            {/* Scrum Master KPIs */}
            <section>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border-2 border-pink-200">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-600 to-pink-800 flex items-center justify-center shadow-lg">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Scrum Master KPIs</h3>
                    <p className="text-gray-600">Process facilitation, blocker resolution, and team happiness</p>
                  </div>
                </div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scrumMasterKPIs.map((kpi, index) => 
                  renderKPICard(kpi, index, 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)')
                )}
              </div>
            </section>

            {/* Developer Team KPIs */}
            <section>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="mb-6"
              >
                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border-2 border-green-200">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center shadow-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Developer Team KPIs</h3>
                    <p className="text-gray-600">Velocity, code quality, collaboration, and technical excellence</p>
                  </div>
                </div>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {developerTeamKPIs.map((kpi, index) => 
                  renderKPICard(kpi, index, 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)')
                )}
              </div>
            </section>
          </div>
        </div>

        {/* KPI Best Practices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-10 md:p-16 shadow-2xl text-white"
        >
          <h2 className="text-3xl font-bold mb-8">KPI Tracking Best Practices</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Track Trends, Not Just Numbers</h3>
                  <p className="text-gray-300 text-sm">Focus on improvement over time rather than absolute values</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Review Weekly in Standups</h3>
                  <p className="text-gray-300 text-sm">Discuss metrics that need attention during daily or weekly syncs</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Celebrate Wins Publicly</h3>
                  <p className="text-gray-300 text-sm">Share positive KPI trends with the team to boost morale</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Automate Data Collection</h3>
                  <p className="text-gray-300 text-sm">Use Make.com and AI tools to gather metrics automatically</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Adjust Targets Quarterly</h3>
                  <p className="text-gray-300 text-sm">Revisit and update KPI targets as your team matures</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-green-400" />
                <div>
                  <h3 className="font-bold mb-1">Never Punish Based on KPIs</h3>
                  <p className="text-gray-300 text-sm">Metrics are for improvement, not performance reviews</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
