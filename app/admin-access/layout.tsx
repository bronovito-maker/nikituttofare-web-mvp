import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accesso amministrativo | NikiTuttoFare',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function AdminAccessLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
