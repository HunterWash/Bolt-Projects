-- Create Door Orders and Inspections Tables
--
-- Summary
-- This migration creates two main tables for managing door orders and inspections for a door service business.
--
-- New Tables
--
-- door_orders
-- - id (uuid, primary key) - Unique identifier for each order
-- - order_date (date) - Date the order was placed
-- - customer_name (text) - Name of the customer
-- - service_address (text) - Address where door will be installed
-- - phone (text) - Customer contact number
-- - door_size (text) - Dimensions of the door
-- - door_model (text) - Model/type of door
-- - color (text) - Color choice for the door
-- - notes (text) - Additional notes or special instructions
-- - created_at (timestamptz) - Timestamp when record was created
-- - updated_at (timestamptz) - Timestamp when record was last updated
--
-- door_inspections
-- - id (uuid, primary key) - Unique identifier for each inspection
-- - inspection_date (date) - Date the inspection was performed
-- - tech_name (text) - Name of the technician
-- - customer_name (text) - Name of the customer
-- - service_address (text) - Address where inspection occurred
-- - findings (text) - Inspection findings and observations
-- - recommended_repairs (text) - Recommended repairs based on inspection
-- - created_at (timestamptz) - Timestamp when record was created
-- - updated_at (timestamptz) - Timestamp when record was last updated
--
-- Security
-- - RLS enabled on both tables
-- - Tables are publicly accessible without authentication for this demo application
--
-- Notes
-- - Both tables include audit timestamps for tracking
-- - All text fields allow for flexible data entry
-- - Date fields use the date type for accurate date storage

CREATE TABLE IF NOT EXISTS door_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_date date NOT NULL DEFAULT CURRENT_DATE,
  customer_name text NOT NULL DEFAULT '',
  service_address text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  door_size text NOT NULL DEFAULT '',
  door_model text NOT NULL DEFAULT '',
  color text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS door_inspections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_date date NOT NULL DEFAULT CURRENT_DATE,
  tech_name text NOT NULL DEFAULT '',
  customer_name text NOT NULL DEFAULT '',
  service_address text NOT NULL DEFAULT '',
  findings text NOT NULL DEFAULT '',
  recommended_repairs text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE door_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE door_inspections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to door_orders"
  ON door_orders
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert access to door_orders"
  ON door_orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update access to door_orders"
  ON door_orders
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to door_orders"
  ON door_orders
  FOR DELETE
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to door_inspections"
  ON door_inspections
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert access to door_inspections"
  ON door_inspections
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update access to door_inspections"
  ON door_inspections
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to door_inspections"
  ON door_inspections
  FOR DELETE
  TO anon, authenticated
  USING (true);