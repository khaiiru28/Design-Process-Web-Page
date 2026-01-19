import { motion } from 'motion/react';
import { UserCheck, UserCog, Sparkles } from 'lucide-react';

export function RACIMatrix() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 mb-6">
          <UserCheck className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-semibold text-blue-600">Responsibility Matrix</span>
        </div>
        
        <h2 className="text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            RACI Model - Role Allocation
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Clear accountability framework defining who does what across the entire workflow
        </p>
      </div>

      {/* RACI Legend */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-8 border border-blue-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <UserCog className="w-7 h-7 text-purple-600" />
          RACI Framework Explained
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-5 border-2 border-green-500">
            <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-white text-xl font-bold mb-3">
              R
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Responsible</h4>
            <p className="text-sm text-gray-600">The person(s) who does the work to complete the task</p>
          </div>
          <div className="bg-white rounded-xl p-5 border-2 border-blue-500">
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center text-white text-xl font-bold mb-3">
              A
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Accountable</h4>
            <p className="text-sm text-gray-600">The person ultimately answerable for the task (only one per task)</p>
          </div>
          <div className="bg-white rounded-xl p-5 border-2 border-orange-500">
            <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center text-white text-xl font-bold mb-3">
              C
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Consulted</h4>
            <p className="text-sm text-gray-600">People whose opinions are sought; two-way communication</p>
          </div>
          <div className="bg-white rounded-xl p-5 border-2 border-purple-500">
            <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center text-white text-xl font-bold mb-3">
              I
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Informed</h4>
            <p className="text-sm text-gray-600">People who are kept up-to-date on progress; one-way communication</p>
          </div>
        </div>
      </div>

      {/* RACI Matrix */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <th className="px-6 py-4 text-left font-bold text-lg w-1/3">Activity / Task</th>
                <th className="px-4 py-4 text-center font-bold text-sm">Product Owner</th>
                <th className="px-4 py-4 text-center font-bold text-sm">Scrum Master</th>
                <th className="px-4 py-4 text-center font-bold text-sm">Design Lead</th>
                <th className="px-4 py-4 text-center font-bold text-sm">Developer</th>
                <th className="px-4 py-4 text-center font-bold text-sm">AI Specialist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {/* Sprint Planning Activities */}
              <tr className="bg-purple-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-purple-900 text-sm uppercase tracking-wide">
                  Sprint Planning Phase
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Define Sprint Goals</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Prioritize Product Backlog</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Story Estimation & Selection</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>

              {/* Design Phase Activities */}
              <tr className="bg-blue-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-blue-900 text-sm uppercase tracking-wide">
                  Design Phase
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Create UI/UX Designs (Figma)</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Design System Maintenance</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Design Review & Approval</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
              </tr>

              {/* Development Phase Activities */}
              <tr className="bg-green-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-green-900 text-sm uppercase tracking-wide">
                  Development Phase
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Code Generation (Figma Make)</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Feature Implementation</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Backend Integration (Supabase)</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Code Review</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Testing & Quality Assurance</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>

              {/* Deployment Phase Activities */}
              <tr className="bg-orange-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-orange-900 text-sm uppercase tracking-wide">
                  Deployment Phase
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Deployment Approval</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">CI/CD Pipeline Configuration</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Production Deployment (Vercel)</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Production Monitoring</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>

              {/* Sprint Review & Retrospective */}
              <tr className="bg-pink-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-pink-900 text-sm uppercase tracking-wide">
                  Sprint Review & Retrospective
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Sprint Demo Preparation</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-sm">A</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Story Acceptance</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Retrospective Facilitation</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Action Item Tracking</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
              </tr>

              {/* AI & Automation */}
              <tr className="bg-indigo-50">
                <td colSpan={6} className="px-6 py-3 font-bold text-indigo-900 text-sm uppercase tracking-wide">
                  AI & Automation Activities
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">AI Prompt Optimization</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">Workflow Automation (Make.com)</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-500 text-white font-bold text-sm">R</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-900">AI Code Quality Review</td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500 text-white font-bold text-sm">I</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">C</span></td>
                <td className="px-4 py-4 text-center"><span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">A/R</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
          <Sparkles className="w-7 h-7" />
          Key RACI Insights
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
            <h4 className="font-bold text-lg mb-2">✅ Clear Accountability</h4>
            <p className="text-white/90 text-sm">Each task has ONE person accountable (A), ensuring clear decision-making authority</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
            <h4 className="font-bold text-lg mb-2">🤝 Collaborative Execution</h4>
            <p className="text-white/90 text-sm">Multiple people can be responsible (R) for doing the work together</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
            <h4 className="font-bold text-lg mb-2">💡 Expert Input</h4>
            <p className="text-white/90 text-sm">Consulted (C) roles provide critical expertise and two-way feedback</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
            <h4 className="font-bold text-lg mb-2">📢 Transparent Communication</h4>
            <p className="text-white/90 text-sm">Informed (I) roles stay updated on progress and decisions</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
