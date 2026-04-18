import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JuanMa Crypto | Promociona tu Proyecto Web3',
  description: '¿Quieres promocionar tu proyecto crypto o juego Web3? Abre una oportunidad conmigo. YouTube, Telegram y más.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
