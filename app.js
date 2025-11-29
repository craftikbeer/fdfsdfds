class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-4xl">Something went wrong</h1>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [selectedProject, setSelectedProject] = React.useState(null);
    const [dataLoaded, setDataLoaded] = React.useState(false);
    const [forceUpdate, setForceUpdate] = React.useState(0);
    const [showLoader, setShowLoader] = React.useState(() => {
      const hasVisited = sessionStorage.getItem('neurocrafts_visited');
      return !hasVisited;
    });

    const handleLoaderComplete = () => {
      sessionStorage.setItem('neurocrafts_visited', 'true');
      setShowLoader(false);
    };

  React.useEffect(() => {
    console.log('🚀 App mounted, starting data load...');
    
    // Clear any cached data
    delete window.projectsData;
    delete window.galleryData;
    delete window.blogData;
    delete window.magnifyCardsData;
    delete window.transformationsData;
    
    const loadData = async () => {
      try {
        console.log('🔄 Starting fresh data load from Supabase...');
        console.log('🌐 Current URL:', window.location.href);
        
        const [projects, gallery, blog, magnifyCards, transformations] = await Promise.all([
          window.fetchProjects(),
          window.fetchGallery(),
          window.fetchBlog(),
          window.fetchMagnifyCards(),
          window.fetchTransformations()
        ]);
        
        const counts = {
          projects: projects?.length || 0,
          gallery: gallery?.length || 0,
          blog: blog?.length || 0,
          magnifyCards: magnifyCards?.length || 0,
          transformations: transformations?.length || 0
        };
        
        console.log('✅ Data loaded from Supabase:', counts);
        
        if (counts.projects === 0) {
          console.warn('⚠️ No projects loaded! Check Supabase table.');
        }
        if (counts.gallery === 0) {
          console.warn('⚠️ No gallery items loaded!');
        }
        if (counts.blog === 0) {
          console.warn('⚠️ No blog posts loaded!');
        }
        
        // Use only Supabase data
        window.projectsData = projects || [];
        window.galleryData = gallery || [];
        window.blogData = blog || [];
        window.magnifyCardsData = magnifyCards || [];
        window.transformationsData = transformations || [];
        
        console.log('📦 Data stored in window:', {
          projects: window.projectsData.length,
          gallery: window.galleryData.length,
          blog: window.blogData.length
        });
        console.log('🎉 Data loading completed successfully!');
        
        setDataLoaded(true);
        setForceUpdate(prev => prev + 1);
      } catch (error) {
        console.error('❌ Error loading data:', error);
        window.projectsData = [];
        window.galleryData = [];
        window.blogData = [];
        window.magnifyCardsData = [];
        window.transformationsData = [];
        setDataLoaded(true);
      }
    };
    
    loadData();
    
    // Reload data when window regains focus
    const handleFocus = () => {
      console.log('🔄 Window focused, reloading data...');
      loadData();
    };
    window.addEventListener('focus', handleFocus);
    
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

    if (!dataLoaded) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-2xl font-bold">LOADING...</div>
        </div>
      );
    }

    if (showLoader) {
      return <LoadingScreen onComplete={handleLoaderComplete} />;
    }

    return (
      <div data-name="app" data-file="app.js" key={forceUpdate}>
        <ScrollProgress />
        <Navigation />
        <VideoHero />
        <ProjectsMarquee onProjectClick={setSelectedProject} key={`marquee-${forceUpdate}`} />
        <ManifestoSection />
        <WorkGrid onProjectClick={setSelectedProject} key={`work-${forceUpdate}`} />
        <BeforeAfterSection />
        <BlogSection key={`blog-${forceUpdate}`} />
        <ContactSection />
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
        <TelegramCTA />
        <ExitIntentPopup />
        <BackToTop />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </ErrorBoundary>
);