import { motion } from 'motion/react';
import { 
  Palette, 
  Layers, 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Box,
  Type,
  Zap,
  RefreshCw,
  Eye,
  Package,
  Download,
  GitBranch,
  FileCode,
  Settings
} from 'lucide-react';

export function DesignSystemGuidelines() {
  const designTokens = [
    {
      category: 'Colors',
      icon: Palette,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      tokens: [
        { name: 'Primary', value: '#667eea', usage: 'Main brand color, CTAs, links' },
        { name: 'Secondary', value: '#f093fb', usage: 'Accents, highlights' },
        { name: 'Success', value: '#43e97b', usage: 'Positive actions, confirmations' },
        { name: 'Warning', value: '#FFA000', usage: 'Cautionary messages' },
        { name: 'Error', value: '#f5576c', usage: 'Error states, destructive actions' }
      ]
    },
    {
      category: 'Typography',
      icon: Type,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      tokens: [
        { name: 'Heading XL', value: '3rem / 48px', usage: 'Page titles, hero headings' },
        { name: 'Heading L', value: '2rem / 32px', usage: 'Section titles' },
        { name: 'Heading M', value: '1.5rem / 24px', usage: 'Card titles, subsections' },
        { name: 'Body', value: '1rem / 16px', usage: 'Default text, paragraphs' },
        { name: 'Caption', value: '0.875rem / 14px', usage: 'Labels, metadata' }
      ]
    },
    {
      category: 'Spacing',
      icon: Box,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      tokens: [
        { name: 'xs', value: '4px', usage: 'Tight spacing, icon gaps' },
        { name: 'sm', value: '8px', usage: 'Form elements, buttons' },
        { name: 'md', value: '16px', usage: 'Card padding, list items' },
        { name: 'lg', value: '24px', usage: 'Section spacing' },
        { name: 'xl', value: '48px', usage: 'Page sections, major divisions' }
      ]
    }
  ];

  const componentLibrary = [
    {
      name: 'Buttons',
      icon: Zap,
      variants: ['Primary', 'Secondary', 'Outline', 'Ghost', 'Destructive'],
      aiGenerated: true,
      reusability: '95%',
      example: 'Button component with multiple variants, sizes, and states'
    },
    {
      name: 'Input Fields',
      icon: FileCode,
      variants: ['Text', 'Email', 'Password', 'Number', 'Textarea'],
      aiGenerated: true,
      reusability: '92%',
      example: 'Form inputs with validation states and labels'
    },
    {
      name: 'Cards',
      icon: Layers,
      variants: ['Default', 'Elevated', 'Outlined', 'Interactive'],
      aiGenerated: true,
      reusability: '88%',
      example: 'Content containers with flexible layouts'
    },
    {
      name: 'Navigation',
      icon: GitBranch,
      variants: ['Navbar', 'Sidebar', 'Breadcrumbs', 'Tabs'],
      aiGenerated: true,
      reusability: '85%',
      example: 'Navigation patterns for different contexts'
    },
    {
      name: 'Data Display',
      icon: Eye,
      variants: ['Table', 'List', 'Grid', 'Timeline'],
      aiGenerated: true,
      reusability: '90%',
      example: 'Components for displaying structured data'
    },
    {
      name: 'Feedback',
      icon: CheckCircle2,
      variants: ['Alert', 'Toast', 'Modal', 'Tooltip'],
      aiGenerated: true,
      reusability: '93%',
      example: 'User feedback and notification components'
    }
  ];

  const consumptionFlow = [
    {
      step: '1',
      title: 'Discover Components',
      description: 'Browse the design system library in Figma to find the component you need',
      icon: Eye,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      step: '2',
      title: 'Drag & Drop',
      description: 'Simply drag the component from the library into your design canvas',
      icon: Download,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      step: '3',
      title: 'Customize Properties',
      description: 'Modify component properties using Figma\'s interface (text, colors, size)',
      icon: Settings,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      step: '4',
      title: 'Generate Code',
      description: 'Use Figma Make to generate production-ready React code from the component',
      icon: Code2,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      step: '5',
      title: 'Import & Use',
      description: 'Import the generated component in your React application and use it',
      icon: Package,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)'
    }
  ];

  const aiCapabilities = [
    {
      title: 'Smart Component Generation',
      description: 'AI analyzes your design and automatically generates the most appropriate component structure',
      icon: Sparkles,
      benefits: ['Semantic HTML markup', 'Accessible ARIA attributes', 'Responsive layouts']
    },
    {
      title: 'Variant Detection',
      description: 'Automatically identifies component variants and creates reusable prop-based variations',
      icon: RefreshCw,
      benefits: ['Multiple state handling', 'Size variations', 'Theme adaptations']
    },
    {
      title: 'Token Mapping',
      description: 'Maps design tokens to Tailwind classes for consistent styling across the application',
      icon: Palette,
      benefits: ['Color consistency', 'Spacing harmony', 'Typography alignment']
    },
    {
      title: 'Code Optimization',
      description: 'Generates clean, maintainable code following React best practices',
      icon: Zap,
      benefits: ['TypeScript types', 'Component composition', 'Performance optimized']
    }
  ];

  const bestPractices = [
    {
      title: 'Single Source of Truth',
      description: 'Maintain all components in Figma as the single source of truth. All updates flow from Figma → Code',
      icon: CheckCircle2
    },
    {
      title: 'Version Control',
      description: 'Use Figma versioning for design system updates. Tag major releases (v1.0, v2.0)',
      icon: GitBranch
    },
    {
      title: 'Documentation First',
      description: 'Document component usage, props, and variants directly in Figma descriptions',
      icon: FileCode
    },
    {
      title: 'Atomic Design',
      description: 'Organize components hierarchically: Atoms → Molecules → Organisms → Templates',
      icon: Layers
    },
    {
      title: 'Regular Audits',
      description: 'Conduct quarterly design system audits to remove unused components and consolidate variants',
      icon: Eye
    },
    {
      title: 'AI-Assisted Updates',
      description: 'Let AI suggest component improvements based on usage patterns and accessibility standards',
      icon: Sparkles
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
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 mb-6">
          <Palette className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600">Design System Architecture</span>
        </div>
        
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI-Powered Design System Guidelines
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Establish a scalable design system using AI to generate, maintain, and consume components efficiently
        </p>
      </div>

      {/* Design Tokens */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Design Token System</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {designTokens.map((tokenGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg"
                  style={{ background: tokenGroup.gradient }}
                >
                  <tokenGroup.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-gray-900">{tokenGroup.category}</h4>
              </div>
              <div className="space-y-3">
                {tokenGroup.tokens.map((token, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-gray-900">{token.name}</span>
                      <code className="text-xs bg-gray-200 px-2 py-1 rounded font-mono">{token.value}</code>
                    </div>
                    <p className="text-xs text-gray-600">{token.usage}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Component Library */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">AI-Generated Component Library</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {componentLibrary.map((component, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <component.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">{component.name}</h4>
                </div>
                {component.aiGenerated && (
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 border border-purple-200">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    <span className="text-xs font-bold text-purple-600">AI</span>
                  </div>
                )}
              </div>
              <div className="mb-3">
                <div className="text-sm text-gray-600 mb-2">Variants:</div>
                <div className="flex flex-wrap gap-1">
                  {component.variants.map((variant, i) => (
                    <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      {variant}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Reusability</span>
                  <span className="font-bold text-green-600">{component.reusability}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" 
                    style={{ width: component.reusability }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600">{component.example}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Component Consumption Flow */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Component Consumption Workflow</h3>
        <div className="relative">
          {consumptionFlow.map((step, index) => (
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
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl flex-shrink-0"
                  style={{ background: step.gradient }}
                >
                  <step.icon className="w-8 h-8" />
                </div>
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ background: step.gradient }}
                    >
                      {step.step}
                    </span>
                    <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                  </div>
                  <p className="text-gray-700">{step.description}</p>
                </div>
              </div>
              {index < consumptionFlow.length - 1 && (
                <div className="ml-8 mb-4 h-8 w-0.5 bg-gradient-to-b from-gray-300 to-gray-200" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Capabilities */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">AI-Powered Capabilities</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {aiCapabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                  <capability.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900">{capability.title}</h4>
              </div>
              <p className="text-gray-700 mb-4">{capability.description}</p>
              <div className="space-y-2">
                {capability.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Best Practices */}
      <div className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Design System Best Practices</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestPractices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
                <practice.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{practice.title}</h4>
              <p className="text-sm text-gray-600">{practice.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Summary Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-10 md:p-16 shadow-2xl text-white"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold">Design System Impact</h3>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Component Reusability', value: '87%', icon: RefreshCw },
            { label: 'Design Consistency', value: '94%', icon: CheckCircle2 },
            { label: 'Development Speed', value: '3.4x', icon: Zap },
            { label: 'Code Quality', value: '92%', icon: Code2 }
          ].map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <stat.icon className="w-8 h-8 mb-3" />
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="text-xl text-white/90 leading-relaxed mt-8">
          By leveraging AI-powered design systems, teams achieve <span className="font-bold">87% component reusability</span> and <span className="font-bold">3.4x faster development cycles</span>, while maintaining <span className="font-bold">94% design consistency</span> across all products.
        </p>
      </motion.div>
    </motion.div>
  );
}
