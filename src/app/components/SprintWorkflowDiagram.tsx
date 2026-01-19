import { motion } from 'motion/react';
import { Calendar, MessageSquare, Palette, Code2, Rocket, Award, Repeat, ArrowRight, Presentation } from 'lucide-react';

export function SprintWorkflowDiagram() {
  const phases = [
    { 
      name: 'Planning', 
      icon: Calendar, 
      color: '#667eea',
      duration: '1 day',
      output: 'Sprint Backlog',
      week: 1
    },
    { 
      name: 'Daily Standup', 
      icon: MessageSquare, 
      color: '#f093fb',
      duration: 'Daily 15min',
      output: 'Team Sync',
      week: 'All'
    },
    { 
      name: 'Design Sprint', 
      icon: Palette, 
      color: '#4facfe',
      duration: '3-4 days',
      output: 'UI Components',
      week: 1
    },
    { 
      name: 'Development', 
      icon: Code2, 
      color: '#43e97b',
      duration: '8-10 days',
      output: 'Working Features',
      week: '1-2'
    },
    { 
      name: 'Mid-Sprint Demo', 
      icon: Presentation, 
      color: '#FF6B9D',
      duration: '1 hour',
      output: 'Progress Check',
      week: 2,
      isMilestone: true
    },
    { 
      name: 'Integration & Testing', 
      icon: Code2, 
      color: '#43e97b',
      duration: '5-6 days',
      output: 'Tested Code',
      week: '3-4'
    },
    { 
      name: 'Deploy', 
      icon: Rocket, 
      color: '#FFA000',
      duration: '1-2 days',
      output: 'Live in Production',
      week: 4
    },
    { 
      name: 'Sprint Review', 
      icon: Award, 
      color: '#667eea',
      duration: '1.5 hours',
      output: 'Stakeholder Feedback',
      week: 4
    },
    { 
      name: 'Retrospective', 
      icon: Repeat, 
      color: '#f093fb',
      duration: '1 hour',
      output: 'Action Items',
      week: 4
    }
  ];

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 mb-4">
          <Repeat className="w-5 h-5 text-purple-600" />
          <span className="font-bold text-purple-900">4-Week Sprint Cycle</span>
        </div>
        <p className="text-gray-600">Comprehensive sprint with mid-point demo and continuous delivery</p>
      </div>

      {/* Horizontal Flow - Desktop */}
      <div className="hidden lg:block mb-12">
        <div className="grid grid-cols-9 gap-4 relative mb-8">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`flex flex-col items-center ${phase.isMilestone ? 'col-span-1' : ''}`}
            >
              {/* Phase Node */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="cursor-pointer relative"
              >
                <div
                  className={`${phase.isMilestone ? 'w-20 h-20 border-4 border-white' : 'w-16 h-16'} rounded-2xl flex items-center justify-center text-white shadow-xl mb-3 relative z-10`}
                  style={{ backgroundColor: phase.color }}
                >
                  <phase.icon className={`${phase.isMilestone ? 'w-10 h-10' : 'w-8 h-8'}`} />
                </div>
                
                {/* Step number badge */}
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center text-xs font-bold shadow-lg z-20"
                  style={{ borderColor: phase.color, color: phase.color }}
                >
                  {index + 1}
                </div>

                {/* Milestone indicator */}
                {phase.isMilestone && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-pink-500 text-white text-xs font-bold rounded-full whitespace-nowrap">
                    Week {phase.week}
                  </div>
                )}
              </motion.div>

              {/* Phase Info */}
              <div className="text-center max-w-[90px]">
                <div className="font-bold text-gray-900 mb-1 text-xs leading-tight">{phase.name}</div>
                <div className="text-xs text-gray-600 mb-1">{phase.duration}</div>
                <div className="text-xs font-semibold px-2 py-1 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700">
                  {phase.output}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Week markers */}
        <div className="flex justify-between mb-8 px-4">
          {[1, 2, 3, 4].map((week) => (
            <div key={week} className="flex-1 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
                <Calendar className="w-4 h-4 text-purple-600" />
                <span className="font-bold text-purple-900">Week {week}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Loop back arrow */}
        <div className="flex items-center justify-center gap-3 pt-6 border-t border-gray-200">
          <div className="h-0.5 w-32 bg-gradient-to-r from-purple-400 to-pink-400" />
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowRight className="w-6 h-6 text-purple-600" style={{ transform: 'rotate(180deg)' }} />
          </motion.div>
          <span className="font-bold text-purple-900">Start Next Sprint</span>
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowRight className="w-6 h-6 text-purple-600" />
          </motion.div>
          <div className="h-0.5 w-32 bg-gradient-to-r from-pink-400 to-purple-400" />
        </div>
      </div>

      {/* Vertical Flow - Mobile/Tablet */}
      <div className="lg:hidden space-y-4">
        {phases.map((phase, index) => (
          <div key={index}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-2xl p-6 shadow-lg border hover:shadow-xl transition-shadow ${
                phase.isMilestone 
                  ? 'bg-gradient-to-r from-pink-50 to-purple-50 border-pink-300 border-2' 
                  : 'bg-gradient-to-r from-gray-50 to-white border-gray-100'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className={`${phase.isMilestone ? 'w-16 h-16' : 'w-14 h-14'} rounded-xl flex items-center justify-center text-white shadow-lg flex-shrink-0 relative`}
                  style={{ backgroundColor: phase.color }}
                >
                  <phase.icon className={`${phase.isMilestone ? 'w-8 h-8' : 'w-7 h-7'}`} />
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center text-xs font-bold shadow-md"
                    style={{ borderColor: phase.color, color: phase.color }}
                  >
                    {index + 1}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className={`font-bold text-gray-900 ${phase.isMilestone ? 'text-xl' : 'text-lg'}`}>
                      {phase.name}
                    </h3>
                    {phase.isMilestone && (
                      <span className="px-2 py-1 rounded-full bg-pink-500 text-white text-xs font-bold">
                        MILESTONE
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-700 font-semibold">
                      {phase.duration}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                      Week {phase.week}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Output: <span className="font-semibold text-purple-700">{phase.output}</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Arrow between phases */}
            {index < phases.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowRight className="w-6 h-6 text-gray-300 rotate-90" />
              </div>
            )}
          </div>
        ))}

        {/* Loop back indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: phases.length * 0.1 }}
          className="flex justify-center pt-4"
        >
          <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300">
            <Repeat className="w-5 h-5 text-purple-600" />
            <span className="font-bold text-purple-900">Start Next 4-Week Sprint</span>
          </div>
        </motion.div>
      </div>

      {/* 4-Week Sprint Timeline */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="text-center font-bold text-gray-900 mb-6">4-Week Sprint Timeline Breakdown</h3>
        
        {/* Week breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
            <div className="text-2xl font-bold text-purple-600 mb-2">Week 1</div>
            <div className="text-sm text-gray-700 space-y-1">
              <div>• Sprint Planning (Day 1)</div>
              <div>• Design Sprint (Days 1-4)</div>
              <div>• Development Starts (Day 3)</div>
              <div>• Daily Standups</div>
            </div>
          </div>
          
          <div className="p-6 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-300">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-2xl font-bold text-pink-600">Week 2</div>
              <Presentation className="w-5 h-5 text-pink-600" />
            </div>
            <div className="text-sm text-gray-700 space-y-1">
              <div>• Development Continues</div>
              <div className="font-bold text-pink-700">• Mid-Sprint Demo (Day 10)</div>
              <div>• Stakeholder Feedback</div>
              <div>• Adjust Priorities if Needed</div>
            </div>
          </div>
          
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
            <div className="text-2xl font-bold text-blue-600 mb-2">Week 3</div>
            <div className="text-sm text-gray-700 space-y-1">
              <div>• Integration Testing</div>
              <div>• Bug Fixes & Refinement</div>
              <div>• Performance Optimization</div>
              <div>• QA Testing</div>
            </div>
          </div>
          
          <div className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
            <div className="text-2xl font-bold text-green-600 mb-2">Week 4</div>
            <div className="text-sm text-gray-700 space-y-1">
              <div>• Final Testing</div>
              <div>• Production Deployment</div>
              <div>• Sprint Review (Demo)</div>
              <div>• Sprint Retrospective</div>
            </div>
          </div>
        </div>

        {/* Mid-Sprint Demo Highlight */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-6 border-2 border-pink-300">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500 flex items-center justify-center text-white flex-shrink-0">
              <Presentation className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg mb-2">Why Mid-Sprint Demo?</h4>
              <ul className="text-sm text-gray-700 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold">•</span>
                  <span><strong>Early Feedback:</strong> Get stakeholder input before final week</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold">•</span>
                  <span><strong>Course Correction:</strong> Adjust priorities based on progress</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold">•</span>
                  <span><strong>Risk Mitigation:</strong> Identify blockers early with 2 weeks left</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600 font-bold">•</span>
                  <span><strong>Team Alignment:</strong> Ensure everyone is on track for sprint goals</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
