import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import mallData from './data/mall_inventory_multifilter_dataset.json';

export default function App() {
  // 1. Unified State
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    categories: [],
    brands: [],
    floors: [],
    deliveryOnly: false
  });

  // 2. Comprehensive Filtering Logic
  const filteredProducts = useMemo(() => {
    return mallData.inventory.filter((item) => {
      // Search Logic (Name or Brand)
      const searchTerm = search.toLowerCase();
      const matchesSearch = 
        item.product.name.toLowerCase().includes(searchTerm) ||
        item.product.brand.toLowerCase().includes(searchTerm);
      
      // Category Filter (Multi-select)
      const matchesCat = activeFilters.categories.length === 0 || 
                         activeFilters.categories.includes(item.product.category.name);
      
      // Brand Filter (Multi-select)
      const matchesBrand = activeFilters.brands.length === 0 || 
                           activeFilters.brands.includes(item.product.brand);
      
      // Floor Filter (Multi-select)
      const matchesFloor = activeFilters.floors.length === 0 || 
                           activeFilters.floors.includes(item.store.floorId);
      
      // Toggle Filter (Boolean)
      const matchesDelivery = !activeFilters.deliveryOnly || item.fulfilment.delivery.enabled;

      // Only return true if ALL conditions are met
      return matchesSearch && matchesCat && matchesBrand && matchesFloor && matchesDelivery;
    });
  }, [search, activeFilters]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        mallName={mallData.meta.mallName} 
        search={search} 
        setSearch={setSearch} 
      />
      
      <div className="max-w-400 mx-auto flex flex-col md:flex-row gap-8 p-6">
        <Sidebar 
          data={mallData} 
          activeFilters={activeFilters} 
          setActiveFilters={setActiveFilters} 
        />
        
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900">
              Results <span className="text-slate-400 font-normal">({filteredProducts.length})</span>
            </h1>
          </div>
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  );
}