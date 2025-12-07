'use client'

import Sidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import ChatAssistant from '@/components/ChatAssistant'

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Sidebar />
      <div className="ml-[260px]">
        <TopNav />
        <main className="p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-white">AI Assistant</h1>
            <p className="text-slate-400">
              Your AI assistant is available via the chat button in the bottom-right corner of the screen.
            </p>

            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50">
              <h2 className="text-xl font-semibold mb-4 text-blue-400">How to Use</h2>
              <ul className="space-y-2 text-slate-400">
                <li>• Click the chat button (💬) in the bottom-right corner</li>
                <li>• Ask questions about your tasks, KPIs, or productivity</li>
                <li>• Get help with workflow optimization</li>
                <li>• Request insights on your data</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-6 border border-slate-700/50">
              <h2 className="text-xl font-semibold mb-4 text-blue-400">Example Questions</h2>
              <div className="space-y-3">
                {[
                  'What tasks do I have pending?',
                  'How can I improve my productivity?',
                  'Show me insights on my KPIs',
                  'Help me prioritize my tasks',
                  'What\'s my completion rate?',
                ].map((question, idx) => (
                  <div key={idx} className="p-3 bg-slate-900/50 rounded border border-slate-700/30">
                    <p className="text-sm text-slate-300">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
      <ChatAssistant />
    </div>
  )
}
