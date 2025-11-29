function SimpleProjectsManager() {
  const [projects, setProjects] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '', cat: '', year: '2025', img: '', 
    img_hover: '', desc: '', tags: ''
  });

  React.useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const client = await window.getSupabaseClient();
      if (!client) throw new Error('Supabase not initialized');
      
      const { data, error } = await client
        .from('project')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Load error:', error);
      alert('Ошибка загрузки: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const client = await window.getSupabaseClient();
      if (!client) throw new Error('Supabase not initialized');
      
      const projectData = {
        title: formData.title,
        cat: formData.cat,
        year: formData.year,
        img: formData.img,
        img_hover: formData.img_hover,
        description: formData.desc,
        tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
        id: `project-${Date.now()}`
      };

      const { error } = await client
        .from('project')
        .insert(projectData);

      if (error) throw error;

      alert('Добавлено!');
      await loadProjects();
      setFormData({ title: '', cat: '', year: '2025', img: '', img_hover: '', desc: '', tags: '' });
      setShowForm(false);
    } catch (error) {
      alert('Ошибка: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Удалить?')) return;
    try {
      const client = await window.getSupabaseClient();
      if (!client) throw new Error('Supabase not initialized');
      
      const { error } = await client
        .from('project')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadProjects();
    } catch (error) {
      alert('Ошибка: ' + error.message);
    }
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  if (showForm) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Новый проект</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input required placeholder="Название" value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="Категория" value={formData.cat}
              onChange={(e) => setFormData({...formData, cat: e.target.value})}
              className="bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
            <select required value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
              className="bg-gray-900 border border-gray-700 px-3 py-2 text-sm">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>
          <input required placeholder="URL изображения" value={formData.img}
            onChange={(e) => setFormData({...formData, img: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <input placeholder="URL hover изображения" value={formData.img_hover}
            onChange={(e) => setFormData({...formData, img_hover: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <textarea required placeholder="Описание" value={formData.desc}
            onChange={(e) => setFormData({...formData, desc: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 h-20 text-sm"/>
          <input placeholder="Теги (через запятую)" value={formData.tags}
            onChange={(e) => setFormData({...formData, tags: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-[var(--accent)] text-white py-2 font-bold text-sm">
              СОЗДАТЬ
            </button>
            <button type="button" onClick={() => setShowForm(false)} 
              className="px-6 border border-gray-700 text-sm">Отмена</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">ПРОЕКТЫ ({projects.length})</h2>
        <button onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-[var(--accent)] text-white font-bold text-sm">
          + ДОБАВИТЬ
        </button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {projects.map((project) => (
          <div key={project.id} className="border border-gray-800 p-3">
            <img src={project.img} alt={project.title} className="w-full h-32 object-cover mb-2"/>
            <p className="text-sm font-bold mb-1 truncate">{project.title}</p>
            <p className="text-xs text-gray-500 mb-2">{project.cat}</p>
            <button onClick={() => handleDelete(project.id)}
              className="w-full py-1 border border-gray-700 text-xs">Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}
