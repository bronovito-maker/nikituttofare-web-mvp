import { z } from 'zod';

import { JOB_CATEGORIES, JOB_STATUSES } from '@/lib/types/jobs';

const optionalImportText = z.preprocess(
  (value) => (value === null || (typeof value === 'string' && value.trim() === '') ? undefined : value),
  z.string().trim().optional()
);

export const ImportCandidateSchema = z.object({
  source_type: z.string().trim().min(1),
  source_file: z.string().trim().min(1),
  source_fingerprint: z.string().trim().min(1),
  cliente: z.string().trim().min(1).max(200),
  descrizione: optionalImportText,
  categoria: z.preprocess(
    (value) => (value === '' || value === null ? undefined : value),
    z.enum(JOB_CATEGORIES).optional()
  ),
  stato_suggerito: z.preprocess(
    (value) => (value === '' || value === null ? undefined : value),
    z.enum(JOB_STATUSES).optional()
  ),
  data_primo_contatto: optionalImportText,
  data_lavoro: optionalImportText,
  preventivo_euro: z.number().finite().min(0).nullable().optional(),
  incassato_euro: z.number().finite().min(0).nullable().optional(),
  materiali: z.array(z.record(z.string(), z.unknown())).nullable().optional(),
  ore_lavoro: z.number().finite().min(0).nullable().optional(),
  note: optionalImportText,
  confidence: z.number().finite().min(0).max(1),
  source_reference: optionalImportText,
  warnings: z.array(z.string()).optional(),
  evidence: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const ImportEnvelopeSchema = z.object({
  schema_version: z.number().int().positive(),
  source_type: z.string().trim().min(1),
  source_file: z.string().trim().min(1),
  source_fingerprint: z.string().trim().min(1),
  jobs: z.array(ImportCandidateSchema).min(1),
});

export type ImportEnvelope = z.infer<typeof ImportEnvelopeSchema>;
export type ImportCandidate = z.infer<typeof ImportCandidateSchema>;
