import { Figma, Sparkles, Database, Rocket, CheckCircle2, ArrowRight, Zap, Code2, Layers, Globe, GitBranch, Shield, BarChart, CloudUpload, Clock, Users, Target, TrendingUp, Gauge, FileCode, Palette, Layout } from 'lucide-react';
import { motion } from 'motion/react';
import { ProcessStep } from '@/app/components/ProcessStep';
import { VisualMap } from '@/app/components/VisualMap';
import { FeatureCard } from '@/app/components/FeatureCard';
import { DeploymentGuide } from '@/app/components/DeploymentGuide';
import { ComparisonTable } from '@/app/components/ComparisonTable';
import { AnimatedHero } from '@/app/components/AnimatedHero';
import { Navigation } from '@/app/components/Navigation';
import { StepKPISection } from '@/app/components/StepKPISection';
import { ResearchPage } from '@/app/components/ResearchPage';
import { TeamPage } from '@/app/components/TeamPage';
import { KPIPage } from '@/app/components/KPIPage';
import { ProjectsPage } from '@/app/components/ProjectsPage';
import { OutcomesPage } from '@/app/components/OutcomesPage';
import { useState } from 'react';

function App() {
  const [activeMenuItem, setActiveMenuItem] = useState('home');

  const steps = [
    {
      number: '1',
      title: 'Design & Ideate in Figma',
      description: 'Transform your creative vision into beautiful, structured designs that serve as the foundation for your application.',
      icon: Figma,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      details: [
        'Create frames and components with a design system mindset',
        'Leverage Figma\'s collaborative features for team alignment',
        'Design responsive layouts with auto-layout and constraints',
        'Organize components for seamless handoff to development'
      ]
    },
    {
      number: '2',
      title: 'Build with Figma Make',
      description: 'Watch your designs come to life as AI-powered automation converts them into production-ready React applications.',
      icon: Sparkles,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      details: [
        'Import Figma frames with one click—automatic code generation',
        'Clean, semantic React components with Tailwind CSS',
        'Chat with AI to add logic, state management, and interactions',
        'Real-time preview with hot module replacement',
        'Iterate rapidly with conversational development workflow'
      ]
    },
    {
      number: '3',
      title: 'Integrate with Supabase',
      description: 'Empower your application with enterprise-grade backend infrastructure—database, auth, storage, and real-time capabilities.',
      icon: Database,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      details: [
        'Seamless connection from Figma Make to Supabase',
        'PostgreSQL database with instant REST and GraphQL APIs',
        'Built-in authentication with multiple providers',
        'Real-time subscriptions for live updates',
        'Row Level Security for granular access control',
        'Edge Functions for custom serverless logic',
        'CDN-backed storage for media and files'
      ]
    },
    {
      number: '4',
      title: 'Deploy to Production',
      description: 'Ship your application to users worldwide with modern hosting platforms that handle scaling automatically.',
      icon: Rocket,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      details: [
        'Export production-optimized code from Figma Make',
        'Deploy to Vercel for instant global edge distribution',
        'Firebase Hosting for Google Cloud infrastructure',
        'Automatic SSL certificates and CDN caching',
        'Preview environments for every code change',
        'Built-in analytics and performance monitoring',
        'Zero-downtime deployments with instant rollbacks'
      ]
    }
  ];

  const workflowFeatures = [
    {
      icon: Sparkles,
      title: 'Design to Code',
      description: 'Seamless translation from visual design to functional application',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      steps: [
        'Design frames in Figma with components and styles',
        'Import to Figma Make for instant React conversion',
        'Refine with AI chat—add logic and interactions',
        'Export clean, maintainable TypeScript code'
      ]
    },
    {
      icon: Database,
      title: 'Backend Integration',
      description: 'Connect to Supabase for full-stack capabilities',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      steps: [
        'One-click Supabase project connection',
        'Secure API calls without exposing keys',
        'Implement auth flows in minutes',
        'Real-time data sync across clients'
      ]
    },
    {
      icon: Rocket,
      title: 'Deployment',
      description: 'Launch to production with modern hosting',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      steps: [
        'Push code to GitHub repository',
        'Connect to Vercel or Firebase',
        'Automatic builds on every commit',
        'Global CDN for optimal performance'
      ]
    },
    {
      icon: Layers,
      title: 'Iteration',
      description: 'Continuous improvement with fast feedback loops',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      steps: [
        'Update designs in Figma anytime',
        'Sync changes to Figma Make',
        'Preview in real-time before deploying',
        'Ship updates instantly to users'
      ]
    }
  ];

  const benefits = [
    'Design-to-production workflow in hours, not weeks',
    'No context switching between design and development',
    'Enterprise-ready stack: React, TypeScript, Tailwind, Supabase',
    'Scales from MVP to millions of users automatically'
  ];

  const vercelDeployment = {
    name: 'Vercel',
    icon: '▲',
    gradient: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
    tagline: 'The platform for frontend developers',
    bestFor: 'Next.js, React apps, and rapid iteration',
    features: [
      { icon: Globe, title: 'Edge Network', description: 'Deploy to 100+ global edge locations instantly' },
      { icon: GitBranch, title: 'Git Integration', description: 'Auto-deploy on every push to GitHub, GitLab, or Bitbucket' },
      { icon: Zap, title: 'Preview Deploys', description: 'Every pull request gets a unique preview URL' },
      { icon: Shield, title: 'DDoS Protection', description: 'Enterprise-grade security included by default' },
      { icon: BarChart, title: 'Real-time Analytics', description: 'Monitor performance and visitor metrics' },
      { icon: CloudUpload, title: 'Zero Config', description: 'Deploy with zero configuration required' },
    ],
    steps: [
      {
        title: 'Export your project from Figma Make',
        description: 'Download the complete source code as a ZIP file or push to your Git repository',
      },
      {
        title: 'Sign up for Vercel',
        description: 'Create a free account at vercel.com using your GitHub account',
      },
      {
        title: 'Import your repository',
        description: 'Click "New Project" and select your GitHub repository',
      },
      {
        title: 'Configure build settings (optional)',
        description: 'Vercel auto-detects React apps. Add environment variables if using Supabase',
      },
      {
        title: 'Deploy',
        description: 'Click deploy and your app goes live in seconds with a custom .vercel.app URL',
      },
      {
        title: 'Add custom domain',
        description: 'Point your domain to Vercel for automatic SSL and global CDN',
      },
    ],
    pros: [
      'Instant Git integration - deploy on every push automatically',
      'Preview URLs for every branch and pull request',
      'One-click rollback to previous deployments',
      'Built-in analytics and Web Vitals monitoring',
      'Zero-downtime deployments with instant cache invalidation',
      'Generous free tier - perfect for personal projects and MVPs',
      'Excellent developer experience with CLI tools',
      'Automatic HTTPS with Let\'s Encrypt SSL certificates',
    ],
  };

  const firebaseDeployment = {
    name: 'Firebase',
    icon: '🔥',
    gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
    tagline: 'Google\'s comprehensive app platform',
    bestFor: 'Full-stack apps with Google ecosystem integration',
    features: [
      { icon: Globe, title: 'Global CDN', description: 'Content delivered via Google Cloud CDN' },
      { icon: Shield, title: 'Security Rules', description: 'Fine-grained access control for hosting' },
      { icon: BarChart, title: 'Google Analytics', description: 'Deep integration with Analytics 4' },
      { icon: CloudUpload, title: 'CLI Tools', description: 'Powerful command-line deployment tools' },
      { icon: Zap, title: 'Fast Hosting', description: 'SSD-backed hosting optimized for speed' },
      { icon: Database, title: 'All-in-One', description: 'Combine with Firestore, Auth, Functions, and more' },
    ],
    steps: [
      {
        title: 'Install Firebase CLI',
        command: 'npm install -g firebase-tools',
        description: 'Install the Firebase command-line tools globally on your machine',
      },
      {
        title: 'Export and prepare your project',
        description: 'Download your code from Figma Make and navigate to the project directory',
      },
      {
        title: 'Build your application',
        command: 'npm run build',
        description: 'Create an optimized production build of your React app',
      },
      {
        title: 'Login to Firebase',
        command: 'firebase login',
        description: 'Authenticate with your Google account',
      },
      {
        title: 'Initialize Firebase',
        command: 'firebase init hosting',
        description: 'Set up Firebase hosting (select "dist" as your public directory)',
      },
      {
        title: 'Deploy to Firebase',
        command: 'firebase deploy',
        description: 'Your app is now live on Firebase with a .web.app domain',
      },
      {
        title: 'Add custom domain (optional)',
        command: 'firebase hosting:channel:deploy production',
        description: 'Connect your custom domain through the Firebase console',
      },
    ],
    pros: [
      'Seamless integration with other Firebase services (Auth, Firestore, Storage)',
      'Generous free tier with 10GB storage and 360MB/day transfer',
      'Powerful CLI for automated deployments and CI/CD',
      'Multiple hosting sites per project for staging environments',
      'Google Cloud infrastructure reliability and performance',
      'Built-in support for rewrites and redirects',
      'Integrated with Google Analytics for deep insights',
      'Great for apps that need Firebase backend services',
    ],
  };

  // KPI Data for each step
  const designKPIs = [
    { icon: Clock, label: 'Avg Design Time', value: '4.2h', change: 35, trend: 'up' as const },
    { icon: Users, label: 'Team Collaboration', value: '98%', change: 15, trend: 'up' as const },
    { icon: Palette, label: 'Components Created', value: '142', change: 28, trend: 'up' as const },
    { icon: Layout, label: 'Design Iterations', value: '3.5', change: 12, trend: 'down' as const },
  ];

  const buildKPIs = [
    { icon: Zap, label: 'Build Speed', value: '< 2min', change: 65, trend: 'up' as const },
    { icon: FileCode, label: 'Code Quality', value: '95%', change: 20, trend: 'up' as const },
    { icon: Target, label: 'Accuracy', value: '92%', change: 18, trend: 'up' as const },
    { icon: TrendingUp, label: 'Productivity Gain', value: '340%', change: 85, trend: 'up' as const },
  ];

  const backendKPIs = [
    { icon: Database, label: 'API Response', value: '45ms', change: 42, trend: 'up' as const },
    { icon: Shield, label: 'Security Score', value: '99.8%', change: 5, trend: 'up' as const },
    { icon: Users, label: 'Active Users', value: '24.5K', change: 55, trend: 'up' as const },
    { icon: Gauge, label: 'Uptime', value: '99.99%', change: 2, trend: 'up' as const },
  ];

  const deploymentKPIs = [
    { icon: Rocket, label: 'Deploy Time', value: '38s', change: 58, trend: 'up' as const },
    { icon: Globe, label: 'Global Reach', value: '150+', change: 25, trend: 'up' as const },
    { icon: TrendingUp, label: 'Performance', value: '96/100', change: 12, trend: 'up' as const },
    { icon: CheckCircle2, label: 'Success Rate', value: '99.5%', change: 8, trend: 'up' as const },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation activeItem={activeMenuItem} setActiveItem={setActiveMenuItem} />

      {/* Conditional rendering based on active menu item */}
      {activeMenuItem === 'research' ? (
        <ResearchPage />
      ) : activeMenuItem === 'team' ? (
        <TeamPage />
      ) : activeMenuItem === 'kpi' ? (
        <KPIPage />
      ) : activeMenuItem === 'projects' ? (
        <ProjectsPage />
      ) : activeMenuItem === 'outcomes' ? (
        <OutcomesPage />
      ) : (
        <>
          {/* Hero Section with Animation */}
          <AnimatedHero />

          {/* Visual Map Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <VisualMap />
          </section>

          {/* Steps Section */}
          <section className="bg-gradient-to-b from-gray-50 to-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Step-by-Step Process
                  </span>
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Follow these four essential steps to transform your ideas into live applications
                </p>
              </motion.div>

              <div className="space-y-16">
                {/* Step 1 with KPIs */}
                <div>
                  <ProcessStep {...steps[0]} delay={0} />
                  <StepKPISection
                    stepNumber="1"
                    stepTitle="Design"
                    gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    kpis={designKPIs}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex justify-center py-6"
                >
                  <div className="w-0.5 h-12 bg-gradient-to-b from-purple-300 via-pink-300 to-blue-300" />
                </motion.div>

                {/* Step 2 with KPIs */}
                <div>
                  <ProcessStep {...steps[1]} delay={0.1} />
                  <StepKPISection
                    stepNumber="2"
                    stepTitle="Build"
                    gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                    kpis={buildKPIs}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex justify-center py-6"
                >
                  <div className="w-0.5 h-12 bg-gradient-to-b from-purple-300 via-pink-300 to-blue-300" />
                </motion.div>

                {/* Step 3 with KPIs */}
                <div>
                  <ProcessStep {...steps[2]} delay={0.2} />
                  <StepKPISection
                    stepNumber="3"
                    stepTitle="Backend"
                    gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
                    kpis={backendKPIs}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex justify-center py-6"
                >
                  <div className="w-0.5 h-12 bg-gradient-to-b from-purple-300 via-pink-300 to-blue-300" />
                </motion.div>

                {/* Step 4 with KPIs */}
                <div>
                  <ProcessStep {...steps[3]} delay={0.3} />
                  <StepKPISection
                    stepNumber="4"
                    stepTitle="Deployment"
                    gradient="linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
                    kpis={deploymentKPIs}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Workflow Details */}
          <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 opacity-95" />
            
            {/* Animated pattern overlay */}
            <div className="absolute inset-0">
              <motion.div
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="w-full h-full opacity-10"
                style={{
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }}
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  How It All Connects
                </h2>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  Understanding the integrated workflow from concept to production
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {workflowFeatures.map((feature, index) => (
                  <FeatureCard key={index} {...feature} delay={index * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* Deployment Platforms Section */}
          <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 mb-6">
                  <Rocket className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-600">Deployment Platforms</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Choose Your Deployment Platform
                  </span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Both Vercel and Firebase offer world-class hosting. Choose based on your workflow preferences and ecosystem needs.
                </p>
              </motion.div>

              {/* Deployment Guides */}
              <div className="space-y-12 mb-20">
                <DeploymentGuide {...vercelDeployment} delay={0.1} />
                <DeploymentGuide {...firebaseDeployment} delay={0.2} />
              </div>

              {/* Comparison Table */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h3 className="text-3xl font-bold text-center mb-8">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Side-by-Side Comparison
                  </span>
                </h3>
                <ComparisonTable />
              </motion.div>

              {/* Quick Decision Guide */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8"
              >
                <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-3xl">▲</span>
                    Choose Vercel if...
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You want the fastest possible deployment workflow</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You need preview deployments for every PR</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You're building with Next.js or React</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You want zero-configuration deployments</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-yellow-600 rounded-2xl p-8 text-white">
                  <h4 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-3xl">🔥</span>
                    Choose Firebase if...
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You're already using Firebase services</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You need Google Cloud ecosystem integration</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You want CLI-based deployment control</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>You need multiple staging environments</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur-2xl opacity-20" />
                
                <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-12 md:p-16 shadow-2xl">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-8">
                      <Code2 className="w-8 h-8 text-white" />
                      <h2 className="text-3xl md:text-4xl font-bold text-white">Why This Workflow Works</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                      {benefits.map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + (index * 0.1) }}
                          className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4"
                        >
                          <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-1 text-white" />
                          <p className="text-lg text-white leading-relaxed">{benefit}</p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 }}
                      className="pt-8 border-t border-white/20"
                    >
                      <p className="text-xl text-white leading-relaxed">
                        This integrated workflow eliminates the traditional gaps between design, development, and deployment—enabling teams to ship exceptional applications faster than ever before.
                      </p>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-gradient-to-b from-white to-gray-50">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Ready to Build?
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-10">
                Transform your designs into deployed applications today
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-lg font-semibold shadow-2xl hover:shadow-3xl transition-shadow"
              >
                Get Started with Figma Make
              </motion.button>
            </motion.div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">DST</span>
                  </div>
                  <span className="font-bold text-lg">DST AX and DX</span>
                </div>
                <p className="text-gray-400 text-center md:text-right">
                  Design. Build. Deploy. All in one seamless workflow.
                </p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;