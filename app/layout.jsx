import './globals.css';

export const metadata = {
  title: 'VPD Calculator',
  description: 'Vapor Pressure Deficit calculator for growers',
  manifest: '/manifest.json',   // optional, if we add a real manifest
  themeColor: '#10B981',
  appleWebApp: {
    capable: true,
    title: 'VPD Calc',
    statusBarStyle: 'black-translucent',
  },
  viewport: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no',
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
