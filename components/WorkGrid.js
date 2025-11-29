const WorkGrid = React.memo(function WorkGrid({ onProjectClick }) {
  try {
    const { t } = useLanguage();
    const allProjects = window.projectsData || [];

    const projectsWithNav = allProjects.map((project, index) => ({
      ...project,
      prevProject: index > 0 ? allProjects[index - 1] : null,
      nextProject: index < allProjects.length - 1 ? allProjects[index + 1] : null
    }));

    const timelineData = {
      '2026': projectsWithNav.filter(p => p.year === '2026'),
      '2025': projectsWithNav.filter(p => p.year === '2025')
    };

    return (
      <SectionTransition delay={100}>
        <section
          id="work"
          className="py-12 md:py-16 lg:py-20 px-4 md:px-8 bg-[var(--off-white)] text-black"
          data-name="work-timeline"
          data-file="components/WorkGrid.js"
        >
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 md:mb-24">
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-black">{t('workTitle')}</h2>
          </div>

          <div className="space-y-16 md:space-y-24">
            {Object.entries(timelineData).map(([year, projects]) => (
              <div key={year} className="relative">
                <div className="flex items-center gap-8 mb-12">
                  <div className="text-6xl md:text-8xl font-black opacity-20">
                    {year}
                  </div>
                  <div className="flex-1 h-px bg-black opacity-20"></div>
                </div>

                <div className="space-y-0">
                  {projects.map((project, index) => (
                    <div 
                      key={index}
                      className="group cursor-pointer border-b-2 border-black hover:border-[var(--accent)] transition-all"
                      onClick={() => onProjectClick(project)}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        <div className="relative overflow-hidden bg-black aspect-[4/3] md:aspect-square">
                          {project.img_hover ? (
                            <>
                              <img
                                src={project.img}
                                alt={project.title}
                                loading="lazy"
                                className="project-image absolute inset-0 transition-all duration-700 group-hover:opacity-0 group-hover:scale-110"
                              />
                              <img
                                src={project.img_hover}
                                alt={`${project.title} hover`}
                                loading="lazy"
                                className="project-image absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                              />
                            </>
                          ) : (
                            <img
                              src={project.img}
                              alt={project.title}
                              loading="lazy"
                              className="project-image absolute inset-0 opacity-80 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                            />
                          )}
                          <div className="absolute inset-0 bg-[var(--accent)] opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                        </div>
                        
                        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 bg-white">
                          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4">
                            {project.cat}
                          </div>
                          <h3 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-[0.9] group-hover:text-[var(--accent)] transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-sm md:text-base text-gray-600 mb-8 leading-relaxed whitespace-pre-line">
                            {project.desc}
                          </p>
                          <div className="flex items-center gap-3 text-xs font-bold tracking-wider">
                            <span className="group-hover:text-[var(--accent)] transition-colors">ПОДРОБНЕЕ</span>
                            <div className="icon-chevron-right text-lg group-hover:translate-x-2 group-hover:text-[var(--accent)] transition-all" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        </section>
      </SectionTransition>
    );
  } catch (error) {
    console.error('WorkGrid error:', error);
    return null;
  }
});
