function SimpleGalleryManager() {
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [formData, setFormData] = React.useState({ title: '', category: '', image: '' });

  React.useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const client = await window.getSupabaseClient();
      if (!client) throw new Error('Supabase not initialized');
      
      const { data, error } = await client
        .from('gallery_image')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setItems(data || []);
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
      
      const { error } = await client
        .from('gallery_image')
        .insert(formData);

      if (error) throw error;
      alert('Добавлено!');
      await loadItems();
      setFormData({ title: '', category: '', image: '' });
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
        .from('gallery_image')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadItems();
    } catch (error) {
      alert('Ошибка: ' + error.message);
    }
  };

  if (loading) return <div className="text-center py-8">Загрузка...</div>;

  if (showForm) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Новое изображение</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input required placeholder="Название" value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <input placeholder="Категория" value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            className="w-full bg-gray-900 border border-gray-700 px-3 py-2 text-sm"/>
          <input required placeholder="URL изображения" value={formData.image}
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
        <h2 className="text-2xl font-bold">ГАЛЕРЕЯ ({items.length})</h2>
        <button onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-[var(--accent)] text-white font-bold text-sm">
          + ДОБАВИТЬ
        </button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {items.map((item) => (
          <div key={item.id} className="border border-gray-800 p-3">
            <img src={item.image} alt={item.title} className="w-full h-32 object-cover mb-2"/>
            <p className="text-sm font-bold mb-1 truncate">{item.title}</p>
            <button onClick={() => handleDelete(item.id)}
              className="w-full py-1 border border-gray-700 text-xs">Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}