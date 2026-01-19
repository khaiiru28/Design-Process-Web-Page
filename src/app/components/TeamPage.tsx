import { motion } from 'motion/react';
import { 
  Users, 
  Target, 
  Shield, 
  Rocket,
  Calendar,
  GitBranch,
  Repeat,
  CheckCircle2,
  AlertCircle,
  Zap,
  TrendingUp,
  Clock,
  MessageSquare,
  FileText,
  Award,
  Sparkles,
  ArrowRight,
  Code2,
  Palette,
  Database,
  Play,
  Pause,
  UserCheck,
  UserCog
} from 'lucide-react';
import { SprintWorkflowDiagram } from './SprintWorkflowDiagram';
import { AIWorkflowDiagram } from './AIWorkflowDiagram';
import { RACIMatrix } from './RACIMatrix';

export function TeamPage() {
  const charter = {
    mission: "To rapidly transform ideas into production-ready applications using AI-powered design-to-code workflows, iterative development, and continuous deployment practices.",
    vision: "Become the gold standard for high-velocity full-stack development teams in 2026.",
    values: [
      { 
        icon: Zap, 
        title: 'Velocity', 
        description: 'Ship fast, learn faster. We measure success in deployed iterations, not lines of code.',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      },
      { 
        icon: Target, 
        title: 'Focus', 
        description: 'Small batches, clear goals. Every sprint delivers measurable value to users.',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      },
      { 
        icon: Users, 
        title: 'Collaboration', 
        description: 'Cross-functional ownership. Designers code, developers design, everyone deploys.',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      },
      { 
        icon: TrendingUp, 
        title: 'Continuous Improvement', 
        description: 'Retrospect every sprint. Adapt our process as aggressively as we adapt our product.',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
      }
    ]
  };

  const roles = [
    {
      title: 'Product Owner',
      icon: Target,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      responsibilities: [
        'Maintains and prioritizes the product backlog',
        'Defines acceptance criteria for user stories',
        'Makes go/no-go decisions on deployments',
        'Ensures sprint goals align with business objectives',
        'Available for clarifications during sprint'
      ]
    },
    {
      title: 'Scrum Master / Facilitator',
      icon: Shield,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      responsibilities: [
        'Facilitates all sprint ceremonies',
        'Removes blockers and impediments',
        'Coaches team on agile practices',
        'Tracks sprint metrics and velocity',
        'Protects team from scope creep'
      ]
    },
    {
      title: 'Design Lead',
      icon: Palette,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      responsibilities: [
        'Creates UI/UX designs in Figma',
        'Uses Figma Make for rapid prototyping',
        'Collaborates with AI to iterate on designs',
        'Ensures design system consistency',
        'Participates in code reviews for UI implementation'
      ]
    },
    {
      title: 'Full-Stack Developer',
      icon: Code2,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      responsibilities: [
        'Implements features from Figma Make exports',
        'Integrates Supabase backend services',
        'Writes tests and ensures code quality',
        'Configures CI/CD pipelines',
        'Monitors production deployments'
      ]
    },
    {
      title: 'AI Augmentation Specialist',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      responsibilities: [
        'Optimizes prompts for Figma Make AI',
        'Identifies automation opportunities with Make.com',
        'Reviews AI-generated code for quality',
        'Maintains AI prompt library',
        'Trains team on AI-assisted development'
      ]
    }
  ];

  const sprintCycle = [
    {
      phase: 'Sprint Planning',
      duration: '2 hours',
      icon: Calendar,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      activities: [
        {
          title: 'Sprint Goal Definition',
          description: 'Product Owner presents top priority items. Team collaboratively defines a clear, achievable sprint goal.',
          aiRole: 'AI analyzes past sprint data to suggest realistic capacity.'
        },
        {
          title: 'Story Selection',
          description: 'Team pulls stories from backlog worth 1-2 weeks of work. Each story must have clear acceptance criteria.',
          aiRole: 'Figma Make estimates complexity based on design specifications.'
        },
        {
          title: 'Task Breakdown',
          description: 'Each story is broken into tasks: Design → Build → Backend → Deploy. Tasks are assigned to pod members.',
          aiRole: 'AI suggests task dependencies and optimal sequencing.'
        }
      ]
    },
    {
      phase: 'Daily Standup',
      duration: '15 minutes',
      icon: MessageSquare,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      activities: [
        {
          title: 'Three Questions',
          description: 'Each member answers: What I completed yesterday? What I\'m working on today? Any blockers?',
          aiRole: 'AI dashboard shows real-time progress on tasks.'
        },
        {
          title: 'Blocker Resolution',
          description: 'Scrum Master notes impediments. Critical issues are resolved immediately after standup.',
          aiRole: 'AI flags at-risk stories based on velocity trends.'
        },
        {
          title: 'Sync Points',
          description: 'Team identifies needed pair programming or collaboration sessions for the day.',
          aiRole: 'Make.com automatically posts standup summary to Slack.'
        }
      ]
    },
    {
      phase: 'Design Sprint',
      duration: '1-2 days',
      icon: Palette,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      activities: [
        {
          title: 'AI-Assisted Design',
          description: 'Design Lead uses Figma Make to generate initial UI from prompts. Iterates with AI chat to refine.',
          aiRole: 'Figma Make generates component variants and responsive layouts.'
        },
        {
          title: 'Design Review',
          description: 'Quick async review in Figma. Team leaves comments. Design Lead incorporates feedback.',
          aiRole: 'AI checks design against accessibility standards (WCAG).'
        },
        {
          title: 'Handoff to Dev',
          description: 'Design Lead exports from Figma Make to GitHub. Includes React components and Tailwind styles.',
          aiRole: 'Automatic code generation with clean, semantic markup.'
        }
      ]
    },
    {
      phase: 'Development Sprint',
      duration: '3-5 days',
      icon: Code2,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      activities: [
        {
          title: 'Feature Implementation',
          description: 'Developers start from Figma Make exports. Add business logic, state management, and API integrations.',
          aiRole: 'AI assists with boilerplate code, error handling, and optimization.'
        },
        {
          title: 'Backend Integration',
          description: 'Connect Supabase for data, auth, and real-time features. Configure Row Level Security (RLS) policies.',
          aiRole: 'AI generates Supabase schema and RLS policies from data models.'
        },
        {
          title: 'Testing & QA',
          description: 'Write unit tests and integration tests. Manual QA on preview deployments from Vercel.',
          aiRole: 'AI suggests test cases based on acceptance criteria.'
        }
      ]
    },
    {
      phase: 'Deployment Sprint',
      duration: '1 day',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      activities: [
        {
          title: 'Pre-deployment Checklist',
          description: 'Run full test suite. Check environment variables. Verify database migrations are ready.',
          aiRole: 'AI analyzes code for common deployment issues.'
        },
        {
          title: 'Production Deploy',
          description: 'Merge to main branch. Vercel automatically deploys. Monitor logs and error tracking.',
          aiRole: 'Make.com triggers Slack notification on successful deploy.'
        },
        {
          title: 'Smoke Testing',
          description: 'Product Owner verifies key user flows in production. Team monitors performance metrics.',
          aiRole: 'AI dashboard shows real-time performance vs. baseline.'
        }
      ]
    },
    {
      phase: 'Sprint Review',
      duration: '1 hour',
      icon: Award,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      activities: [
        {
          title: 'Demo to Stakeholders',
          description: 'Team demonstrates completed features live in production. Gather feedback.',
          aiRole: 'AI generates demo script highlighting new capabilities.'
        },
        {
          title: 'Acceptance Validation',
          description: 'Product Owner accepts or rejects each story based on acceptance criteria.',
          aiRole: 'AI tracks completion rate and highlights incomplete items.'
        },
        {
          title: 'Backlog Refinement',
          description: 'Based on feedback, Product Owner updates upcoming stories and priorities.',
          aiRole: 'AI suggests next sprint candidates based on dependencies.'
        }
      ]
    },
    {
      phase: 'Sprint Retrospective',
      duration: '1 hour',
      icon: Repeat,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      activities: [
        {
          title: 'What Went Well',
          description: 'Team celebrates wins. Identify practices to continue or amplify.',
          aiRole: 'AI summarizes sprint metrics: velocity, bug rate, cycle time.'
        },
        {
          title: 'What Needs Improvement',
          description: 'Honest discussion of pain points. No blame, only learning.',
          aiRole: 'AI identifies bottlenecks from sprint board data.'
        },
        {
          title: 'Action Items',
          description: 'Team commits to 1-3 concrete improvements for next sprint. Assign owners.',
          aiRole: 'AI tracks retrospective action items across sprints.'
        }
      ]
    }
  ];

  const governance = [
    {
      principle: 'Definition of Ready (DoR)',
      icon: CheckCircle2,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      criteria: [
        'User story has clear acceptance criteria',
        'Designs are complete and reviewed in Figma',
        'Dependencies are identified and available',
        'Story is sized and fits within sprint capacity',
        'Technical approach is agreed upon by team'
      ]
    },
    {
      principle: 'Definition of Done (DoD)',
      icon: Award,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      criteria: [
        'Code is merged to main branch via pull request',
        'All acceptance criteria are met and verified',
        'Unit and integration tests pass (>80% coverage)',
        'Feature is deployed to production on Vercel',
        'Documentation is updated (if applicable)',
        'Product Owner has accepted the story'
      ]
    },
    {
      principle: 'Sprint Cadence',
      icon: Repeat,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      criteria: [
        'Sprints are 1-2 weeks long (team decides)',
        'No scope changes mid-sprint without explicit agreement',
        'Sprint starts Monday 9 AM, ends Friday 5 PM',
        'All ceremonies are timeboxed and mandatory',
        'Velocity is tracked but not used for performance evaluation'
      ]
    },
    {
      principle: 'AI Integration Policy',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      criteria: [
        'All AI-generated code must be reviewed by a human',
        'AI prompts are documented in team knowledge base',
        'Team maintains "AI Wins" log to share learnings',
        'Figma Make exports require design lead approval',
        'AI suggestions inform decisions but don\'t replace judgment'
      ]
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
            <Users className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">Agile Pod Framework</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Team Charter & Governance
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A comprehensive guide to running high-velocity agile sprints with AI-augmented workflows for design, development, and deployment
          </p>
        </motion.div>

        {/* Charter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-10 md:p-16 shadow-2xl text-white">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-4xl font-bold">Pod Charter</h2>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                  <Rocket className="w-6 h-6" />
                  Mission
                </h3>
                <p className="text-xl text-white/90 leading-relaxed">{charter.mission}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  Vision
                </h3>
                <p className="text-xl text-white/90 leading-relaxed">{charter.vision}</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Core Values</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {charter.values.map((value, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <value.icon className="w-6 h-6" />
                        <h4 className="text-xl font-bold">{value.title}</h4>
                      </div>
                      <p className="text-white/80 leading-relaxed">{value.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Roles & Responsibilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Roles & Responsibilities
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg"
                  style={{ background: role.gradient }}
                >
                  <role.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{role.title}</h3>
                <ul className="space-y-2">
                  {role.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: role.gradient.match(/#[0-9a-f]{6}/i)?.[0] }} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RACI Model Section */}
        <RACIMatrix />

        {/* Sprint Workflow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Sprint Workflow Diagram
            </span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Complete sprint cycle from planning to retrospective</p>
          <SprintWorkflowDiagram />
        </motion.div>

        {/* AI Workflow Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI-Augmented Development Flow
            </span>
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">How AI integrates into design → develop → deploy iterations</p>
          <AIWorkflowDiagram />
        </motion.div>

        {/* Detailed Sprint Cycle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Sprint Execution Guide
            </span>
          </h2>

          <div className="space-y-12">
            {sprintCycle.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative"
              >
                {/* Phase Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl"
                    style={{ background: phase.gradient }}
                  >
                    <phase.icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900">{phase.phase}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600 font-semibold">{phase.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                <div className="ml-20 space-y-4">
                  {phase.activities.map((activity, actIndex) => (
                    <motion.div
                      key={actIndex}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 + actIndex * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                    >
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{activity.title}</h4>
                      <p className="text-gray-700 mb-4 leading-relaxed">{activity.description}</p>
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
                        <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-purple-900">AI Role: </span>
                          <span className="text-purple-800">{activity.aiRole}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Connector */}
                {index < sprintCycle.length - 1 && (
                  <div className="flex justify-center py-6">
                    <ArrowRight className="w-8 h-8 text-gray-300 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Governance Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Governance Principles
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {governance.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg"
                    style={{ background: principle.gradient }}
                  >
                    <principle.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{principle.principle}</h3>
                </div>
                <ul className="space-y-3">
                  {principle.criteria.map((criterion, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: principle.gradient.match(/#[0-9a-f]{6}/i)?.[0] }} />
                      <span className="text-gray-700 leading-relaxed">{criterion}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sprint Metrics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-10 md:p-16 shadow-2xl text-white">
            <h2 className="text-4xl font-bold mb-8">Key Sprint Metrics</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Velocity', value: '32 pts', icon: TrendingUp, trend: '+15%' },
                { label: 'Cycle Time', value: '3.2 days', icon: Clock, trend: '-12%' },
                { label: 'Deploy Frequency', value: '2.5x/day', icon: Rocket, trend: '+28%' },
                { label: 'Bug Rate', value: '2.1%', icon: AlertCircle, trend: '-5%' }
              ].map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <metric.icon className="w-8 h-8 mb-3 text-purple-400" />
                  <div className="text-3xl font-bold mb-1">{metric.value}</div>
                  <div className="text-sm text-white/70">{metric.label}</div>
                  <div className="text-sm text-green-400 font-semibold mt-2">{metric.trend}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Best Practices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-10 md:p-16 border border-purple-100">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">Best Practices for Success</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Keep sprints short (1-2 weeks) for rapid feedback',
                'Automate everything: testing, deployment, notifications',
                'Review AI-generated code; don\'t blindly accept it',
                'Deploy to production multiple times per sprint',
                'Maintain a healthy backlog (2-3 sprints ahead)',
                'Celebrate wins in retrospectives, not just problems',
                'Use Figma Make for rapid prototyping, not final designs',
                'Track metrics but prioritize team happiness'
              ].map((practice, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm"
                >
                  <Zap className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 leading-relaxed">{practice}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}