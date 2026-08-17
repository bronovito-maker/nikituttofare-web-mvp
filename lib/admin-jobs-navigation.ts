export const SAVE_JOBS_NAVIGATION_EVENT = 'ntf:save-jobs-navigation';

const STORAGE_KEY = 'ntf_admin_jobs_navigation';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

export type JobsNavigationState = {
  anchorJobId: string | null;
  anchorOffset: number;
  category: string;
  openedRoute: string | null;
  order: 'asc' | 'desc';
  query: string;
  savedAt: number;
  scrollTarget: 'page' | 'table';
  scrollTop: number;
  status: string;
  url: string;
};

export function readJobsNavigationState() {
  if (typeof window === 'undefined') return null;
  try {
    const state = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null') as JobsNavigationState | null;
    if (!state || Date.now() - state.savedAt > MAX_AGE_MS || !state.url.startsWith('/admin/jobs')) return null;
    return state;
  } catch {
    return null;
  }
}

export function writeJobsNavigationState(state: JobsNavigationState) {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function markJobsNavigationDestination(openedRoute: string) {
  const state = readJobsNavigationState();
  if (!state) return false;
  writeJobsNavigationState({ ...state, openedRoute, savedAt: Date.now() });
  return true;
}

export function clearJobsNavigationDestination() {
  const state = readJobsNavigationState();
  if (state?.openedRoute) writeJobsNavigationState({ ...state, openedRoute: null });
}
