-- Migration: add_rls_policies
-- Version: 20260307231429

-- Helper: funkcja do pobrania roli uzytkownika
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$;

-- PROFILES
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "Superadmin can view all profiles"
  ON profiles FOR SELECT
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Superadmin can manage profiles"
  ON profiles FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (id = auth.uid());

-- STUDENTS
CREATE POLICY "Superadmin full access to students"
  ON students FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Parent can view own children"
  ON students FOR SELECT
  USING (parent_id = auth.uid());

CREATE POLICY "Volunteer can view assigned students"
  ON students FOR SELECT
  USING (volunteer_id = auth.uid());

-- CLASSES
CREATE POLICY "Anyone authenticated can view classes"
  ON classes FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Superadmin can manage classes"
  ON classes FOR ALL
  USING (get_user_role() = 'superadmin');

-- CLASS_SESSIONS
CREATE POLICY "Anyone authenticated can view sessions"
  ON class_sessions FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Superadmin can manage sessions"
  ON class_sessions FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Volunteer can manage own class sessions"
  ON class_sessions FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM classes
      WHERE classes.id = class_sessions.class_id
      AND classes.volunteer_id = auth.uid()
    )
  );

-- CLASS_ENROLLMENTS
CREATE POLICY "Anyone authenticated can view enrollments"
  ON class_enrollments FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Superadmin can manage enrollments"
  ON class_enrollments FOR ALL
  USING (get_user_role() = 'superadmin');

-- ATTENDANCE
CREATE POLICY "Superadmin full access to attendance"
  ON attendance FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Volunteer can manage attendance for own sessions"
  ON attendance FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM class_sessions cs
      JOIN classes c ON c.id = cs.class_id
      WHERE cs.id = attendance.session_id
      AND c.volunteer_id = auth.uid()
    )
  );

CREATE POLICY "Parent can view own children attendance"
  ON attendance FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM students
      WHERE students.id = attendance.student_id
      AND students.parent_id = auth.uid()
    )
  );

-- ANNOUNCEMENTS
CREATE POLICY "Superadmin can manage announcements"
  ON announcements FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Users can view targeted announcements"
  ON announcements FOR SELECT
  USING (
    target_role = 'all'
    OR target_role = get_user_role()
    OR target_user_id = auth.uid()
  );

-- FORUM_POSTS
CREATE POLICY "Anyone authenticated can view forum"
  ON forum_posts FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Anyone authenticated can create posts"
  ON forum_posts FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL AND author_id = auth.uid());

CREATE POLICY "Authors can update own posts"
  ON forum_posts FOR UPDATE
  USING (author_id = auth.uid());

CREATE POLICY "Superadmin can manage forum"
  ON forum_posts FOR ALL
  USING (get_user_role() = 'superadmin');

-- ABSENCES
CREATE POLICY "Superadmin full access to absences"
  ON absences FOR ALL
  USING (get_user_role() = 'superadmin');

CREATE POLICY "Users can manage own absences"
  ON absences FOR ALL
  USING (reporter_id = auth.uid());

-- ALERT_SETTINGS
CREATE POLICY "Parent can manage own alert settings"
  ON alert_settings FOR ALL
  USING (parent_id = auth.uid());

CREATE POLICY "Superadmin can view alert settings"
  ON alert_settings FOR SELECT
  USING (get_user_role() = 'superadmin');
