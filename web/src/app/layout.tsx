import type { Metadata } from 'next'

import { AppShell } from '@/components/app-shell'
import { I18nProvider } from '@/components/i18n-provider'
import { LoginGate } from '@/components/login-gate'
import { ToastProvider } from '@/components/toast'
import './fonts.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'NEXORA 格界',
  description: 'NEXORA 格界 · 浏览器环境工作台',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <I18nProvider>
          <LoginGate>
            <ToastProvider>
              <AppShell>{children}</AppShell>
            </ToastProvider>
          </LoginGate>
        </I18nProvider>
      </body>
    </html>
  )
}
