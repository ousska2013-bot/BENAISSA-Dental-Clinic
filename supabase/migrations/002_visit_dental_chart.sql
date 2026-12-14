-- BENAISSA Dental Clinic: extend visit notes with a per-visit dental chart.
-- Safe to run on an existing database: does not drop or overwrite existing visit data.

alter table public.visit_notes
  add column if not exists tooth_chart jsonb not null
  default '{"teeth": []}'::jsonb;

comment on column public.visit_notes.tooth_chart is
  'Dental chart state for this visit, stored as JSON; each visit note keeps its own snapshot.';

-- Keep a fast patient-history lookup ordered by visit date.
create index if not exists visit_notes_patient_history_idx
  on public.visit_notes (patient_id, created_at desc);

-- Existing visit_notes RLS policies remain in place:
-- admin can read all; a doctor can access notes only for patients assigned to that doctor;
-- patients can read their own notes.
