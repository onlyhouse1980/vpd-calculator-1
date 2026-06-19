import './globals.css';

export const viewport = {
  themeColor: '#10B981',
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
};

export const metadata = {
  title: 'VPD Calculator',
  description: 'Vapor Pressure Deficit calculator for growers',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'VPD Calc',
    statusBarStyle: 'black-translucent',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-zinc-950 text-zinc-50">
      <body className="min-h-screen flex flex-col font-sans antialiased bg-gradient-to-b from-zinc-900 to-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}
