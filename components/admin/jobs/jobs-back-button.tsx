'use client';

import { useRouter } from 'next/navigation';

import { readJobsNavigationState } from '@/lib/admin-jobs-navigation';

export function JobsBackButton({ openedRoute, label = 'Lavori', className = 'text-sm text-muted-foreground hover:text-foreground' }: Readonly<{ openedRoute: string; label?: string; className?: string }>) {
  const router = useRouter();

  function goBackToJobs() {
    const state = readJobsNavigationState();
    if (state?.openedRoute === openedRoute) {
      router.back();
      return;
    }
    router.push(state?.url || '/admin/jobs', { scroll: false });
  }

  return <button type="button" onClick={goBackToJobs} className={className}>← {label}</button>;
}
