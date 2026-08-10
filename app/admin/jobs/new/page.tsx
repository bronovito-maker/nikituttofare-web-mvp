import Link from 'next/link';

import { NewJobForm } from '@/components/admin/jobs/new-job-form';

export default function NewJobPage() {
  return (
    <div className="p-4 pt-16 md:p-8 md:pt-8">
      <div className="mb-5 flex items-center gap-3">
        <Link href="/admin/jobs" className="text-sm text-muted-foreground hover:text-foreground">← Lavori</Link>
        <span className="text-muted-foreground">/</span>
        <h1 className="text-2xl font-bold text-foreground">Nuovo lavoro</h1>
      </div>
      <NewJobForm />
    </div>
  );
}
