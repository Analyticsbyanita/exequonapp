'use client'

import { motion } from 'framer-motion'

interface Project {
  id: string
  name: string
  progress: number
  dueDate: string
  status: string
}

const projects: Project[] = [
  { id: '1', name: 'Website Redesign', progress: 75, dueDate: 'Dec 15', status: 'In Progress' },
  { id: '2', name: 'Mobile App Update', progress: 45, dueDate: 'Dec 20', status: 'In Progress' },
  { id: '3', name: 'Marketing Campaign', progress: 30, dueDate: 'Dec 25', status: 'Planning' },
  { id: '4', name: 'Q4 Report', progress: 90, dueDate: 'Dec 10', status: 'Review' },
  { id: '5', name: 'Client Onboarding', progress: 60, dueDate: 'Dec 18', status: 'In Progress' },
]

export default function UpcomingProjects() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Upcoming Projects</h3>
        <button className="text-sm text-blue-400 hover:text-blue-300">View All</button>
      </div>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/30 hover:border-slate-600/50 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-white">{project.name}</h4>
              <span className={`text-xs px-2 py-1 rounded-full ${
                project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                project.status === 'Planning' ? 'bg-purple-500/20 text-purple-400' :
                'bg-green-500/20 text-green-400'
              }`}>
                {project.status}
              </span>
            </div>
            <div className="mb-2">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                />
              </div>
            </div>
            <p className="text-xs text-slate-500">Due: {project.dueDate}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}



