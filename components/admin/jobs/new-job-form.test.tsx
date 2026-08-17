import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { fireEvent, waitFor } from '@testing-library/dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { readJobsNavigationState, writeJobsNavigationState } from '@/lib/admin-jobs-navigation';

const mocks = vi.hoisted(() => ({
  createJob: vi.fn(),
  replace: vi.fn(),
  searchJobCustomers: vi.fn().mockResolvedValue({ customers: [] }),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ back: vi.fn(), push: vi.fn(), replace: mocks.replace }),
}));

vi.mock('@/lib/actions/jobs-actions', () => ({
  createJob: mocks.createJob,
  searchJobCustomers: mocks.searchJobCustomers,
}));

import { NewJobForm } from '@/components/admin/jobs/new-job-form';

describe('NewJobForm navigation', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    window.sessionStorage.clear();
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it('sostituisce il form con il dettaglio e conserva il ritorno alla lista', async () => {
    writeJobsNavigationState({
      anchorJobId: 'existing-job',
      anchorOffset: 32,
      category: 'Tutte',
      openedRoute: 'new',
      order: 'desc',
      query: '',
      savedAt: Date.now(),
      scrollTarget: 'table',
      scrollTop: 1700,
      status: 'Tutti',
      url: '/admin/jobs',
    });
    mocks.createJob.mockResolvedValue({ success: true, jobId: 'created-job' });

    await act(async () => root.render(<NewJobForm />));
    const form = container.querySelector('form');
    expect(form).not.toBeNull();

    await act(async () => fireEvent.submit(form!));

    await waitFor(() => expect(mocks.replace).toHaveBeenCalledWith('/admin/jobs/created-job'));
    expect(readJobsNavigationState()).toMatchObject({ openedRoute: 'created-job', scrollTop: 1700 });
  });
});
