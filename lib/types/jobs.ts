import type { Database, Tables, TablesInsert, TablesUpdate } from '@/lib/database.types';

export type Job = Tables<'jobs'>;
export type JobEvent = Tables<'job_events'>;
export type JobInsert = TablesInsert<'jobs'>;
export type JobUpdate = TablesUpdate<'jobs'>;
export type JobStatus = Database['public']['Enums']['job_status'];
export type JobCategory = Database['public']['Enums']['job_category'];
export type JobEventType = Database['public']['Enums']['job_event_type'];

export const JOB_STATUSES = [
  'Preventivo',
  'In attesa',
  'Programmato',
  'In corso',
  'Completato',
  'Rifiutato',
] as const satisfies readonly JobStatus[];

export const JOB_CATEGORIES = [
  'Cartongesso',
  'Muratura',
  'Elettrico',
  'Idraulica',
  'Tinteggiatura',
  'Serramenti',
  'Climatizzazione',
  'Automazione tapparelle',
  'Montaggio mobili',
  'Manutenzione',
  'Altro',
] as const satisfies readonly JobCategory[];

export const JOB_EVENT_TYPES = [
  'Primo contatto',
  'Preventivo inviato',
  'Preventivo accettato',
  'Sopralluogo',
  'Lavoro programmato',
  'Lavoro iniziato',
  'Lavoro completato',
  'Pagamento ricevuto',
  'Nota di avanzamento',
] as const satisfies readonly JobEventType[];
