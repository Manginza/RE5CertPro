-- Production update for databases that already applied the original RE1 seeds.
-- Safe to re-run: updates by question_number.

UPDATE public.re1_questions
SET
  option_a = 'R800,000',
  option_b = 'R1,000,000',
  option_c = 'R3,500,000',
  option_d = 'There is no monetary limit',
  correct_answer = 'C',
  explanation = 'For complaints received on or after 1 July 2024, Ombud Council Rules 2024 Rule 4(1)(e) cap the FAIS Ombud at R3,500,000. R800,000 was the historical pre-1 July 2024 cap. A higher claim may proceed only if the respondent agrees in writing or the complainant abandons the excess in writing.',
  legislative_ref = 'Ombud Council Rules 2024 Rule 4(1)(e)'
WHERE question_number = 26;

UPDATE public.re1_questions
SET option_c = 'Yes, but only for amounts over R3,500,000'
WHERE question_number = 31;

UPDATE public.re1_questions
SET explanation = 'Statements i, ii and iii are correct. Statement iv is wrong — the Ombud''s monetary jurisdiction is capped at R3,500,000 for complaints received on or after 1 July 2024 (R800,000 was the historical cap).'
WHERE question_number = 32;

UPDATE public.re1_questions
SET
  option_a = 'R800,000.',
  option_b = 'R1,000,000.',
  option_c = 'R3,500,000.',
  option_d = 'There is no monetary cap.',
  correct_answer = 'C',
  explanation = 'For complaints received on or after 1 July 2024, the Ombud may award up to R3,500,000 per determination under Rule 4(1)(e). Claims above that may proceed only if the respondent agrees in writing or the complainant abandons the excess in writing. R800,000 was the historical cap.',
  legislative_ref = 'Ombud Council Rules 2024 Rule 4(1)(e)'
WHERE question_number = 176;
