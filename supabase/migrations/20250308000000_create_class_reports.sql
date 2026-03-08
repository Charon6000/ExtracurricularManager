-- Tabela raportów z zajęć (wolontariusz podsumowuje przeprowadzone lekcje)
CREATE TABLE IF NOT EXISTS class_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  volunteer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  date date NOT NULL,
  summary text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_class_reports_volunteer_id ON class_reports(volunteer_id);
CREATE INDEX IF NOT EXISTS idx_class_reports_class_id ON class_reports(class_id);
CREATE INDEX IF NOT EXISTS idx_class_reports_date ON class_reports(date);

-- RLS: wolontariusz widzi/edyuje tylko swoje raporty
ALTER TABLE class_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Volunteers can insert own reports"
  ON class_reports FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = volunteer_id
    AND EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('volunteer', 'admin', 'superadmin'))
  );

CREATE POLICY "Volunteers can view own reports"
  ON class_reports FOR SELECT
  TO authenticated
  USING (
    volunteer_id = auth.uid()
    OR EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'superadmin'))
  );
