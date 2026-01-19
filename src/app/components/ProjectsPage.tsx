import { motion } from 'motion/react';
import { 
  FolderKanban,
  CheckCircle2,
  Globe,
  ShoppingCart,
  Sparkles,
  Users,
  TrendingUp,
  Mail,
  Eye,
  Smartphone,
  Heart,
  MessageSquare,
  Lock,
  CreditCard,
  Palette,
  BarChart3,
  Bell,
  Languages,
  Layers,
  Zap,
  Award,
  ArrowRight,
  ExternalLink,
  Clock,
  Target
} from 'lucide-react';
import { Amazon360Section } from './Amazon360Section';

export function ProjectsPage() {
  const demoProject = {
    name: 'HomeStyle Interior Design Platform',
    tagline: 'Full-stack e-commerce and CRM platform for custom furniture',
    description: 'A comprehensive interior design and furniture e-commerce platform built using Figma Make, Supabase, and deployed on Vercel. Features bilingual support, interactive room customization, complete checkout flow, and integrated CRM.',
    thumbnail: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800',
    liveUrl: 'https://homestyle-demo.vercel.app',
    metrics: {
      buildTime: '4 weeks',
      teamSize: '3 people',
      linesOfCode: '12,400',
      components: '87',
      features: '12',
      uptime: '99.9%'
    },
    techStack: [
      { name: 'Figma Make', icon: Palette, color: '#667eea' },
      { name: 'React', icon: Layers, color: '#61DAFB' },
      { name: 'Supabase', icon: Users, color: '#3ECF8E' },
      { name: 'Vercel', icon: Zap, color: '#000000' },
      { name: 'Tailwind CSS', icon: Sparkles, color: '#06B6D4' }
    ]
  };

  const featureCategories = [
    {
      title: 'Internationalization & Localization',
      icon: Languages,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: [
        {
          name: 'Bilingual Support',
          description: 'Complete English and Malay language support with instant switching',
          details: [
            'Dynamic content translation across all pages',
            'Language preference saved to user profile',
            'RTL-ready layout system',
            'Localized date, time, and currency formatting'
          ],
          impact: '35% user base from Malay-speaking regions'
        }
      ]
    },
    {
      title: 'Authentication & Account Management',
      icon: Lock,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: [
        {
          name: 'Complete User Authentication',
          description: 'Secure authentication system with multiple sign-in options',
          details: [
            'Email/password authentication with Supabase Auth',
            'Social login (Google, Facebook)',
            'Password reset and email verification',
            'Profile management with avatar upload',
            'Account deletion and data export'
          ],
          impact: '92% user retention rate'
        }
      ]
    },
    {
      title: 'E-commerce & Checkout',
      icon: ShoppingCart,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: [
        {
          name: '5-Step Checkout Flow',
          description: 'Streamlined checkout process with multiple payment options',
          details: [
            'Step 1: Cart review and item customization',
            'Step 2: Shipping address and contact info',
            'Step 3: Delivery method selection',
            'Step 4: Payment method (BIBD Financing, FPX, Bank Transfer)',
            'Step 5: Order confirmation with tracking'
          ],
          impact: '78% cart completion rate'
        },
        {
          name: 'Payment Integration',
          description: 'Three payment methods integrated',
          details: [
            'BIBD Financing: Installment plans integration',
            'FPX: Malaysia\'s national payment gateway',
            'Bank Transfer: Manual verification system',
            'Payment status tracking and notifications'
          ],
          impact: 'FPX accounts for 65% of transactions'
        }
      ]
    },
    {
      title: 'Interactive Features',
      icon: Palette,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      features: [
        {
          name: 'Room Customization Tool',
          description: 'Interactive 3D room designer for furniture placement',
          details: [
            'Drag-and-drop furniture placement',
            'Real-time price calculation',
            'Multiple room templates',
            'Save and share custom designs',
            'AR preview (mobile)'
          ],
          impact: '45% increase in order value'
        },
        {
          name: 'AI Chatbot',
          description: 'Intelligent customer support and product recommendations',
          details: [
            'Natural language processing for queries',
            'Product recommendation engine',
            'Order status tracking',
            'Appointment booking for consultations',
            '24/7 availability'
          ],
          impact: '60% of queries resolved without human intervention'
        }
      ]
    },
    {
      title: 'CRM & Lead Management',
      icon: Users,
      gradient: 'linear-gradient(135deg, #FFA000 0%, #FF6F00 100%)',
      features: [
        {
          name: 'Comprehensive CRM System',
          description: 'Full customer relationship management with sales pipeline',
          details: [
            'Lead capture from multiple sources',
            'Contact management with tagging',
            'Deal pipeline with stages',
            'Automated follow-up emails',
            'Sales team assignment and territories'
          ],
          impact: '40% increase in lead conversion'
        },
        {
          name: 'Order Management',
          description: 'Complete order tracking and fulfillment system',
          details: [
            'Real-time order status updates',
            'Production workflow management',
            'Delivery scheduling and routing',
            'Customer communication logs',
            'Returns and refund processing'
          ],
          impact: '99.2% on-time delivery rate'
        }
      ]
    },
    {
      title: 'Analytics & Tracking',
      icon: BarChart3,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: [
        {
          name: 'User Journey Tracking',
          description: 'Comprehensive user behavior analytics',
          details: [
            'Page view tracking with heatmaps',
            'Session recording and replay',
            'Conversion funnel analysis',
            'User cohort segmentation',
            'A/B testing framework'
          ],
          impact: 'Identified 3 major conversion bottlenecks'
        },
        {
          name: 'Analytics Dashboard',
          description: 'Real-time business intelligence dashboard',
          details: [
            'Revenue and sales metrics',
            'Customer acquisition cost (CAC)',
            'Lifetime value (LTV) tracking',
            'Product performance analytics',
            'Traffic source attribution'
          ],
          impact: 'Data-driven decisions improved ROI by 28%'
        }
      ]
    },
    {
      title: 'Marketing & Campaigns',
      icon: Mail,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: [
        {
          name: 'Campaign Management',
          description: 'Multi-channel marketing campaign tools',
          details: [
            'Email campaign builder with templates',
            'In-app popup designer',
            'Audience segmentation',
            'Automated drip campaigns',
            'Campaign performance tracking'
          ],
          impact: '22% email open rate, 8% CTR'
        },
        {
          name: 'Design & Inspiration Section',
          description: 'Content marketing with engagement tracking',
          details: [
            'Curated design galleries',
            'View count and engagement metrics',
            'Social sharing functionality',
            'Related product recommendations',
            'User-generated content submission'
          ],
          impact: '50,000+ monthly views, 12% conversion to sales'
        }
      ]
    },
    {
      title: 'Mobile Experience',
      icon: Smartphone,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: [
        {
          name: 'Mobile Bottom Navigation',
          description: 'Native-like mobile navigation experience',
          details: [
            'Sticky bottom nav bar',
            'Quick access to key features',
            'Badge notifications',
            'Smooth page transitions',
            'Optimized for one-handed use'
          ],
          impact: '68% of traffic from mobile devices'
        },
        {
          name: 'Favorites/Wishlist System',
          description: 'Complete wishlist functionality',
          details: [
            'One-tap add to favorites',
            'Multi-list organization',
            'Share wishlist with friends',
            'Price drop notifications',
            'Quick add to cart from wishlist'
          ],
          impact: '35% of users maintain active wishlists'
        }
      ]
    }
  ];

  const achievements = [
    { label: 'User Satisfaction', value: '4.8/5', icon: Award },
    { label: 'Monthly Active Users', value: '12.5K', icon: Users },
    { label: 'Avg Response Time', value: '180ms', icon: Zap },
    { label: 'Conversion Rate', value: '3.2%', icon: Target }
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
            <FolderKanban className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">Case Study</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Real-world applications built with the DST AI POD workflow: Design → Develop → Deploy
          </p>

          {/* Navigation Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('amazon-360')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-600 to-yellow-600 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              <Globe className="w-5 h-5" />
              <span>Amazon 360 - Customer 360</span>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('interior-design')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              <Palette className="w-5 h-5" />
              <span>Interior Design Platform</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Amazon 360 Section */}
        <div id="amazon-360">
          <Amazon360Section />
        </div>

        {/* Project Hero */}
        <div id="interior-design">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-20"
          >
            <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-1 shadow-2xl">
              <div className="bg-white rounded-3xl p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                        <FolderKanban className="w-6 h-6 text-white" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-bold">LIVE</span>
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-3">{demoProject.name}</h2>
                    <p className="text-xl text-purple-600 font-semibold mb-4">{demoProject.tagline}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{demoProject.description}</p>
                    
                    <div className="flex flex-wrap gap-3">
                      <motion.a
                        href={demoProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
                      >
                        View Live Demo
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-purple-600 text-purple-600 font-semibold hover:bg-purple-50 transition-colors"
                      >
                        View Case Study
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Project Thumbnail */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                    <img 
                      src={demoProject.thumbnail}
                      alt={demoProject.name}
                      className="relative rounded-2xl shadow-2xl w-full h-[300px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl flex items-end p-6">
                      <div className="text-white">
                        <div className="flex items-center gap-2 mb-2">
                          <Eye className="w-4 h-4" />
                          <span className="text-sm font-semibold">12 Key Features</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-8 border-t border-gray-200">
                  <h3 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">Tech Stack</h3>
                  <div className="flex flex-wrap gap-3">
                    {demoProject.techStack.map((tech, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-50 border border-gray-200"
                      >
                        <tech.icon className="w-4 h-4" style={{ color: tech.color }} />
                        <span className="font-semibold text-gray-700">{tech.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Project Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Project Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Object.entries(demoProject.metrics).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {value}
                </div>
                <div className="text-sm text-gray-600 font-medium capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Feature Categories */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Feature Breakdown
              </span>
            </h2>
            <p className="text-gray-600 text-lg">Comprehensive feature set built in 4 weeks</p>
          </motion.div>

          <div className="space-y-16">
            {featureCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl"
                    style={{ background: category.gradient }}
                  >
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{category.title}</h3>
                </div>

                {/* Features in Category */}
                <div className="space-y-6">
                  {category.features.map((feature, featIndex) => (
                    <motion.div
                      key={featIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + featIndex * 0.1 }}
                      className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                    >
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* Feature Info */}
                        <div className="md:col-span-2">
                          <h4 className="text-2xl font-bold text-gray-900 mb-2">{feature.name}</h4>
                          <p className="text-gray-600 mb-6">{feature.description}</p>
                          
                          <div className="space-y-2">
                            {feature.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: category.gradient.match(/#[0-9a-f]{6}/i)?.[0] }} />
                                <span className="text-gray-700">{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Impact */}
                        <div className="bg-gradient-to-br from-gray-50 to-purple-50 rounded-xl p-6 border border-purple-100">
                          <div className="flex items-center gap-2 mb-3">
                            <TrendingUp className="w-5 h-5 text-purple-600" />
                            <h5 className="font-bold text-gray-900">Impact</h5>
                          </div>
                          <p className="text-lg font-semibold text-purple-700">{feature.impact}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-10 md:p-16 shadow-2xl text-white">
            <h2 className="text-3xl font-bold mb-8 text-center">Key Achievements</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center"
                >
                  <achievement.icon className="w-10 h-10 mx-auto mb-3 text-purple-400" />
                  <div className="text-3xl font-bold mb-2">{achievement.value}</div>
                  <div className="text-sm text-white/80">{achievement.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Development Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">4-Week Development Timeline</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { week: 'Week 1', focus: 'Design & Setup', tasks: ['Figma designs', 'Supabase setup', 'Auth system', 'Basic pages'] },
              { week: 'Week 2', focus: 'Core Features', tasks: ['Product catalog', 'Room customizer', 'Shopping cart', 'Checkout flow'] },
              { week: 'Week 3', focus: 'CRM & Analytics', tasks: ['Lead management', 'Order tracking', 'Analytics dashboard', 'Email campaigns'] },
              { week: 'Week 4', focus: 'Polish & Deploy', tasks: ['Mobile optimization', 'Testing', 'Performance tuning', 'Vercel deployment'] }
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-gray-900">{phase.week}</h3>
                </div>
                <p className="text-lg font-semibold text-purple-600 mb-4">{phase.focus}</p>
                <ul className="space-y-2">
                  {phase.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-500" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-10 md:p-16 border-2 border-purple-200"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-2xl font-bold">
              HS
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">HomeStyle Interior Design</h3>
              <p className="text-gray-600">E-commerce & CRM Platform</p>
            </div>
          </div>
          <blockquote className="text-2xl text-gray-800 leading-relaxed mb-6">
            "Using the Figma Make → Supabase → Vercel workflow, we went from concept to live production in just 4 weeks. The integrated CRM and analytics have transformed how we manage our business. We're processing 150+ orders per month with a 3-person team."
          </blockquote>
          <div className="flex items-center gap-2 text-purple-700 font-semibold">
            <Award className="w-5 h-5" />
            <span>4.8/5 average customer satisfaction</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}