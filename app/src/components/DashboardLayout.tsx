'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { name: 'Launchpad', href: '/', icon: '🚀' },
  { name: 'Workflow', href: '/feed', icon: '⚡' },
  { name: 'Leads', href: '/leads', icon: '👥' },
  { name: 'Calendar', href: '/calendar', icon: '📅' },
  { name: 'Export', href: '/export', icon: '📦' },
  { name: 'ROI', href: '/roi', icon: '📊' },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      {/* Demo Mode Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-2.5 text-sm font-medium shadow-sm">
        <span className="inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Demo Mode — No messages are actually sent
        </span>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-slate-200/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">AI</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">AI SDR Engine</h1>
                <p className="text-xs text-slate-500 font-medium">Multichannel AI Outreach</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-emerald-700">Operational</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <nav className="bg-white/60 backdrop-blur-sm border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const isActive = pathname === tab.href
              return (
                <Link
                  key={tab.name}
                  href={tab.href}
                  className={`
                    relative px-4 py-3.5 font-medium text-sm transition-all duration-200
                    ${isActive
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-slate-900'
                    }
                  `}
                >
                  <span className="flex items-center gap-2">
                    <span className={isActive ? 'scale-110' : 'opacity-70'}>{tab.icon}</span>
                    {tab.name}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/40 backdrop-blur-sm border-t border-slate-200/60 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <span>Powered by</span>
            <span className="font-semibold text-slate-700">Next.js</span>
            <span>•</span>
            <span className="font-semibold text-slate-700">Prisma</span>
            <span>•</span>
            <span className="font-semibold text-slate-700">OpenAI</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
