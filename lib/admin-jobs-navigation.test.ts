import { beforeEach, describe, expect, it } from 'vitest';

import {
  clearJobsNavigationDestination,
  markJobsNavigationDestination,
  readJobsNavigationState,
  type JobsNavigationState,
  writeJobsNavigationState,
} from '@/lib/admin-jobs-navigation';

function createState(overrides: Partial<JobsNavigationState> = {}): JobsNavigationState {
  return {
    anchorJobId: 'job-1',
    anchorOffset: 24,
    category: 'Tutte',
    openedRoute: 'job-1',
    order: 'desc',
    query: 'cliente',
    savedAt: Date.now(),
    scrollTarget: 'page',
    scrollTop: 1450,
    status: 'Completato',
    url: '/admin/jobs?stato=Completato',
    ...overrides,
  };
}

describe('admin jobs navigation state', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('conserva filtri, ricerca, ancora e posizione di scroll', () => {
    const state = createState();
    writeJobsNavigationState(state);
    expect(readJobsNavigationState()).toEqual(state);
  });

  it('aggiorna la destinazione dopo la creazione senza perdere la posizione', () => {
    writeJobsNavigationState(createState({ openedRoute: 'new' }));
    expect(markJobsNavigationDestination('created-job')).toBe(true);
    expect(readJobsNavigationState()).toMatchObject({ openedRoute: 'created-job', scrollTop: 1450 });
  });

  it('azzera solo la destinazione quando la lista viene riaperta', () => {
    writeJobsNavigationState(createState());
    clearJobsNavigationDestination();
    expect(readJobsNavigationState()).toMatchObject({ openedRoute: null, query: 'cliente', scrollTop: 1450 });
  });

  it('ignora uno stato scaduto', () => {
    writeJobsNavigationState(createState({ savedAt: Date.now() - 13 * 60 * 60 * 1000 }));
    expect(readJobsNavigationState()).toBeNull();
  });
});
