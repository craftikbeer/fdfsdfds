/**
 * Supabase Client Configuration
 */

const SUPABASE_URL = 'https://iomlcyhwfvcudilxfpdn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvbWxjeWh3ZnZjdWRpbHhmcGRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNDM0NjEsImV4cCI6MjA3OTkxOTQ2MX0.70GudV2Wr5HPQlLaDH2I6-8RtQvVr1qNAASIlngGSas';

let supabase = null;
let initPromise = null;

/**
 * Initialize Supabase client with retry logic
 */
const initializeSupabase = async () => {
  if (supabase) {
    console.log('✅ Using existing Supabase client');
    return supabase;
  }
  
  if (initPromise) {
    console.log('⏳ Waiting for existing initialization...');
    return initPromise;
  }
  
  initPromise = new Promise((resolve, reject) => {
    let attempts = 0;
    const maxAttempts = 20;
    
    const tryInit = () => {
      attempts++;
      console.log(`🔄 Attempt ${attempts}/${maxAttempts}: Checking for Supabase...`);
      
      if (window.supabase && window.supabase.createClient) {
        try {
          supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
          console.log('✅ Supabase client created successfully!');
          console.log('📡 Testing connection to:', SUPABASE_URL);
          resolve(supabase);
        } catch (error) {
          console.error('❌ Error creating Supabase client:', error);
          reject(error);
        }
      } else {
        console.log('⏳ Supabase not ready yet...');
        if (attempts < maxAttempts) {
          setTimeout(tryInit, 300);
        } else {
          console.error('❌ Failed to load Supabase after', maxAttempts, 'attempts');
          console.error('❌ window.supabase:', window.supabase);
          reject(new Error('Supabase library not available'));
        }
      }
    };
    
    tryInit();
  });
  
  return initPromise;
};

/**
 * Fetch projects from Supabase
 */
const fetchProjects = async () => {
  try {
    const client = await initializeSupabase();
    if (!client) {
      console.error('❌ Supabase client not available');
      return [];
    }
    
    console.log('📡 Fetching projects from Supabase...');
    const { data, error } = await client
      .from('project')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('❌ Supabase projects error:', error);
      return [];
    }
    
    console.log('✅ Loaded', data?.length || 0, 'projects');
    const mappedData = (data || []).map(project => ({
      ...project,
      desc: project.desc || project.description || ''
    }));
    return mappedData;
  } catch (error) {
    console.error('❌ Failed to fetch projects:', error);
    return [];
  }
};

/**
 * Fetch gallery items from Supabase
 */
const fetchGallery = async () => {
  try {
    const client = await initializeSupabase();
    if (!client) return [];
    
    const { data, error } = await client
      .from('gallery_image')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('❌ Gallery error:', error);
      return [];
    }
    
    console.log('✅ Loaded', data?.length || 0, 'gallery items');
    return data || [];
  } catch (error) {
    console.error('❌ Failed to fetch gallery:', error);
    return [];
  }
};

/**
 * Fetch blog posts from Supabase
 */
const fetchBlog = async () => {
  try {
    const client = await initializeSupabase();
    if (!client) return [];
    
    const { data, error } = await client
      .from('blog')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) {
      console.error('❌ Blog error:', error);
      return [];
    }
    
    console.log('✅ Loaded', data?.length || 0, 'blog posts');
    return data || [];
  } catch (error) {
    console.error('❌ Failed to fetch blog:', error);
    return [];
  }
};

/**
 * Fetch magnify cards from Supabase
 */
const fetchMagnifyCards = async () => {
  try {
    const client = await initializeSupabase();
    if (!client) return [];
    
    const { data, error } = await client
      .from('magnify_card')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('❌ Magnify cards error:', error);
      return [];
    }
    
    console.log('✅ Loaded', data?.length || 0, 'magnify cards');
    return data || [];
  } catch (error) {
    console.error('❌ Failed to fetch magnify cards:', error);
    return [];
  }
};

/**
 * Fetch transformations from Supabase
 */
const fetchTransformations = async () => {
  try {
    const client = await initializeSupabase();
    if (!client) return [];
    
    const { data, error } = await client
      .from('transformation')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('❌ Transformations error:', error);
      return [];
    }
    
    console.log('✅ Loaded', data?.length || 0, 'transformations');
    return data || [];
  } catch (error) {
    console.error('❌ Failed to fetch transformations:', error);
    return [];
  }
};

/**
 * Get Supabase client (for admin panel)
 */
const getSupabaseClient = async () => {
  return await initializeSupabase();
};

// Export functions
window.initializeSupabase = initializeSupabase;
window.getSupabaseClient = getSupabaseClient;
window.fetchProjects = fetchProjects;
window.fetchGallery = fetchGallery;
window.fetchBlog = fetchBlog;
window.fetchMagnifyCards = fetchMagnifyCards;
window.fetchTransformations = fetchTransformations;
