-- Minimalna wersja: samą tabelę. Uruchom w Supabase SQL Editor.

-- Krok 1: Utwórz tabelę
CREATE TABLE IF NOT EXISTS public.class_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  volunteer_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  date date NOT NULL,
  summary text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Krok 2: Indeksy (opcjonalne, przyspieszają zapytania)
CREATE INDEX IF NOT EXISTS idx_class_reports_volunteer_id ON public.class_reports(volunteer_id);
CREATE INDEX IF NOT EXISTS idx_class_reports_class_id ON public.class_reports(class_id);

-- Krok 3: Włącz RLS
ALTER TABLE public.class_reports ENABLE ROW LEVEL SECURITY;

-- Krok 4: Polityki RLS – usuń stare i dodaj nowe
DROP POLICY IF EXISTS "Volunteers can insert own reports" ON public.class_reports;
DROP POLICY IF EXISTS "Volunteers can view own reports" ON public.class_reports;

-- INSERT: zalogowany użytkownik może dodać raport tylko dla siebie (volunteer_id = auth.uid())
CREATE POLICY "Volunteers can insert own reports"
  ON public.class_reports FOR INSERT
  TO authenticated
  WITH CHECK (
    (auth.uid())::uuid = volunteer_id
  );

-- SELECT: zalogowany użytkownik widzi tylko swoje raporty
CREATE POLICY "Volunteers can view own reports"
  ON public.class_reports FOR SELECT
  TO authenticated
  USING ((auth.uid())::uuid = volunteer_id);
