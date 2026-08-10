import { z } from 'zod';

import { JOB_CATEGORIES, JOB_STATUSES } from '@/lib/types/jobs';

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === null || value === undefined || (typeof value === 'string' && value.trim() === '') ? undefined : value),
    z.string().trim().max(max).optional()
  );

const optionalDate = z.preprocess(
  (value) => (value === null || value === undefined || (typeof value === 'string' && value.trim() === '') ? undefined : value),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data non valida').optional()
);

const optionalMoney = z.preprocess(
  (value) => {
    if (value === '' || value === null || value === undefined) return undefined;
    if (typeof value !== 'string') return value;
    const normalized = value.trim().replace(',', '.');
    return normalized === '' ? undefined : normalized;
  },
  z.coerce.number().finite().min(0).transform((value) => Math.round(value * 100) / 100).optional()
);

export const CreateJobSchema = z.object({
  cliente: z.string().trim().min(1, 'Inserisci il cliente').max(200),
  categoria: z.enum(JOB_CATEGORIES).optional(),
  descrizione: optionalText(2000),
  data_primo_contatto: optionalDate,
  data_lavoro: optionalDate,
  preventivo: optionalMoney,
  incassato: optionalMoney,
  ore_lavoro: optionalMoney,
  stato: z.enum(JOB_STATUSES),
  note: optionalText(4000),
});

export const UpdateJobSchema = CreateJobSchema.extend({
  jobId: z.string().uuid('ID lavoro non valido'),
});

export const UpdateJobStatusSchema = z.object({
  jobId: z.string().uuid('ID lavoro non valido'),
  stato: z.enum(JOB_STATUSES),
});

export const UpdateJobNoteSchema = z.object({
  jobId: z.string().uuid('ID lavoro non valido'),
  note: z.string().trim().max(4000, 'La nota è troppo lunga'),
});

export const CreateJobEventSchema = z.object({
  jobId: z.string().uuid('ID lavoro non valido'),
  event_type: z.string().min(1, 'Seleziona un evento'),
  event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data non valida'),
  note: z.string().trim().max(4000).optional(),
});

export type CreateJobInput = z.infer<typeof CreateJobSchema>;
