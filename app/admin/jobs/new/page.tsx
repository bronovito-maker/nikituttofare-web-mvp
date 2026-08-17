import { NewJobForm } from '@/components/admin/jobs/new-job-form';
import { JobsBackButton } from '@/components/admin/jobs/jobs-back-button';

export default function NewJobPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-5 flex items-center gap-3">
        <JobsBackButton openedRoute="new" />
        <span className="text-muted-foreground">/</span>
        <h1 className="text-2xl font-bold text-foreground">Nuovo lavoro</h1>
      </div>
      <NewJobForm />
    </div>
  );
}
