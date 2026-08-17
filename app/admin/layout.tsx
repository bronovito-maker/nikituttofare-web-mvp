import type { Metadata, Viewport } from 'next';

import { AdminLayoutShell } from '@/components/admin/admin-layout-shell';

export const metadata: Metadata = {
  title: 'Admin Dashboard | NikiTuttoFare',
  description: 'Pannello di amministrazione per lo storico lavori di NikiTuttoFare',
  applicationName: 'NTF Admin',
  manifest: '/admin-manifest.webmanifest',
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    title: 'NTF Admin',
    statusBarStyle: 'black-translucent',
  },
  icons: {
    icon: [
      { url: '/admin-icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/admin-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/admin-icon-192.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f172a',
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminLayoutShell>{children}</AdminLayoutShell>;
}
