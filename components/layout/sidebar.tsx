'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Building2,
  GitBranch,
  Lightbulb,
  BarChart3,
  TrendingUp,
  Briefcase,
  ChevronRight,
  Zap,
} from 'lucide-react'

const navItems = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Clientes',
    href: '/clients',
    icon: Building2,
  },
  {
    title: 'Processos',
    href: '/processes',
    icon: GitBranch,
  },
  {
    title: 'Oportunidades',
    href: '/opportunities',
    icon: Lightbulb,
  },
  {
    title: 'Pipeline',
    href: '/pipeline',
    icon: TrendingUp,
  },
  {
    title: 'Indicadores',
    href: '/indicators',
    icon: BarChart3,
  },
  {
    title: 'Portfólio',
    href: '/portfolio',
    icon: Briefcase,
  },
  {
    title: 'Priorização',
    href: '/prioritization',
    icon: Zap,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 bg-slate-900 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
            <GitBranch className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">ProcessFlow</p>
            <p className="text-xs text-slate-400">Gestão de Processos</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150',
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{item.title}</span>
              {isActive && <ChevronRight className="w-3 h-3 opacity-60" />}
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="px-3 py-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
          <div className="w-7 h-7 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-semibold text-white">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white truncate">Ana Silva</p>
            <p className="text-xs text-slate-400 truncate">Consultora Sênior</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
