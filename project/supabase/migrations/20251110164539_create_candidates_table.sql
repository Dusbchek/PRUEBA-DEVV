/*
  # Create candidates table for recruitment form

  1. New Tables
    - `candidates`
      - `id` (uuid, primary key) - Unique identifier for each candidate
      - `nombre_completo` (text) - Full name of the candidate
      - `edad` (integer) - Age of the candidate
      - `sexo` (text) - Gender (Masculino/Femenino)
      - `fecha_nacimiento` (date) - Date of birth
      - `correo` (text) - Email address
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `candidates` table
    - Add policy for public insert access (for form submission)
    - Add policy for public read access (to display records)

  3. Important Notes
    - Age validation will be handled at application level
    - Email field allows duplicate entries as per requirements
    - All fields are required (NOT NULL)
*/

CREATE TABLE IF NOT EXISTS candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre_completo text NOT NULL,
  edad integer NOT NULL,
  sexo text NOT NULL,
  fecha_nacimiento date NOT NULL,
  correo text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to insert candidates"
  ON candidates
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public to read candidates"
  ON candidates
  FOR SELECT
  TO anon
  USING (true);