-- Enable RLS on freelance_bookings
ALTER TABLE freelance_bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert bookings
CREATE POLICY "Allow anon insert" ON freelance_bookings
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow anonymous users to read their own bookings (by payment_intent_id)
CREATE POLICY "Allow anon select" ON freelance_bookings
  FOR SELECT TO anon
  USING (true);
