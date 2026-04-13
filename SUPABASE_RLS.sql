ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_select_own_demo_sessions"
ON demo_sessions
FOR SELECT
USING (auth.uid()::text = "userId");

CREATE POLICY "users_select_own_contacts"
ON contacts
FOR SELECT
USING (auth.uid()::text = "userId");

CREATE POLICY "admins_manage_demo_sessions"
ON demo_sessions
FOR ALL
USING (
  EXISTS (
    SELECT 1
    FROM users
    WHERE users.id = auth.uid()::text
      AND users.role = 'ADMIN'
  )
);
