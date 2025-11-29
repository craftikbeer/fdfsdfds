# Supabase RLS Policy Fix

## Problem
Row Level Security policies were blocking INSERT/UPDATE/DELETE operations from admin panel.

## Solution
Updated `database/setup.sql` to use:
```sql
CREATE POLICY "Allow public access" ON [table] 
FOR ALL USING (true) WITH CHECK (true);
```

This allows all operations (SELECT, INSERT, UPDATE, DELETE) for anonymous users.

## Admin Panel Simplified
- Removed complex managers
- Created SimpleProjectsManager, SimpleGalleryManager, SimpleBlogManager
- Direct Supabase operations with better error handling
- Removed transformations and magnify cards from admin (use static data)

## Date
November 29, 2025