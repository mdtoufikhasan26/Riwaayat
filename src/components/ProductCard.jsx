import { Eye, Heart } from 'lucide-react';

export default function ProductCard({ product, lang, t, isWishlisted, onAddToCart, onQuickView, onToggleWishlist, onSelectProduct }) {
  const title = lang === 'ar' ? product.titleAr : product.titleEn;
  const cat = lang === 'ar' ? product.catAr : product.catEn;
  const badge = lang === 'ar' ? product.badgeAr : product.badgeEn;

  return (
    <article className="group bg-white border border-[#E5DFD5] rounded overflow-hidden transition-colors duration-300 hover:border-gold">
      <div className="relative aspect-[3/4] overflow-hidden bg-cream">
        {badge && (
          <span className="absolute top-3 start-3 z-10 bg-navy text-gold-light text-[10px] font-bold tracking-[1.2px] uppercase px-2.5 py-1 rounded-xs">
            {badge}
          </span>
        )}
        <img
          src={product.image}
          alt={title}
          loading="lazy"
          onClick={() => onSelectProduct?.(product)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 cursor-pointer"
        />
        <div className="absolute bottom-3.5 inset-x-3.5 z-10 flex gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => onAddToCart(product.id)}
            className="flex-1 bg-navy text-gold-light hover:bg-gold hover:text-navy text-[11px] font-semibold tracking-[1.2px] uppercase py-2.5 px-3 rounded-xs transition-colors cursor-pointer"
          >
            {t.addToCart}
          </button>
          <button
            onClick={() => onQuickView(product)}
            className="w-9 h-9 bg-white text-navy hover:bg-gold rounded-xs flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onToggleWishlist(product.id)}
            className={`w-9 h-9 rounded-xs flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
              isWishlisted ? 'bg-gold text-navy' : 'bg-white text-navy hover:bg-gold'
            }`}
            title="Wishlist"
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="p-4 text-center">
        <div className="text-[11px] uppercase tracking-[1.5px] text-[#666] mb-1.5">{cat}</div>
        <h3
          onClick={() => onSelectProduct?.(product)}
          className="font-serif text-xl text-navy mb-2 cursor-pointer hover:text-gold-dark transition-colors"
        >
          {title}
        </h3>
        <div className="text-[15px] font-semibold text-gold-dark">
          {product.oldPrice && (
            <span className="line-through text-[#666] font-normal me-2 text-[13px]">
              {product.oldPrice} QAR
            </span>
          )}
          {product.price} QAR
        </div>
      </div>
    </article>
  );
}
