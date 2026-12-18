import { Search, User, Heart, ShoppingBag, ChevronDown, Menu } from 'lucide-react';

export default function Header({ t, page, onNavigate, onToggleLang, wishlistCount, cartCount, onOpenCart, onToggleMobile }) {
  const navItems = [
    { key: 'home', label: t.navHome },
    { key: 'about', label: t.navAbout },
    { key: 'shop', label: t.navShop },
    { key: 'contact', label: t.navContact }
  ];
  return (
    <>
      {/* 1. Top Announcement Marquee */}
      <div className="bg-navy text-gold-light text-[11px] tracking-[1.8px] uppercase py-2.5 overflow-hidden border-b border-gold/20">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[t.marquee1, t.marquee2, t.marquee3, t.marquee1, t.marquee2, t.marquee3].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="w-6 h-[1px] bg-gold/50 inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. White Header (Left: Currency & Lang | Center: Logo | Right: Lucide Icons) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5DFD5]">
        <div className="max-w-[1340px] mx-auto px-6 h-[68px] grid grid-cols-3 items-center gap-4">
          {/* Left */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-navy">
              (QAR ﷼) <ChevronDown className="w-3.5 h-3.5 text-navy/60" />
            </span>
            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold-dark transition-colors cursor-pointer"
            >
              {t.langBtn} <ChevronDown className="w-3.5 h-3.5 text-navy/60" />
            </button>
          </div>

          {/* Center Logo */}
          <div className="flex justify-center">
            <button onClick={() => onNavigate('home')} className="flex items-center cursor-pointer">
              <span className="font-serif italic text-[28px] font-semibold text-navy tracking-wide">
                {t.brandName}
              </span>
            </button>
          </div>

          {/* Right Icons */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <button className="p-2 text-navy hover:text-gold-dark transition-colors hidden sm:inline-flex cursor-pointer" aria-label="Search">
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
            <button className="p-2 text-navy hover:text-gold-dark transition-colors hidden sm:inline-flex cursor-pointer" aria-label="Account">
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
            <button className="relative p-2 text-navy hover:text-gold-dark transition-colors cursor-pointer" aria-label="Wishlist">
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-navy text-gold-light text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            </button>
            <button onClick={onOpenCart} className="relative p-2 text-navy hover:text-gold-dark transition-colors cursor-pointer" aria-label="Cart">
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-navy text-gold-light text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
            <button onClick={onToggleMobile} className="p-2 text-navy md:hidden cursor-pointer" aria-label="Menu">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
