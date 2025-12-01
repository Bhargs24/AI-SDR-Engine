'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  { name: 'Generate', href: '/' },
  { name: 'Workflow', href: '/feed' },
  { name: 'Leads', href: '/leads' },
  { name: 'Calendar', href: '/calendar' },
  { name: 'Export', href: '/export' },
  { name: 'Analytics', href: '/roi' },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-white">
      {/* Demo Banner - Minimal */}
      <div className="bg-black text-white text-center py-2 text-xs font-medium border-b border-neutral-800">
        Demo Environment
      </div>

      {/* Header - Clean Minimal */}
      <header className="border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-base font-semibold tracking-tight text-neutral-900">AI SDR Engine</h1>
              
              {/* Tabs in header */}
              <nav className="hidden md:flex items-center gap-1">
                {tabs.map((tab) => {
                  const isActive = pathname === tab.href
                  return (
                    <Link
                      key={tab.name}
                      href={tab.href}
                      className={`
                        px-3 py-1.5 text-sm font-medium rounded-md transition-colors
                        ${isActive
                          ? 'bg-neutral-100 text-neutral-900'
                          : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                        }
                      `}
                    >
                      {tab.name}
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span>Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {children}
      </main>
    </div>
  )
}
