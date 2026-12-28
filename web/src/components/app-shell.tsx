'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarClock, Copy, Layers, LogOut, Puzzle, Settings, Network, Trash2, Users, Shield } from 'lucide-react'

import { useI18n } from '@/components/i18n-provider'
import { LanguageSelector } from '@/components/language-selector'
import { useAuth } from '@/components/login-gate'
import { systemAPI } from '@/lib/api'

const NAV = [
  { href: '/', label: 'Profiles', icon: Users },
  { href: '/proxies/', label: 'Proxy library', icon: Network },
  { href: '/templates/', label: 'Templates', icon: Copy },
  { href: '/extensions/', label: 'Extensions', icon: Puzzle },
  { href: '/groups/', label: 'Groups', icon: Layers },
  { href: '/schedules/', label: 'Schedules', icon: CalendarClock },
  { href: '/trash/', label: 'Trash', icon: Trash2 },
  { href: '/access/', label: 'Access and activity', icon: Shield },
  { href: '/settings/', label: 'Settings', icon: Settings },
]

/** Fixed rail + scrollable work area. The rail never scrolls. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n()
  const pathname = usePathname()
  // trailingSlash is on for the static export, so normalise before comparing.
  const current = pathname.replace(/\/+$/, '') || '/'
  const [address, setAddress] = useState<string | null>(null)
  const { username, logout, canManageAccess, role } = useAuth()

  useEffect(() => {
    // Report where the server actually is rather than assuming loopback.
    if (!canManageAccess) return
    systemAPI
      .config()
      .then((config) => setAddress(`${config.host}:${config.port}`))
      .catch(() => setAddress(null))
  }, [canManageAccess])

  return (
    <div className="flex h-screen">
      <aside className="flex w-[196px] shrink-0 flex-col border-r border-line bg-surface">
        <div className="flex h-[52px] items-center gap-2.5 border-b border-line px-4">
          <Wordmark />
        </div>

        <nav className="flex flex-col gap-px p-2">
          {NAV.filter(item => canManageAccess || item.href === '/' || (role === 'operator' && item.href === '/schedules/')).map(({ href, label, icon: Icon }) => {
            const target = href.replace(/\/+$/, '') || '/'
            const active = current === target
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2.5 rounded-md px-2.5 py-1.5 transition-colors ${
                  active
                    ? 'bg-raised text-ink'
                    : 'text-ink-dim hover:bg-raised/60 hover:text-ink'
                }`}
              >
                <Icon size={15} strokeWidth={1.75} className={active ? 'text-signal' : ''} />
                {t(label)}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto">
          <div className="px-4 py-3"><LanguageSelector /></div>
          {username && (
            <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-2">
              <span className="truncate text-ink-dim" title={username}>
                {username}
              </span>
              <button
                type="button"
                onClick={logout}
                aria-label={t('Log out')}
                title={t('Log out')}
                className="rounded p-1 text-ink-faint transition-colors hover:bg-raised hover:text-ink"
              >
                <LogOut size={14} strokeWidth={1.75} />
              </button>
            </div>
          )}
          <div className="px-4 py-3 font-mono text-[11px] text-ink-faint">{address ?? '—'}</div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">{canManageAccess || current === '/' || (role === 'operator' && current === '/schedules') ? children : <div className="p-6" role="alert">{t('Access denied')}</div>}</main>
    </div>
  )
}

/**
 * The NEXORA mark: an open window frame around a continuous N — many
 * independent browser spaces under one control surface. Drawn inline.
 */
function Wordmark() {
  return (
    <>
      <svg width="20" height="20" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="nexora-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#16B8F3" />
            <stop offset="0.52" stopColor="#3268F5" />
            <stop offset="1" stopColor="#7652E8" />
          </linearGradient>
        </defs>
        <path d="M28 12 H66 Q88 12 88 34 V66 Q88 88 66 88 H34 Q12 88 12 66 V36" stroke="url(#nexora-mark)" strokeWidth="9" strokeLinecap="round" />
        <path d="M31 68 V33 L69 68 V32" stroke="url(#nexora-mark)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="12" r="4.5" fill="#16B8F3" />
      </svg>
      <span className="flex items-baseline gap-1.5">
        <span className="text-[13px] font-semibold tracking-[0.12em]">NEXORA</span>
        <span className="text-[11px] text-ink-dim">格界</span>
      </span>
    </>
  )
}
