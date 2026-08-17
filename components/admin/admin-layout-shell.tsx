'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BarChart3, BriefcaseBusiness, LayoutGrid, Menu, Plus } from 'lucide-react';

import { SidebarNav } from '@/components/admin/sidebar-nav';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SAVE_JOBS_NAVIGATION_EVENT } from '@/lib/admin-jobs-navigation';

const bottomItems = [
  { icon: LayoutGrid, label: 'Dashboard', href: '/admin' },
  { icon: BriefcaseBusiness, label: 'Lavori', href: '/admin/jobs' },
  { icon: BarChart3, label: 'Statistiche', href: '/admin/statistics' },
];

function getPageTitle(pathname: string) {
  if (pathname === '/admin') return 'Dashboard';
  if (pathname === '/admin/jobs/new') return 'Nuovo lavoro';
  if (pathname === '/admin/jobs/trash') return 'Cestino';
  if (pathname.startsWith('/admin/jobs/')) return 'Dettaglio lavoro';
  if (pathname === '/admin/jobs') return 'Lavori';
  if (pathname === '/admin/statistics') return 'Statistiche';
  if (pathname === '/admin/imports') return 'Importa lavori';
  if (pathname === '/admin/settings') return 'Impostazioni';
  if (pathname === '/admin/technicians') return 'Tecnici';
  return 'NTF Admin';
}

function isBottomItemActive(pathname: string, href: string) {
  if (href === '/admin') return pathname === href;
  if (href === '/admin/jobs') return pathname.startsWith(href);
  return pathname === href;
}

export function AdminLayoutShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  useEffect(() => {
    setIsSidebarExpanded(window.localStorage.getItem('ntf_admin_sidebar_expanded') === 'true');
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/admin-sw.js').catch(() => undefined);
    }
  }, []);

  function toggleSidebar() {
    setIsSidebarExpanded((current) => {
      const next = !current;
      window.localStorage.setItem('ntf_admin_sidebar_expanded', String(next));
      return next;
    });
  }

  function rememberListBeforeCreatingJob() {
    if (pathname === '/admin/jobs') window.dispatchEvent(new CustomEvent(SAVE_JOBS_NAVIGATION_EVENT, { detail: { openedRoute: 'new' } }));
  }

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-muted/25">
      <aside className={`relative z-40 hidden flex-none flex-col border-r bg-card transition-[width] duration-200 ease-out lg:flex ${isSidebarExpanded ? 'w-64' : 'w-[76px]'}`}>
        <SidebarNav expanded={isSidebarExpanded} onToggleExpanded={toggleSidebar} />
      </aside>

      <main className="relative flex h-dvh min-w-0 flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-30 flex h-[calc(3.75rem+env(safe-area-inset-top))] flex-none items-end border-b bg-background/95 px-3 pb-2 backdrop-blur lg:hidden">
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 rounded-xl" aria-label="Apri menu"><Menu className="h-6 w-6" /></Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[88%] max-w-[340px] border-r bg-card p-0 text-foreground">
              <SheetTitle className="sr-only">Navigazione amministrazione</SheetTitle>
              <SidebarNav expanded onLinkClick={() => setIsMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="ml-2 min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">NTF Admin</p><p className="truncate text-base font-bold text-foreground">{getPageTitle(pathname)}</p></div>
          <Button asChild size="icon" className="h-11 w-11 shrink-0 rounded-xl shadow-sm"><Link href="/admin/jobs/new" aria-label="Nuovo lavoro" onClick={rememberListBeforeCreatingJob}><Plus className="h-5 w-5" /></Link></Button>
        </header>

        <div data-admin-scroll-container className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-0">{children}</div>

        <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden" aria-label="Navigazione rapida">
          <div className="mx-auto grid h-[4.75rem] max-w-lg grid-cols-4 items-center">
            {bottomItems.slice(0, 2).map((item) => {
              const active = isBottomItemActive(pathname, item.href);
              return <Link key={item.href} href={item.href} className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold ${active ? 'text-primary' : 'text-muted-foreground'}`}><item.icon className="h-5 w-5" /><span>{item.label}</span></Link>;
            })}
            <Link href="/admin/jobs/new" onClick={rememberListBeforeCreatingJob} className="flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold text-primary"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20"><Plus className="h-6 w-6" /></span><span>Nuovo</span></Link>
            {bottomItems.slice(2).map((item) => {
              const active = isBottomItemActive(pathname, item.href);
              return <Link key={item.href} href={item.href} className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold ${active ? 'text-primary' : 'text-muted-foreground'}`}><item.icon className="h-5 w-5" /><span>{item.label}</span></Link>;
            })}
          </div>
        </nav>
      </main>
    </div>
  );
}
