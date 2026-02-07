export const metadata = {
  title: 'AI Training Platform - 30 Days to Expert',
  description: 'Complete AI/ML curriculum with real lessons and exercises',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <style>{`
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0a0a0f; color: #fff; }
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: #1a1a2e; }
          ::-webkit-scrollbar-thumb { background: #4c3dd0; border-radius: 4px; }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
