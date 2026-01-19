import { motion } from 'motion/react';
import { 
  Database,
  GitBranch,
  BarChart3,
  Bell,
  Users,
  Zap,
  CheckCircle2,
  AlertCircle,
  Info,
  Network,
  ArrowRight,
  ExternalLink,
  Settings,
  Cloud
} from 'lucide-react';

export function Amazon360Section() {
  const architectureMapping = [
    {
      requirement: 'Data Ingestion',
      awsService: 'AWS Glue, Amazon Kinesis',
      purpose: 'Batch and real-time data ingestion, data cataloguing',
      icon: Database,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      requirement: 'Identity Resolution',
      awsService: 'AWS Entity Resolution / AWS Neptune',
      purpose: 'Unified customer identity matching',
      icon: Users,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      requirement: 'Analytics',
      awsService: 'Amazon Athena, Amazon QuickSight',
      purpose: 'Query and visualization',
      icon: BarChart3,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      requirement: 'Activation',
      awsService: 'Amazon Pinpoint / MoEngage',
      purpose: 'Campaign execution',
      icon: Bell,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const considerations = [
    {
      title: 'Neptune vs. AWS Entity Resolution',
      type: 'recommendation',
      icon: Network,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      content: [
        {
          heading: 'Recommended: AWS Entity Resolution',
          description: 'Purpose-built for matching and linking customer records across disparate data sources, using machine learning to link records that represent the same individual even when data formats or identifiers differ across systems.'
        },
        {
          heading: 'Future Consideration: Neptune',
          description: 'Remains valuable for graph-based relationship traversal, customer journey visualization, and uncovering hidden customer segments. Can be explored at a later date once entity resolution is established.'
        }
      ],
      links: [
        { text: 'AWS Entity Resolution + Neptune Integration', url: 'https://aws.amazon.com/blogs/machine-learning/building-a-customer-360-view-with-aws-entity-resolution/' },
        { text: 'Neptune Graph Database Use Cases', url: 'https://aws.amazon.com/neptune/getting-started/' }
      ]
    },
    {
      title: 'Kinesis: Phased Approach',
      type: 'strategy',
      icon: Zap,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      content: [
        {
          heading: 'Phase 1: AWS Glue (Current)',
          description: 'For identity resolution using existing CDP data, AWS Glue batch processing is sufficient. Cost-effective and simpler to implement for initial rollout.'
        },
        {
          heading: 'Phase 2: Kinesis (Future)',
          description: 'Becomes valuable when SDK-instrumented behavioral data from Shop, Wallet, Insurance, and Finance applications is ready for real-time capture. Avoids over-engineering before the behavioral data sources exist.'
        }
      ],
      links: [
        { text: 'AWS Kinesis Data Streams', url: 'https://aws.amazon.com/kinesis/data-streams/' },
        { text: 'AWS Glue for Data Integration', url: 'https://aws.amazon.com/glue/' }
      ]
    },
    {
      title: 'MoEngage vs. Amazon Pinpoint',
      type: 'evaluation',
      icon: Bell,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      content: [
        {
          heading: 'Current: MoEngage',
          description: 'Since DST is already planning MoEngage implementation for behavioral and engagement data, evaluate whether MoEngage\'s campaign capabilities meet your needs before adding Pinpoint.'
        },
        {
          heading: 'Alternative: Amazon Pinpoint',
          description: 'Consider if you require tighter AWS-native integration or prefer consolidated AWS billing. Can be discussed further in the alignment session.'
        }
      ],
      links: [
        { text: 'MoEngage Platform Overview', url: 'https://www.moengage.com/' },
        { text: 'Amazon Pinpoint Documentation', url: 'https://aws.amazon.com/pinpoint/' }
      ]
    }
  ];

  const implementationPhases = [
    {
      phase: 'Phase 1',
      title: 'Identity Resolution Foundation',
      timeline: '8-12 weeks',
      icon: Users,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      deliverables: [
        'Set up AWS Entity Resolution',
        'Ingest existing CDP data via AWS Glue',
        'Establish unified customer profiles',
        'Create initial matching rules and workflows',
        'Build basic analytics dashboard in QuickSight'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Real-time Behavioral Data',
      timeline: '12-16 weeks',
      icon: Zap,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      deliverables: [
        'Implement Kinesis Data Streams',
        'SDK instrumentation for Shop, Wallet, Insurance, Finance',
        'Real-time event processing and enrichment',
        'Enhanced customer profiles with behavioral data',
        'Advanced segmentation capabilities'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Campaign Activation & Optimization',
      timeline: '8-10 weeks',
      icon: Bell,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      deliverables: [
        'Deploy MoEngage/Pinpoint for campaign execution',
        'Build customer journey orchestration',
        'A/B testing framework implementation',
        'Personalization engine integration',
        'Marketing attribution tracking'
      ]
    },
    {
      phase: 'Phase 4',
      title: 'Advanced Analytics & AI',
      timeline: '12-16 weeks',
      icon: Network,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      deliverables: [
        'Implement Neptune for graph analytics (optional)',
        'Customer journey visualization',
        'Predictive analytics and ML models',
        'Churn prediction and prevention',
        'Next-best-action recommendations'
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-yellow-100 border border-orange-200 mb-6">
          <Cloud className="w-4 h-4 text-orange-600" />
          <span className="text-sm font-semibold text-orange-600">AWS Customer 360</span>
        </div>
        
        <h2 className="text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-orange-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Amazon 360 - Customer 360 Implementation
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Architecture alignment and AWS service mapping for unified customer identity and engagement
        </p>
      </div>

      {/* Architecture Alignment Table */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Architecture Alignment</h3>
        <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
          Architecture proposed flow for Customer 360 implementations. Here is how each component maps:
        </p>
        
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-orange-600 to-yellow-600 text-white">
                  <th className="px-6 py-4 text-left font-bold text-lg">Requirement</th>
                  <th className="px-6 py-4 text-left font-bold text-lg">AWS Service</th>
                  <th className="px-6 py-4 text-left font-bold text-lg">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {architectureMapping.map((mapping, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                          style={{ background: mapping.gradient }}
                        >
                          <mapping.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-gray-900">{mapping.requirement}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono text-gray-800">
                        {mapping.awsService}
                      </code>
                    </td>
                    <td className="px-6 py-5 text-gray-700">{mapping.purpose}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Considerations */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Key Considerations & Recommendations</h3>
        <div className="space-y-8">
          {considerations.map((consideration, index) => (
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
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{ background: consideration.gradient }}
                >
                  <consideration.icon className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-2xl font-bold text-gray-900">{consideration.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                      consideration.type === 'recommendation' ? 'bg-green-100 text-green-700' :
                      consideration.type === 'strategy' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {consideration.type.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 mb-6">
                {consideration.content.map((item, i) => (
                  <div key={i} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-5 border border-blue-100">
                    <div className="flex items-start gap-3 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <h5 className="font-bold text-gray-900">{item.heading}</h5>
                    </div>
                    <p className="text-gray-700 leading-relaxed ml-8">{item.description}</p>
                  </div>
                ))}
              </div>

              {consideration.links && consideration.links.length > 0 && (
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 mb-3">
                    <ExternalLink className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-bold text-gray-600">Reference Links:</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {consideration.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition-colors text-sm font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {link.text}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Implementation Phases */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Implementation Roadmap</h3>
        <div className="relative">
          {implementationPhases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-start gap-6 mb-8">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-xl flex-shrink-0"
                  style={{ background: phase.gradient }}
                >
                  <phase.icon className="w-10 h-10" />
                </div>
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span
                          className="px-3 py-1 rounded-full text-white font-bold text-sm"
                          style={{ background: phase.gradient }}
                        >
                          {phase.phase}
                        </span>
                        <h4 className="text-2xl font-bold text-gray-900">{phase.title}</h4>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 mt-2">
                        <Settings className="w-4 h-4" />
                        <span className="text-sm font-semibold">Timeline: {phase.timeline}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="font-bold text-gray-700 mb-2">Key Deliverables:</p>
                    {phase.deliverables.map((deliverable, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {index < implementationPhases.length - 1 && (
                <div className="ml-10 mb-4 h-8 w-0.5 bg-gradient-to-b from-gray-300 to-gray-200" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reference Architecture */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-orange-600 via-yellow-600 to-orange-600 rounded-3xl p-10 md:p-16 shadow-2xl text-white"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Database className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold">Reference Architecture & Resources</h3>
        </div>
        
        <p className="text-xl text-white/90 leading-relaxed mb-8">
          This is a standard part of Customer 360 implementations. AWS provides reference architectures and sample code to accelerate your implementation.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              AWS Customer 360 Sample
            </h4>
            <p className="text-white/80 text-sm mb-4">
              Complete reference implementation on GitHub with sample code, data models, and deployment scripts.
            </p>
            <a
              href="https://github.com/aws-samples/aws-customer-360"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View on GitHub
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              AWS Entity Resolution Docs
            </h4>
            <p className="text-white/80 text-sm mb-4">
              Official documentation for AWS Entity Resolution with best practices and integration patterns.
            </p>
            <a
              href="https://docs.aws.amazon.com/entityresolution/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-orange-600 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Read Documentation
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 flex-shrink-0 mt-1" />
            <p className="text-white/90 leading-relaxed">
              <span className="font-bold">Next Steps:</span> We recommend scheduling an alignment session to discuss MoEngage vs. Pinpoint evaluation, review the phased Kinesis approach, and finalize the architecture roadmap based on DST's specific requirements and timeline.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
