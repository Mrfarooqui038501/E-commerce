import { Star, Plus } from 'lucide-react';

export default function ProductCard({ item }) {
  // 1. Access the first variant safely
  const variant = item.variants?.[0]; 
  
  // 2. Access availability from the variant, not the item
  // Added ?. to handle cases where availability might be missing
  const isOutOfStock = variant?.availability?.initialUnits === 0;

  // If for some reason there are no variants, don't render or show a placeholder
  if (!variant) return null;

  return (
    <div className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500">
      <div className="relative aspect-[4/3] bg-slagte-100 overflow-hidden">
        <img 
          src={item.product.media.thumbnail} 
          alt={item.product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {item.product.tags?.length > 0 && (
          <div className="absolute top-4 left-4 flex gap-2">
            {item.product.tags.map(tag => (
              <span key={tag} className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{item.product.brand}</span>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded text-amber-700 font-bold text-[10px]">
            <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
            {item.product.rating.value}
          </div>
        </div>

        <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 group-hover:text-blue-600 transition-colors">
          {item.product.name}
        </h3>
        
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl font-black text-slate-900">₹{variant.pricing.salePrice}</span>
          {variant.pricing.discountPercent > 0 && (
            <span className="text-sm text-slate-400 line-through">₹{variant.pricing.mrp}</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="text-[10px] text-slate-400">
            <p className="font-semibold text-slate-600">{item.store.storeName}</p>
            <p>{item.store.floorId} • {item.store.zone}</p>
          </div>
          
          <button 
            disabled={isOutOfStock}
            className={`p-3 rounded-2xl transition-all ${
              isOutOfStock 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-slate-900 text-white hover:bg-blue-600 hover:rotate-90'
            }`}
          >
            {isOutOfStock ? <span className="text-[10px] font-bold px-1">OUT</span> : <Plus className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}