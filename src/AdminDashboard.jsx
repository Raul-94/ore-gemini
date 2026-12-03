import React, { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { Trash2, CheckCircle } from 'lucide-react';

const CLOSURE_OPTIONS = [
  'A rosca',
  'Abridor',
  'A presión',
  'Mariposa',
  'Argolla',
  'Pasante / Gancho',
  'Otro'
];

export default function AdminDashboard({
  categories,
  materials,
  fetchCategoriesAndMaterials,
  fetchProductsFromSupabase,
  products,
  onLogout
}) {
  // Estados solicitudes de tasación de oro
  const [goldQuotes, setGoldQuotes] = useState([]);
  const [loadingQuotes, setLoadingQuotes] = useState(false);

  // Estados formularios auxiliares
  const [newCategory, setNewCategory] = useState('');
  const [newMaterial, setNewMaterial] = useState('');

  // Estados para búsqueda y filtrado en inventario
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('Todos');
  const [stockFilter, setStockFilter] = useState('Todos'); // 'Todos' | 'ConStock' | 'SinStock'

  // Formulario Producto
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [measure, setMeasure] = useState('');
  const [closureType, setClosureType] = useState('');
  const [customClosure, setCustomClosure] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const fetchGoldQuotes = async () => {
    setLoadingQuotes(true);
    const { data, error } = await supabase
      .from('gold_quotes')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setGoldQuotes(data);
    }
    setLoadingQuotes(false);
  };

  useEffect(() => {
    fetchGoldQuotes();

    const channel = supabase
      .channel('gold-quotes-admin')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'gold_quotes' },
        () => {
          fetchGoldQuotes();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleUpdateQuoteStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from('gold_quotes')
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) {
      setGoldQuotes((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
      );
    }
  };

  const handleDeleteQuote = async (id) => {
    if (!window.confirm('¿Eliminar esta solicitud de tasación?')) return;
    const { error } = await supabase.from('gold_quotes').delete().eq('id', id);
    if (!error) {
      setGoldQuotes((prev) => prev.filter((q) => q.id !== id));
    }
  };

  const normalizeStock = (val) => {
    if (val === '' || val === null || val === undefined) return 0;
    const parsed = parseInt(val, 10);
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  };

  const getCategoryNameById = (catId) => {
    if (!catId) return '';
    const found = categories.find((c) => String(c.id) === String(catId));
    return (found?.name || '').toLowerCase().trim();
  };

  // Detecta Aros y Abridores de forma separada
  const isEarringsCategoryName = (catName) => {
    const clean = (catName || '').toLowerCase().trim();
    return clean === 'aros' || clean === 'aro';
  };

  const isOpenersCategoryName = (catName) => {
    const clean = (catName || '').toLowerCase().trim();
    return clean === 'abridores' || clean === 'abridor';
  };

  const usesClosureByCategoryId = (catId) => {
    const catName = getCategoryNameById(catId);
    return isEarringsCategoryName(catName) || isOpenersCategoryName(catName);
  };

  const getClosureCategoryLabel = (catId) => {
    const catName = getCategoryNameById(catId);
    if (isOpenersCategoryName(catName)) return 'Abridores';
    return 'Aros';
  };

  const getProductCategoryLabel = (product) => {
    const rawCat =
      product?.category ||
      product?.categories?.name ||
      categories.find((c) => String(c.id) === String(product?.category_id))?.name ||
      '';
    const clean = rawCat.toLowerCase().trim();
    if (isOpenersCategoryName(clean)) return 'Abridores';
    if (isEarringsCategoryName(clean)) return 'Aros';
    return rawCat;
  };

  const usesClosureForProduct = (product) => {
    const label = getProductCategoryLabel(product).toLowerCase().trim();
    return label === 'aros' || label === 'abridores';
  };

  const resolveClosureValue = () => {
    if (closureType === 'Otro') {
      return customClosure.trim() || null;
    }
    return closureType.trim() || null;
  };

  // Crear o Editar Producto
  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (stock === '' || stock === null || stock === undefined) {
        setMessage('Error: El campo de stock no puede quedar vacío. Escribí 0 si no tenés unidades.');
        setLoading(false);
        return;
      }

      const cleanStock = parseInt(String(stock).trim(), 10);
      if (Number.isNaN(cleanStock) || cleanStock < 0) {
        setMessage('Error: Ingresá un número válido para el stock (0 o mayor).');
        setLoading(false);
        return;
      }

      const closureMode = usesClosureByCategoryId(selectedCategory);
      const finalClosure = closureMode ? resolveClosureValue() : null;

      if (closureMode && closureType === 'Otro' && !customClosure.trim()) {
        setMessage('Error: Especificá el tipo de cierre.');
        setLoading(false);
        return;
      }

      let imageUrl = currentImageUrl || null;

      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(fileName, imageFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('product-images')
          .getPublicUrl(fileName);

        imageUrl = publicUrlData.publicUrl;
      }

      const cleanPrice = parseFloat(price);

      const productData = {
        title: title.trim(),
        description: description.trim() || '',
        price: Number.isNaN(cleanPrice) ? 0 : cleanPrice,
        stock: cleanStock,
        category_id: selectedCategory ? parseInt(selectedCategory, 10) : null,
        material_id: selectedMaterial ? parseInt(selectedMaterial, 10) : null,
        measure: closureMode ? null : (measure.trim() || null),
        closure_type: finalClosure,
        image_url: imageUrl
      };

      if (editingId) {
        const { data, error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingId)
          .select()
          .single();

        if (error) throw error;
        if (!data) throw new Error('No se pudo confirmar la actualización del producto.');

        setMessage(
          cleanStock === 0
            ? '¡Producto actualizado! Como su stock es 0, se ocultó automáticamente del catálogo del cliente y quedó marcado como SIN STOCK en el inventario.'
            : '¡Producto actualizado con éxito!'
        );
      } else {
        const { error } = await supabase.from('products').insert([productData]);
        if (error) throw error;
        setMessage('¡Producto agregado con éxito!');
      }

      setIsSuccess(true);
      resetForm();
      await fetchProductsFromSupabase();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setTitle(product.title || product.name || '');
    setDescription(product.description || '');
    setPrice(product.price ?? '');
    setStock(normalizeStock(product.stock));
    const catId = product.category_id || '';
    setSelectedCategory(catId);
    setSelectedMaterial(product.material_id || '');

    const closureMode = usesClosureForProduct(product);
    if (closureMode) {
      setMeasure('');
      const existingClosure = product.closure_type || product.closure || '';
      const standardClosures = CLOSURE_OPTIONS.slice(0, -1);
      if (existingClosure && standardClosures.includes(existingClosure)) {
        setClosureType(existingClosure);
        setCustomClosure('');
      } else if (existingClosure) {
        setClosureType('Otro');
        setCustomClosure(existingClosure);
      } else {
        setClosureType('');
        setCustomClosure('');
      }
    } else {
      setMeasure(product.measure || '');
      setClosureType('');
      setCustomClosure('');
    }

    const existingImg = product.image_url || product.image || '';
    setCurrentImageUrl(existingImg);

    setIsSuccess(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return;

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      setMessage(`Error al eliminar: ${error.message}`);
    } else {
      setMessage('Producto eliminado correctamente');
      await fetchProductsFromSupabase();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPrice('');
    setStock(0);
    setSelectedCategory('');
    setSelectedMaterial('');
    setMeasure('');
    setClosureType('');
    setCustomClosure('');
    setImageFile(null);
    setCurrentImageUrl('');
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    const { error } = await supabase.from('categories').insert([{ name: newCategory.trim() }]);
    if (!error) {
      setNewCategory('');
      fetchCategoriesAndMaterials();
      setMessage('Categoría creada correctamente.');
    } else {
      setMessage(`Error al crear categoría: ${error.message}`);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('¿Eliminar esta categoría?')) return;
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (!error) {
      fetchCategoriesAndMaterials();
      setMessage('Categoría eliminada.');
    } else {
      setMessage(`No se puede eliminar la categoría si hay productos asociados: ${error.message}`);
    }
  };

  const handleAddMaterial = async (e) => {
    e.preventDefault();
    if (!newMaterial.trim()) return;
    const { error } = await supabase.from('materials').insert([{ name: newMaterial.trim() }]);
    if (!error) {
      setNewMaterial('');
      fetchCategoriesAndMaterials();
      setMessage('Material creado correctamente.');
    } else {
      setMessage(`Error al crear material: ${error.message}`);
    }
  };

  const handleDeleteMaterial = async (id) => {
    if (!window.confirm('¿Eliminar este material?')) return;
    const { error } = await supabase.from('materials').delete().eq('id', id);
    if (!error) {
      fetchCategoriesAndMaterials();
      setMessage('Material eliminado.');
    } else {
      setMessage(`No se puede eliminar el material si hay productos asociados: ${error.message}`);
    }
  };

  const outOfStockCount = products.filter((p) => normalizeStock(p.stock) === 0).length;
  const pendingQuotesCount = goldQuotes.filter((q) => q.status === 'Pendiente').length;

  const filteredProducts = products.filter((product) => {
    const codigoStr = `ORE-${String(product.id).padStart(4, '0')}`.toLowerCase();
    const nombreStr = (product.title || product.name || '').toLowerCase();
    const searchLower = searchTerm.toLowerCase().trim();

    const matchesSearch = codigoStr.includes(searchLower) || nombreStr.includes(searchLower);
    const matchesCategory =
      selectedCategoryFilter === 'Todos' ||
      (product.category && product.category.toLowerCase().trim() === selectedCategoryFilter.toLowerCase().trim()) ||
      categories.find((c) => c.name === selectedCategoryFilter)?.id === product.category_id;

    const prodStock = normalizeStock(product.stock);
    const matchesStock =
      stockFilter === 'Todos' ||
      (stockFilter === 'SinStock' && prodStock === 0) ||
      (stockFilter === 'ConStock' && prodStock > 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const closureSelected = usesClosureByCategoryId(selectedCategory);
  const closureCategoryLabel = getClosureCategoryLabel(selectedCategory);

  return (
    <div className="space-y-10">
      {/* CABECERA DEL PANEL */}
      <div className="flex justify-between items-center border-b border-white/10 pb-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-ore-gold font-semibold">Panel de Control</span>
          <h1 className="font-serif text-3xl text-ore-cream mt-1">Gestión de Inventario y Catálogo</h1>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-600/25 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 px-4 py-2 rounded text-xs uppercase tracking-widest transition"
        >
          Cerrar sesión
        </button>
      </div>

      {message && (
        <div className="p-4 bg-ore-card border border-ore-gold/40 text-sm rounded text-ore-cream flex items-center justify-between">
          <span>{message}</span>
          <button onClick={() => setMessage('')} className="text-ore-muted hover:text-ore-gold text-xs uppercase">Cerrar</button>
        </div>
      )}

      {/* AVISO Y LISTADO DE SOLICITUDES DE TASACIÓN DE ORO */}
      <div className="bg-ore-card p-6 rounded-lg border border-ore-gold/35 space-y-4 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-ore-gold font-semibold">
              Compramos Oro
            </span>
            <h3 className="font-serif text-xl text-ore-cream">
              Solicitudes de Tasación ({goldQuotes.length})
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {pendingQuotesCount > 0 && (
              <span className="bg-ore-gold text-ore-dark text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {pendingQuotesCount} nueva(s)
              </span>
            )}
            <button
              type="button"
              onClick={fetchGoldQuotes}
              className="text-xs bg-ore-dark border border-white/15 text-ore-cream px-3 py-1.5 rounded hover:border-ore-gold transition uppercase tracking-wider cursor-pointer"
            >
              Actualizar
            </button>
          </div>
        </div>

        {loadingQuotes ? (
          <p className="text-xs text-ore-muted italic py-3">Cargando solicitudes...</p>
        ) : goldQuotes.length === 0 ? (
          <p className="text-xs text-ore-muted italic py-3">
            No hay solicitudes de tasación registradas por el momento.
          </p>
        ) : (
          <div className="space-y-3">
            {goldQuotes.map((quote) => (
              <div
                key={quote.id}
                className={`bg-ore-dark p-4 rounded-lg border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                  quote.status === 'Pendiente' ? 'border-ore-gold/50' : 'border-white/10'
                }`}
              >
                <div className="space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-base text-ore-cream font-semibold">
                      {quote.name}
                    </span>
                    <span className="text-[10px] text-ore-muted">
                      • {new Date(quote.created_at).toLocaleString('es-AR')}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        quote.status === 'Pendiente'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : quote.status === 'Contactado'
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      {quote.status}
                    </span>
                  </div>

                  <p className="text-ore-cream/90">
                    <strong className="text-ore-gold">Pieza:</strong> {quote.piece_type} |{' '}
                    <strong className="text-ore-gold">Kilates:</strong> {quote.karat}
                    {quote.weight ? (
                      <>
                        {' '}| <strong className="text-ore-gold">Peso aprox.:</strong> {quote.weight} g
                      </>
                    ) : null}
                  </p>

                  <p className="text-ore-muted">
                    <strong className="text-ore-cream">Contacto:</strong>{' '}
                    <span className="text-ore-gold font-mono">{quote.phone}</span>
                    {quote.email ? ` | Email: ${quote.email}` : ''}
                  </p>

                  {quote.description && (
                    <p className="text-ore-muted italic">“{quote.description}”</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
                  <select
                    value={quote.status}
                    onChange={(e) => handleUpdateQuoteStatus(quote.id, e.target.value)}
                    className="bg-ore-card border border-white/15 rounded px-3 py-2 text-xs text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="Contactado">Contactado</option>
                    <option value="Cerrado">Cerrado</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDeleteQuote(quote.id)}
                    className="bg-red-600/80 hover:bg-red-600 text-white p-2 rounded transition cursor-pointer"
                    title="Eliminar solicitud"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECCIÓN SUPERIOR: GESTIÓN DE CATEGORÍAS Y MATERIALES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* TARJETA CATEGORÍAS */}
        <div className="bg-ore-card p-6 rounded-lg border border-white/5 space-y-4 shadow-lg">
          <h3 className="font-serif text-sm uppercase tracking-wider text-ore-gold">Gestionar Categorías</h3>

          <form onSubmit={handleAddCategory} className="flex gap-2">
            <input
              type="text"
              placeholder="Ej: Anillos, Cadenas, Aros, Abridores"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="flex-1 bg-ore-dark border border-white/10 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
              required
            />
            <button type="submit" className="bg-ore-gold text-ore-dark px-4 py-2 text-xs font-bold uppercase rounded hover:bg-ore-cream transition">
              Crear
            </button>
          </form>

          <div className="flex flex-wrap gap-2 pt-2">
            {categories && categories.length > 0 ? (
              categories.map((cat) => (
                <span
                  key={cat.id}
                  className="bg-ore-dark border border-white/10 px-3 py-1.5 rounded-full text-xs flex items-center gap-2 text-ore-cream"
                >
                  {cat.name}
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="text-red-400 hover:text-red-300 transition"
                    title="Eliminar categoría"
                  >
                    <Trash2 size={12} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-xs italic text-ore-muted">No hay categorías cargadas</span>
            )}
          </div>
        </div>

        {/* TARJETA MATERIALES */}
        <div className="bg-ore-card p-6 rounded-lg border border-white/5 space-y-4 shadow-lg">
          <h3 className="font-serif text-sm uppercase tracking-wider text-ore-gold">Gestionar Materiales</h3>

          <form onSubmit={handleAddMaterial} className="flex gap-2">
            <input
              type="text"
              placeholder="Ej: Plata 925, Oro 18k"
              value={newMaterial}
              onChange={(e) => setNewMaterial(e.target.value)}
              className="flex-1 bg-ore-dark border border-white/10 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
              required
            />
            <button type="submit" className="bg-ore-gold text-ore-dark px-4 py-2 text-xs font-bold uppercase rounded hover:bg-ore-cream transition">
              Crear
            </button>
          </form>

          <div className="flex flex-wrap gap-2 pt-2">
            {materials && materials.length > 0 ? (
              materials.map((mat) => (
                <span
                  key={mat.id}
                  className="bg-ore-dark border border-white/10 px-3 py-1.5 rounded-full text-xs flex items-center gap-2 text-ore-cream"
                >
                  {mat.name}
                  <button
                    type="button"
                    onClick={() => handleDeleteMaterial(mat.id)}
                    className="text-red-400 hover:text-red-300 transition"
                    title="Eliminar material"
                  >
                    <Trash2 size={12} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-xs italic text-ore-muted">No hay materiales cargados</span>
            )}
          </div>
        </div>
      </div>

      {/* VISTA DE ÉXITO O FORMULARIO DE PRODUCTOS */}
      {isSuccess ? (
        <div className="bg-ore-card border border-ore-gold/30 p-8 rounded-lg text-center space-y-4 shadow-xl">
          <CheckCircle size={40} className="text-ore-gold mx-auto" />
          <h3 className="font-serif text-2xl text-ore-cream">¡Operación realizada con éxito!</h3>
          <p className="text-ore-muted text-xs">El producto se ha guardado y sincronizado correctamente con Supabase.</p>

          <div className="flex gap-4 justify-center pt-2">
            <button
              type="button"
              onClick={() => setIsSuccess(false)}
              className="bg-ore-gold text-ore-dark font-semibold px-6 py-3 rounded text-xs uppercase tracking-wider hover:bg-ore-cream transition"
            >
              Cargar otro producto
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-ore-card p-6 rounded-lg border border-white/5 space-y-6 shadow-lg">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h3 className="font-serif text-xl text-ore-cream">
              {editingId ? 'Editar Producto' : 'Cargar Nuevo Producto con Foto'}
            </h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-ore-muted hover:text-ore-gold underline uppercase tracking-wider">
                Cancelar edición
              </button>
            )}
          </div>

          <form onSubmit={handleSubmitProduct} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Título del Producto *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Precio ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Stock {editingId ? 'Actual' : 'Inicial'} *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={stock}
                  onChange={(e) => {
                    const soloNumeros = e.target.value.replace(/\D/g, '');
                    if (soloNumeros === '') {
                      setStock('');
                      return;
                    }
                    setStock(parseInt(soloNumeros, 10));
                  }}
                  onBlur={() => {
                    if (stock === '') setStock(0);
                  }}
                  className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                  required
                />
                <p className="text-[11px] text-ore-muted mt-1">
                  Si el stock es <strong className="text-ore-cream">0</strong>, no se mostrará en la tienda del cliente pero seguirá visible aquí como <strong className="text-red-400">Sin stock</strong>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Categoría</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    setSelectedCategory(nextCat);
                    if (usesClosureByCategoryId(nextCat)) {
                      setMeasure('');
                    } else {
                      setClosureType('');
                      setCustomClosure('');
                    }
                  }}
                  className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                >
                  <option value="">-- Seleccionar Categoría --</option>
                  {categories && categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Material</label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                >
                  <option value="">-- Seleccionar Material --</option>
                  {materials && materials.map((mat) => <option key={mat.id} value={mat.id}>{mat.name}</option>)}
                </select>
              </div>
            </div>

            {closureSelected ? (
              <div className="space-y-3 bg-ore-dark/60 border border-ore-gold/25 rounded-lg p-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ore-gold mb-1">
                    Tipo de cierre ({closureCategoryLabel})
                  </label>
                  <select
                    value={closureType}
                    onChange={(e) => setClosureType(e.target.value)}
                    className="w-full bg-ore-dark border border-white/10 rounded p-2.5 text-ore-cream text-sm focus:border-ore-gold outline-none"
                  >
                    <option value="">-- Seleccionar tipo de cierre --</option>
                    {CLOSURE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                {closureType === 'Otro' && (
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">
                      Especificar cierre *
                    </label>
                    <input
                      type="text"
                      value={customClosure}
                      onChange={(e) => setCustomClosure(e.target.value)}
                      className="w-full bg-ore-dark border border-white/10 rounded p-2 text-ore-cream text-sm focus:border-ore-gold outline-none"
                      placeholder="Ej. Clip / Magnético"
                      required
                    />
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Medida / Talle</label>
                <input
                  type="text"
                  value={measure}
                  onChange={(e) => setMeasure(e.target.value)}
                  className="w-full bg-ore-dark border border-white/10 rounded p-2 text-ore-cream text-sm focus:border-ore-gold outline-none"
                  placeholder="Ej. N° 16 / 45cm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Descripción</label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Dejar vacío si no querés mostrar descripción"
                className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
              />
            </div>

            <div className="space-y-3 pt-2">
              <label className="block text-xs uppercase tracking-wider text-ore-muted">Imagen del Producto</label>

              {editingId && currentImageUrl && (
                <div className="flex items-center gap-4 bg-ore-dark p-3 rounded border border-white/10">
                  <img src={currentImageUrl} alt="Imagen actual" className="w-16 h-16 object-cover rounded border border-ore-gold/40" />
                  <div>
                    <p className="text-xs text-ore-gold font-semibold">Imagen actual cargada</p>
                    <p className="text-[10px] text-ore-muted">Si seleccionas un archivo nuevo abajo, se reemplazará automáticamente.</p>
                  </div>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="text-sm text-ore-muted file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-ore-gold file:text-ore-dark hover:file:bg-ore-cream cursor-pointer"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-ore-gold text-ore-dark font-semibold px-8 py-3.5 uppercase text-xs tracking-widest rounded hover:bg-ore-gold-light transition shadow-lg"
              >
                {loading ? 'Guardando...' : editingId ? 'Actualizar Producto' : 'Guardar Producto'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-ore-dark border border-white/20 text-ore-cream px-6 py-3.5 uppercase text-xs tracking-wider rounded hover:border-white transition"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <hr className="border-white/10 my-8" />

      {/* LISTADO DE INVENTARIO ACTUAL */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-serif text-2xl text-ore-cream">
            Inventario Actual ({filteredProducts.length} de {products.length} productos)
          </h3>
          {outOfStockCount > 0 && (
            <button
              type="button"
              onClick={() => setStockFilter(stockFilter === 'SinStock' ? 'Todos' : 'SinStock')}
              className="text-xs bg-red-500/15 border border-red-500/40 text-red-300 px-3 py-1.5 rounded-full hover:bg-red-500/25 transition cursor-pointer"
            >
              {outOfStockCount} {outOfStockCount === 1 ? 'producto sin stock' : 'productos sin stock'}
            </button>
          )}
        </div>

        {/* BARRA DE BÚSQUEDA RÁPIDA Y FILTROS DE INVENTARIO */}
        <div className="bg-ore-card p-4 rounded-lg border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 items-center shadow">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar por código (ej: ORE-0001) o nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-ore-dark border border-white/15 rounded p-2.5 pl-9 text-xs text-ore-cream focus:outline-none focus:border-ore-gold"
            />
            <span className="absolute left-3 top-3 text-ore-muted text-xs">🔍</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider text-ore-muted shrink-0">Categoría:</span>
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="w-full bg-ore-dark border border-white/15 rounded p-2.5 text-xs text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
            >
              <option value="Todos">Todas las categorías</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider text-ore-muted shrink-0">Stock:</span>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="w-full bg-ore-dark border border-white/15 rounded p-2.5 text-xs text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
            >
              <option value="Todos">Todos los productos</option>
              <option value="ConStock">Con stock disponible</option>
              <option value="SinStock">Sin stock (0 unidades)</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          {filteredProducts && filteredProducts.length > 0 ? (
            filteredProducts.map((p) => {
              const prodImg = p.image || p.image_url;
              const prodStock = normalizeStock(p.stock);
              const isOutOfStock = prodStock === 0;
              const usesClosure = usesClosureForProduct(p);
              const closureLabel = p.closure_type || p.closure || '';

              return (
                <div
                  key={p.id}
                  className={`bg-ore-card p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow ${
                    isOutOfStock ? 'border-red-500/35 bg-red-950/10' : 'border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {prodImg ? (
                      <img
                        src={prodImg}
                        alt={p.title || p.name}
                        className={`w-14 h-14 object-cover rounded border border-white/10 ${isOutOfStock ? 'opacity-60' : ''}`}
                      />
                    ) : (
                      <div className="w-14 h-14 bg-ore-dark border border-ore-gold/30 rounded flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 80 80" className="w-11 h-11" aria-hidden="true">
                          <circle cx="40" cy="40" r="35" fill="none" stroke="#D4AF37" strokeWidth="1.6" />
                          <circle cx="40" cy="40" r="30.5" fill="none" stroke="#D4AF37" strokeWidth="1.1" opacity="0.85" />
                          <text
                            x="40"
                            y="45"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontFamily="Georgia, 'Times New Roman', serif"
                            fontSize="16"
                            fontWeight="700"
                            letterSpacing="2"
                          >
                            ORE
                          </text>
                        </svg>
                      </div>
                    )}
                    <div>
                      <h4 className="font-serif text-base text-ore-cream flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono bg-ore-dark border border-ore-gold/30 text-ore-gold px-2 py-0.5 rounded">
                          ORE-{String(p.id).padStart(4, '0')}
                        </span>
                        <span>{p.title || p.name}</span>
                        {isOutOfStock && (
                          <span className="bg-red-500/20 text-red-300 border border-red-500/50 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded">
                            Sin stock
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-ore-muted mt-1">
                        Precio: <strong className="text-ore-gold">${Number(p.price || 0).toLocaleString('es-AR')}</strong> |
                        Stock: <strong className={isOutOfStock ? 'text-red-400' : 'text-ore-cream'}>{prodStock} u.</strong> |
                        Cat: {p.category || p.categories?.name || 'N/A'} |
                        Mat: {p.material || p.materials?.name || 'N/A'}{' '}
                        {usesClosure
                          ? (closureLabel ? `| Cierre: ${closureLabel}` : '')
                          : (p.measure ? `| Medida: ${p.measure}` : '')}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleEdit(p)}
                      className="bg-sky-600 hover:bg-sky-500 text-white px-3.5 py-2 rounded text-xs transition uppercase tracking-wider font-semibold cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-600/80 hover:bg-red-600 text-white px-3.5 py-2 rounded text-xs transition uppercase tracking-wider font-semibold cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-ore-muted text-sm italic py-8 text-center bg-ore-card rounded-lg border border-white/5">
              No se encontraron productos que coincidan con la búsqueda o el filtro.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}