import { Filter, ChevronRight } from 'lucide-react';

export default function Sidebar({ data, activeFilters, setActiveFilters }) {
  const brands = [...new Set(data.inventory.map(i => i.product.brand))].sort();

  const handleToggle = (key, value) => {
    setActiveFilters(prev => {
      const currentList = prev[key];
      const newList = currentList.includes(value)
        ? currentList.filter(item => item !== value)
        : [...currentList, value];
      return { ...prev, [key]: newList };
    });
  };

  return (
    <aside className="w-full md:w-80 space-y-8 shrink-0 md:sticky md:top-24 h-fit">
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-8 text-slate-900 font-bold">
          <Filter className="w-5 h-5 text-blue-600" /> 
          <span className="uppercase tracking-widest text-sm">Filters</span>
        </div>

        {/* Delivery Toggle */}
        <div className="mb-8 p-4 bg-blue-50 rounded-2xl flex items-center justify-between">
          <span className="text-sm font-bold text-blue-900">Fast Delivery</span>
          <button 
            onClick={() => setActiveFilters(prev => ({...prev, deliveryOnly: !prev.deliveryOnly}))}
            className={`w-12 h-6 rounded-full transition-colors relative ${activeFilters.deliveryOnly ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${activeFilters.deliveryOnly ? 'left-7' : 'left-1'}`} />
          </button>
        </div>

        {/* Category List */}
        <div className="mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Categories</h3>
          <div className="space-y-2">
            {data.taxonomy.map(cat => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={activeFilters.categories.includes(cat.name)}
                  onChange={() => handleToggle('categories', cat.name)}
                  className="w-5 h-5 rounded-lg border-slate-300 text-blue-600 focus:ring-blue-500 transition-all"
                />
                <span className={`text-sm font-medium transition-colors ${activeFilters.categories.includes(cat.name) ? 'text-blue-600' : 'text-slate-600'}`}>
                  {cat.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Floor Selection */}
        <div className="mb-8">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Mall Levels</h3>
          <div className="grid grid-cols-2 gap-2">
            {data.floors.map(floor => (
              <button 
                key={floor.floorId}
                onClick={() => handleToggle('floors', floor.floorId)}
                className={`py-2 px-3 text-[10px] font-bold rounded-xl border-2 transition-all ${
                  activeFilters.floors.includes(floor.floorId)
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-slate-100 text-slate-400 hover:border-slate-200'
                }`}
              >
                {floor.label}
              </button>
            ))}
          </div>
        </div>

        {/* Brand Scrollbox */}
        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Brands</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {brands.map(brand => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={activeFilters.brands.includes(brand)}
                  onChange={() => handleToggle('brands', brand)}
                  className="w-5 h-5 rounded-lg border-slate-300 text-blue-600"
                />
                <span className="text-sm font-medium text-slate-600">{brand}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}