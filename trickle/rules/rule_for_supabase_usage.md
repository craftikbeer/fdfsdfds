When working with Supabase database

- Always use the configured Supabase client from utils/supabase.js
- Implement proper error handling with fallback to static data
- Use async/await for all database operations
- Keep database credentials in utils/supabase.js only
- Show loading state while fetching data
- Cache data in window object after initial load
- Never expose sensitive keys in console logs