# Supabase Column Name Fix

## Problem
Schema mismatch - code uses `desc` but database table had `description` column.

## Solution
Updated `database/setup.sql` to use `desc` instead of `description` to match the existing data structure.

## SQL to run if table already exists:
```sql
ALTER TABLE project RENAME COLUMN description TO "desc";
```

Note: `desc` is a SQL reserved word, so it must be quoted.

## Date
November 29, 2025