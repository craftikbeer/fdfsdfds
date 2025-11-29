# Supabase Database Setup

## Connection Details
- URL: https://iomlcyhwfvcudilxfpdn.supabase.co
- Anon Key: Configured in utils/supabase.js

## Required Tables

### project
```sql
CREATE TABLE project (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  cat TEXT,
  year TEXT,
  img TEXT,
  img_hover TEXT,
  desc TEXT,
  tags TEXT[],
  challenge TEXT,
  solution TEXT,
  video TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### gallery_image
```sql
CREATE TABLE gallery_image (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  image TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### blog
```sql
CREATE TABLE blog (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  prompt TEXT NOT NULL,
  image TEXT NOT NULL,
  date TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### magnify_card
```sql
CREATE TABLE magnify_card (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  cat TEXT,
  color TEXT,
  image TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### transformation
```sql
CREATE TABLE transformation (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  desc TEXT,
  before TEXT NOT NULL,
  after TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Migration from Static Files

Use the admin panel's Import/Export feature to:
1. Export current data
2. Manually insert into Supabase tables
3. Verify data loads correctly

## Notes
- Fallback to static data files if Supabase fails
- All fetch functions handle errors gracefully

Created: November 29, 2025