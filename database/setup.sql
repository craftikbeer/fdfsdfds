-- Project table
CREATE TABLE IF NOT EXISTS project (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  cat TEXT,
  year TEXT,
  img TEXT,
  img_hover TEXT,
  description TEXT,
  tags TEXT[],
  challenge TEXT,
  solution TEXT,
  video TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Gallery image table
CREATE TABLE IF NOT EXISTS gallery_image (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  image TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Blog table
CREATE TABLE IF NOT EXISTS blog (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  prompt TEXT NOT NULL,
  image TEXT NOT NULL,
  date TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Magnify card table
CREATE TABLE IF NOT EXISTS magnify_card (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  cat TEXT,
  color TEXT,
  image TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Transformation table
CREATE TABLE IF NOT EXISTS transformation (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  before TEXT NOT NULL,
  after TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE project ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_image ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog ENABLE ROW LEVEL SECURITY;
ALTER TABLE magnify_card ENABLE ROW LEVEL SECURITY;
ALTER TABLE transformation ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public access" ON project;
DROP POLICY IF EXISTS "Allow public access" ON gallery_image;
DROP POLICY IF EXISTS "Allow public access" ON blog;
DROP POLICY IF EXISTS "Allow public access" ON magnify_card;
DROP POLICY IF EXISTS "Allow public access" ON transformation;

-- Create policies to allow all operations for anon users
CREATE POLICY "Allow public access" ON project FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access" ON gallery_image FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access" ON blog FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access" ON magnify_card FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access" ON transformation FOR ALL USING (true) WITH CHECK (true);