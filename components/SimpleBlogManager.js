function SimpleBlogManager() {
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    prompt: '',
    image: ''
  });

  React.useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const client = await window.getSupabaseClient();
      if (!client) throw new Error('Supabase not initialized');
      
      const { data, error } = await client
        .from('blog')
        .select('*')
        .order('date', { ascending: false });
      
      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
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
      
      const postData = {
        title: formData.title || '',
        prompt: formData.prompt || '',
        image: formData.image || '',
        id: `post-${Date.now()}`,
        date: new Date().toISOString().split('T')[0]
      };

      const { error } = await client
        .from('blog')
        .insert([postData]);

      if (error) throw error;
      alert('Добавлено!');
      await loadPosts();
      setFormData({ title: '', prompt: '', image: '' });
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
        .from('blog')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadPosts();
    } catch (error) {
      alert('Ошибка: ' + error.message);
    }
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  if (showForm) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Новый пост</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input 
            required 
            type="text"
            placeholder="Название" 
            value={formData.title || ''}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <textarea 
            required 
            placeholder="AI промт" 
            value={formData.prompt || ''}
            onChange={(e) => setFormData({...formData, prompt: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 h-24 text-sm"/>
          <input 
            required 
            type="url"
            placeholder="URL изображения" 
            value={formData.image || ''}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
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
        <h2 className="text-2xl font-bold">БЛОГ ({posts.length})</h2>
        <button onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-[var(--accent)] text-white font-bold text-sm">
          + ДОБАВИТЬ
        </button>
      </div>
      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="border border-gray-800 p-4 flex gap-4">
            <img src={post.image} alt={post.title} className="w-24 h-24 object-cover"/>
            <div className="flex-1">
              <h3 className="font-bold mb-1">{post.title}</h3>
              <p className="text-xs text-gray-500 line-clamp-2">{post.prompt}</p>
            </div>
            <button onClick={() => handleDelete(post.id)}
              className="px-3 py-1 border border-gray-700 text-xs h-fit">Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}