import ProductCard from './ProductCard';

export default function ProductGrid({ products, onReset }) { 
  
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
        <p className="text-slate-400 font-medium">No products match your filters.</p>
        
        <button 
          onClick={onReset} 
          className="mt-4 px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-bold transition-colors"
        >
          Clear all filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
      {products.map((singleItem) => (
        <ProductCard key={singleItem.inventoryId} item={singleItem} />
      ))}
    </div>
  );
}