import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, X, Plus, Minus, MapPin, Phone, Mail, Clock, Crown, Sparkles, HeartHandshake } from 'lucide-react';
import { PRODUCTS, TRANSLATIONS } from './data/storeData';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('riwaayat_lang') || 'en');
  const [page, setPage] = useState('home');
  const [slideIdx, setSlideIdx] = useState(0);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('riwaayat_cart') || '[]'));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('riwaayat_wishlist') || '[]'));
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [detailQty, setDetailQty] = useState(1);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('featured');
  const [toast, setToast] = useState('');
  const [countdown, setCountdown] = useState({ d: '04', h: '14', m: '32', s: '18' });

  const heroTextRef = useRef(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('riwaayat_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('riwaayat_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('riwaayat_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // GSAP Hero Animation on slide or page change
  useEffect(() => {
    if (page === 'home' && heroTextRef.current) {
      gsap.fromTo(
        heroTextRef.current.children,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.12, ease: 'power3.out' }
      );
    }
  }, [slideIdx, page]);

  // Hero Auto-Slider
  useEffect(() => {
    if (page !== 'home') return;
    const timer = setInterval(() => setSlideIdx((prev) => (prev + 1) % 3), 5500);
    return () => clearInterval(timer);
  }, [page]);

  // Countdown Timer
  useEffect(() => {
    const target = Date.now() + 4 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000;
    const timer = setInterval(() => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        d: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        h: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        m: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
        s: String(Math.floor((diff / 1000) % 60)).padStart(2, '0')
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleLanguage = () => {
    const root = document.getElementById('app-shell');
    if (root) {
      gsap.to(root, {
        opacity: 0,
        duration: 0.15,
        onComplete: () => {
          setLang((l) => (l === 'en' ? 'ar' : 'en'));
          gsap.to(root, { opacity: 1, duration: 0.22, delay: 0.04 });
        }
      });
    } else {
      setLang((l) => (l === 'en' ? 'ar' : 'en'));
    }
  };
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedSize('M');
    setDetailQty(1);
    navigate('product');
  };

  const addToCart = (id) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id, qty: 1 }];
    });
    showToast(t.addedToast);
    setCartOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find((prod) => prod.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);

  const slides = [
    { italic: t.hero1Italic, title: t.hero1Title, desc: t.hero1Desc, btn: t.hero1Btn, img: '/assets/images/product-1.jpg' },
    { italic: t.hero2Italic, title: t.hero2Title, desc: t.hero2Desc, btn: t.hero2Btn, img: '/assets/images/product-2.jpg' },
    { italic: t.hero3Italic, title: t.hero3Title, desc: t.hero3Desc, btn: t.hero3Btn, img: '/assets/images/product-3.jpg' }
  ];

  const shopProducts = [...PRODUCTS]
    .filter((p) => filter === 'all' || p.category === filter)
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0));

  const navItems = [
    { key: 'home', label: t.navHome },
    { key: 'about', label: t.navAbout },
    { key: 'shop', label: t.navShop },
    { key: 'contact', label: t.navContact }
  ];

  return (
    <div id="app-shell" className="min-h-screen flex flex-col">
      <Header
        t={t}
        page={page}
        onNavigate={navigate}
        onToggleLang={toggleLanguage}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onToggleMobile={() => setMobileMenu((m) => !m)}
      />

      {/* Mobile Nav Drawer */}
      {mobileMenu && (
        <div className="md:hidden bg-white border-b border-[#E5DFD5] px-6 py-4 flex flex-col gap-3">
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => navigate(n.key)}
              className={`text-start text-xs font-semibold uppercase tracking-[1.5px] py-1.5 ${
                page === n.key ? 'text-gold-dark' : 'text-navy'
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>
      )}

      {/* ==================== HOME PAGE ==================== */}
      {page === 'home' && (
        <main>
          {/* 3. 50/50 Split Hero Slider (Exact Vemus Home 02 Match) */}
          <section className="relative h-auto md:h-[82vh] md:min-h-[540px] md:max-h-[780px] bg-navy overflow-hidden">
            <nav className="hidden md:block absolute top-6 inset-x-0 z-20">
              <div className="max-w-[1340px] mx-auto px-6">
                <ul className="flex items-center gap-8">
                  {navItems.map((n) => (
                    <li key={n.key}>
                      <button
                        onClick={() => navigate(n.key)}
                        className={`text-xs font-semibold tracking-[1.5px] uppercase pb-1 border-b-[1.5px] transition-colors cursor-pointer ${
                          page === n.key ? 'text-gold-light border-gold' : 'text-white/90 border-transparent hover:text-gold-light'
                        }`}
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <div className="grid grid-cols-1 md:grid-cols-2 h-full">
              {/* Left 50% Navy-Gold Marble */}
              <div
                className="order-2 md:order-1 relative flex items-center px-6 sm:px-16 py-12 pb-16 md:py-20 h-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 20% 30%, rgba(196, 164, 106, 0.2) 0%, transparent 55%), radial-gradient(ellipse at 80% 75%, rgba(196, 164, 106, 0.14) 0%, transparent 50%), linear-gradient(135deg, #040914 0%, #060E21 55%, #0A1733 100%)'
                }}
              >
                <div ref={heroTextRef} className="max-w-lg text-white">
                  <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06] uppercase mb-5 font-normal">
                    <em className="italic text-gold-light block">{slides[slideIdx].italic}</em>
                    <span>{slides[slideIdx].title}</span>
                  </h1>
                  <p className="text-xs tracking-[1.5px] uppercase text-white/80 leading-relaxed mb-8 max-w-md">
                    {slides[slideIdx].desc}
                  </p>
                  <button
                    onClick={() => navigate('shop')}
                    className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/65 text-white text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:border-gold hover:text-navy transition-all cursor-pointer"
                  >
                    <span>{slides[slideIdx].btn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right 50% Full-Bleed Photo */}
              <div className="order-1 md:order-2 relative h-[360px] md:h-full overflow-hidden">
                <img
                  src={slides[slideIdx].img}
                  alt={slides[slideIdx].title}
                  className="w-full h-full object-cover object-top transition-all duration-700"
                />
              </div>
            </div>

            {/* Bottom Center Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setSlideIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    slideIdx === i ? 'bg-white ring-4 ring-white/30' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </section>

          {/* 4. Our Categories */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.catKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy">{t.catTitle}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { img: '/assets/images/product-1.jpg', title: t.cat1 },
                  { img: '/assets/images/product-2.jpg', title: t.cat2 },
                  { img: '/assets/images/product-3.jpg', title: t.cat3 },
                  { img: '/assets/images/product-4.jpg', title: t.cat4 }
                ].map((c, idx) => (
                  <div
                    key={idx}
                    onClick={() => navigate('shop')}
                    className="group cursor-pointer rounded overflow-hidden bg-cream border border-[#E5DFD5]"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img src={c.img} alt={c.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4 bg-white text-center">
                      <h3 className="font-serif text-xl text-navy mb-1">{c.title}</h3>
                      <span className="text-[11px] uppercase tracking-[1.5px] text-gold-dark">{t.catItems}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Shop Our Best Sellers */}
          <section className="py-20 bg-cream">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.bestKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy">{t.bestTitle}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {PRODUCTS.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    lang={lang}
                    t={t}
                    isWishlisted={wishlist.includes(p.id)}
                    onAddToCart={addToCart}
                    onQuickView={setQuickView}
                    onToggleWishlist={toggleWishlist}
                    onSelectProduct={openProduct}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 6. Trendy Collection Split */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/5] rounded overflow-hidden border border-gold">
                <img src="/assets/images/product-3.jpg" alt={t.trendyTitle} className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.trendyKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy mb-5">{t.trendyTitle}</h2>
                <p className="text-[#666] mb-7 leading-relaxed">{t.trendyDesc}</p>
                <ul className="space-y-3 mb-8 text-sm font-medium text-navy">
                  {[t.trendyF1, t.trendyF2, t.trendyF3].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-gold" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate('shop')}
                  className="px-7 py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  {t.trendyBtn}
                </button>
              </div>
            </div>
          </section>

          {/* 7. Limited Time Deal Banner */}
          <section className="py-18 bg-navy text-white text-center border-y-2 border-gold">
            <div className="max-w-[1340px] mx-auto px-6">
              <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold block mb-2">{t.dealKicker}</span>
              <h2 className="font-serif text-3xl sm:text-4xl uppercase mb-3">{t.dealTitle}</h2>
              <p className="text-white/80 max-w-lg mx-auto text-sm">{t.dealDesc}</p>

              <div className="flex justify-center gap-3 sm:gap-5 my-8">
                {[
                  { val: countdown.d, label: t.days },
                  { val: countdown.h, label: t.hours },
                  { val: countdown.m, label: t.mins },
                  { val: countdown.s, label: t.secs }
                ].map((box, i) => (
                  <div key={i} className="bg-white/5 border border-gold/40 px-4 sm:px-6 py-4 min-w-[74px] sm:min-w-[90px] rounded">
                    <span className="font-serif text-3xl sm:text-4xl text-gold block leading-none">{box.val}</span>
                    <span className="text-[11px] uppercase tracking-[1.5px] text-white/75 mt-1.5 block">{box.label}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('shop')}
                className="px-8 py-3.5 bg-gold text-navy text-xs font-bold tracking-[1.5px] uppercase hover:bg-gold-light transition-colors cursor-pointer"
              >
                {t.dealBtn}
              </button>
            </div>
          </section>

          {/* 8. Recommend! */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.recKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy">{t.recTitle}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {[...PRODUCTS].reverse().map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    lang={lang}
                    t={t}
                    isWishlisted={wishlist.includes(p.id)}
                    onAddToCart={addToCart}
                    onQuickView={setQuickView}
                    onToggleWishlist={toggleWishlist}
                    onSelectProduct={openProduct}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 9. Behind The Brand */}
          <section className="py-20 bg-cream">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.brandKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy mb-5">{t.brandTitle}</h2>
                <p className="text-[#666] mb-8 leading-relaxed">{t.brandDesc}</p>
                <button
                  onClick={() => navigate('about')}
                  className="px-7 py-3.5 border border-navy text-navy text-xs font-semibold tracking-[1.5px] uppercase hover:bg-navy hover:text-white transition-colors cursor-pointer"
                >
                  {t.brandBtn}
                </button>
              </div>
              <div className="aspect-[4/5] rounded overflow-hidden border border-gold">
                <img src="/assets/images/product-2.jpg" alt={t.brandTitle} className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </section>

          {/* 10. Join The #Riwaayat Tribe */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.tribeKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy">{t.tribeTitle}</h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => navigate('shop')}
                    className="group relative aspect-square overflow-hidden rounded cursor-pointer"
                  >
                    <img src={p.image} alt={p.titleEn} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-navy/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-gold-light text-xs uppercase tracking-[1.5px]">
                      {t.tribeView}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== ABOUT US PAGE ==================== */}
      {page === 'about' && (
        <main>
          {/* 1. Page Hero */}
          <section className="relative bg-navy text-white pt-24 pb-16 text-center border-b-2 border-gold">
            <nav className="hidden md:block absolute top-6 inset-x-0 z-20">
              <div className="max-w-[1340px] mx-auto px-6">
                <ul className="flex items-center gap-8">
                  {navItems.map((n) => (
                    <li key={n.key}>
                      <button
                        onClick={() => navigate(n.key)}
                        className={`text-xs font-semibold tracking-[1.5px] uppercase pb-1 border-b-[1.5px] transition-colors cursor-pointer ${
                          page === n.key ? 'text-gold-light border-gold' : 'text-white/90 border-transparent hover:text-gold-light'
                        }`}
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <h1 className="font-serif text-4xl sm:text-5xl uppercase mb-2">{t.aboutTitle}</h1>
            <div className="text-xs text-gold-light tracking-[1.5px] uppercase">{t.navHome} / {t.navAbout}</div>
          </section>

          {/* 2. Our Story Split */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="aspect-[4/5] rounded overflow-hidden border border-gold">
                <img src="/assets/images/product-1.jpg" alt={t.aboutTitle} className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">{t.aboutStoryKicker}</span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy mb-5">{t.aboutStoryTitle}</h2>
                <p className="text-[#666] mb-4 leading-relaxed">{t.aboutStoryP1}</p>
                <p className="text-[#666] mb-8 leading-relaxed">{t.aboutStoryP2}</p>
                <button
                  onClick={() => navigate('shop')}
                  className="px-7 py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                >
                  {t.hero1Btn}
                </button>
              </div>
            </div>
          </section>

          {/* 3. Brand Pillars / Values */}
          <section className="py-20 bg-cream">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">
                  {lang === 'ar' ? 'قيمنا' : 'Our Philosophy'}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy">
                  {lang === 'ar' ? 'لماذا روايات فاشن' : 'The Riwaayat Standard'}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    Icon: Crown,
                    title: lang === 'ar' ? 'التراث القطري الأصيل' : 'Qatari Heritage',
                    desc: lang === 'ar' ? 'تصاميم مستوحاة من الثقافة القطرية الأصيلة بلمسة عصرية راقية.' : 'Silhouettes inspired by Doha’s rich cultural heritage, reimagined for modern wardrobes.'
                  },
                  {
                    Icon: Sparkles,
                    title: lang === 'ar' ? 'حرفية فائقة' : 'Artisanal Craftsmanship',
                    desc: lang === 'ar' ? 'أجود أنواع الحرير والدانتيل الفرنسي مع تفاصيل متقنة.' : 'Hand-selected silks, French lace, and intricate pearl detailing in every stitch.'
                  },
                  {
                    Icon: HeartHandshake,
                    title: lang === 'ar' ? 'فخامة محتشمة' : 'Modest Luxury',
                    desc: lang === 'ar' ? 'قصات مريحة وأنيقة تناسب جميع مناسباتك الخاصة واليومية.' : 'Effortless grace and tailored comfort designed for Eid, Ramadan, and everyday elegance.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-8 rounded border border-[#E5DFD5] text-center">
                    <div className="w-12 h-12 rounded-full bg-navy text-gold-light flex items-center justify-center mx-auto mb-5">
                      <item.Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-serif text-2xl text-navy mb-3">{item.title}</h3>
                    <p className="text-sm text-[#666] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Stats Bar */}
          <section className="py-16 bg-navy text-white border-y border-gold/30">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { num: '2020', label: lang === 'ar' ? 'تأسست في الدوحة' : 'Founded in Doha' },
                { num: '5,000+', label: lang === 'ar' ? 'عميلة سعيدة في قطر' : 'Happy Clients in Qatar' },
                { num: '100%', label: lang === 'ar' ? 'أقمشة فاخرة منتقاة' : 'Handpicked Fabrics' },
                { num: '24h', label: lang === 'ar' ? 'توصيل سريع داخل الدوحة' : 'Doha Express Delivery' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="font-serif text-4xl sm:text-5xl text-gold mb-2">{stat.num}</div>
                  <div className="text-xs uppercase tracking-[1.5px] text-white/75">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Craftsmanship & Atelier */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">
                  {lang === 'ar' ? 'أتيليه الدوحة' : 'Doha Atelier'}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-navy mb-5">
                  {lang === 'ar' ? 'من التصميم إلى الإطلالة' : 'From Sketch To Silhouette'}
                </h2>
                <p className="text-[#666] mb-6 leading-relaxed">
                  {lang === 'ar'
                    ? 'كل قطعة في روايات تمر بمراحل دقيقة من اختيار الأقمشة والطباعة الحصرية حتى الخياطة النهائية في مشغلنا بالدوحة.'
                    : 'Every Riwaayat garment begins with bespoke fabric sourcing and ends with precision tailoring in our Doha atelier—ensuring an impeccable drape.'}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => navigate('shop')}
                    className="px-7 py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer"
                  >
                    {t.navShop}
                  </button>
                  <button
                    onClick={() => navigate('contact')}
                    className="px-7 py-3.5 border border-navy text-navy text-xs font-semibold tracking-[1.5px] uppercase hover:bg-navy hover:text-white transition-colors cursor-pointer"
                  >
                    {t.navContact}
                  </button>
                </div>
              </div>
              <div className="aspect-[4/5] rounded overflow-hidden border border-gold">
                <img src="/assets/images/product-2.jpg" alt="Doha Atelier" className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== SHOP ALL PAGE ==================== */}
      {page === 'shop' && (
        <main>
          <section className="relative bg-navy text-white pt-24 pb-16 text-center border-b-2 border-gold">
            <nav className="hidden md:block absolute top-6 inset-x-0 z-20">
              <div className="max-w-[1340px] mx-auto px-6">
                <ul className="flex items-center gap-8">
                  {navItems.map((n) => (
                    <li key={n.key}>
                      <button
                        onClick={() => navigate(n.key)}
                        className={`text-xs font-semibold tracking-[1.5px] uppercase pb-1 border-b-[1.5px] transition-colors cursor-pointer ${
                          page === n.key ? 'text-gold-light border-gold' : 'text-white/90 border-transparent hover:text-gold-light'
                        }`}
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <h1 className="font-serif text-4xl sm:text-5xl uppercase mb-2">{t.shopTitle}</h1>
            <div className="text-xs text-gold-light tracking-[1.5px] uppercase">{t.navHome} / {t.navShop}</div>
          </section>
          <section className="py-16">
            <div className="max-w-[1340px] mx-auto px-6">
              <div className="flex flex-wrap justify-between items-center gap-4 pb-6 mb-9 border-b border-[#E5DFD5]">
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { key: 'all', label: t.filterAll },
                    { key: 'jalabiya', label: t.filterJalabiya },
                    { key: 'evening', label: t.filterEvening },
                    { key: 'kaftan', label: t.filterKaftan },
                    { key: 'casual', label: t.filterCasual }
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setFilter(f.key)}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        filter === f.key
                          ? 'bg-navy text-gold-light border-navy'
                          : 'bg-white text-navy border-[#E5DFD5] hover:border-navy'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3.5 py-2 border border-[#E5DFD5] rounded text-xs text-navy bg-white"
                >
                  <option value="featured">{t.sortFeatured}</option>
                  <option value="low">{t.sortLow}</option>
                  <option value="high">{t.sortHigh}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {shopProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    lang={lang}
                    t={t}
                    isWishlisted={wishlist.includes(p.id)}
                    onAddToCart={addToCart}
                    onQuickView={setQuickView}
                    onToggleWishlist={toggleWishlist}
                    onSelectProduct={openProduct}
                  />
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== CONTACT US PAGE ==================== */}
      {page === 'contact' && (
        <main>
          <section className="relative bg-navy text-white pt-24 pb-16 text-center border-b-2 border-gold">
            <nav className="hidden md:block absolute top-6 inset-x-0 z-20">
              <div className="max-w-[1340px] mx-auto px-6">
                <ul className="flex items-center gap-8">
                  {navItems.map((n) => (
                    <li key={n.key}>
                      <button
                        onClick={() => navigate(n.key)}
                        className={`text-xs font-semibold tracking-[1.5px] uppercase pb-1 border-b-[1.5px] transition-colors cursor-pointer ${
                          page === n.key ? 'text-gold-light border-gold' : 'text-white/90 border-transparent hover:text-gold-light'
                        }`}
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <h1 className="font-serif text-4xl sm:text-5xl uppercase mb-2">{t.contactTitle}</h1>
            <div className="text-xs text-gold-light tracking-[1.5px] uppercase">{t.navHome} / {t.navContact}</div>
          </section>
          {/* 2. Quick Info Cards */}
          <section className="py-16 bg-cream">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { Icon: MapPin, title: t.contactAddrTitle, text: t.contactAddr },
                { Icon: Phone, title: t.contactPhoneTitle, text: '+974 5550 1234' },
                { Icon: Mail, title: t.contactEmailTitle, text: 'hello@riwaayatfashion.qa' },
                { Icon: Clock, title: t.contactHoursTitle, text: t.contactHours }
              ].map((c, idx) => (
                <div key={idx} className="bg-white p-7 rounded border border-[#E5DFD5] text-center">
                  <div className="w-11 h-11 rounded-full bg-navy text-gold-light flex items-center justify-center mx-auto mb-4">
                    <c.Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <h4 className="font-serif text-xl text-navy mb-1.5">{c.title}</h4>
                  <p className="text-xs text-[#666] leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Contact Form + Doha Map */}
          <section className="py-20">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              <form
                className="bg-white p-8 sm:p-10 rounded border border-[#E5DFD5] space-y-5 flex flex-col justify-center"
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast(t.formSuccess);
                  e.target.reset();
                }}
              >
                <div>
                  <span className="text-xs font-semibold tracking-[2.5px] uppercase text-gold-dark block mb-2">
                    {lang === 'ar' ? 'تواصلي معنا' : 'Get In Touch'}
                  </span>
                  <h2 className="font-serif text-3xl text-navy uppercase">
                    {lang === 'ar' ? 'أرسلي لنا رسالة' : 'Send Us A Message'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">{t.formName}</label>
                    <input type="text" required className="w-full px-3.5 py-2.5 border border-[#E5DFD5] rounded text-sm outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">{t.formEmail}</label>
                    <input type="email" required className="w-full px-3.5 py-2.5 border border-[#E5DFD5] rounded text-sm outline-none focus:border-gold" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    {lang === 'ar' ? 'رقم الهاتف / الواتساب' : 'Phone / WhatsApp'}
                  </label>
                  <input type="tel" placeholder="+974 ..." className="w-full px-3.5 py-2.5 border border-[#E5DFD5] rounded text-sm outline-none focus:border-gold" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">{t.formMsg}</label>
                  <textarea rows={4} required className="w-full px-3.5 py-2.5 border border-[#E5DFD5] rounded text-sm outline-none focus:border-gold" />
                </div>

                <button type="submit" className="w-full sm:w-auto self-start px-8 py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer">
                  {t.formSend}
                </button>
              </form>

              <div className="flex flex-col gap-6">
                <div className="flex-1 min-h-[320px] rounded overflow-hidden border border-[#E5DFD5]">
                  <iframe
                    title="Msheireb Downtown Doha"
                    src="https://www.google.com/maps?q=Msheireb+Downtown+Doha+Qatar&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="bg-navy text-white p-7 rounded border border-gold/40 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-2xl text-gold mb-1">
                      {lang === 'ar' ? 'خدمة العملاء عبر واتساب' : 'Doha WhatsApp Concierge'}
                    </h4>
                    <p className="text-xs text-white/75">
                      {lang === 'ar' ? 'استفسري عن المقاسات والتوصيل السريع في قطر' : 'Instant assistance with sizing & same-day Doha delivery.'}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/97455501234"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-gold text-navy text-xs font-bold uppercase tracking-[1.5px] hover:bg-gold-light transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================== PRODUCT SINGLE PAGE ==================== */}
      {page === 'product' && selectedProduct && (
        <main>
          <section className="relative bg-navy text-white pt-24 pb-12 text-center border-b-2 border-gold">
            <nav className="hidden md:block absolute top-6 inset-x-0 z-20">
              <div className="max-w-[1340px] mx-auto px-6">
                <ul className="flex items-center gap-8">
                  {navItems.map((n) => (
                    <li key={n.key}>
                      <button
                        onClick={() => navigate(n.key)}
                        className="text-xs font-semibold tracking-[1.5px] uppercase pb-1 border-b-[1.5px] border-transparent text-white/90 hover:text-gold-light transition-colors cursor-pointer"
                      >
                        {n.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <div className="text-xs text-gold-light tracking-[1.5px] uppercase">
              {t.navHome} / {t.navShop} / {lang === 'ar' ? selectedProduct.titleAr : selectedProduct.titleEn}
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-[1340px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div className="aspect-[3/4] rounded overflow-hidden border border-[#E5DFD5] bg-cream">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.titleEn}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div>
                <span className="text-xs font-semibold tracking-[2px] uppercase text-gold-dark block mb-2">
                  {lang === 'ar' ? selectedProduct.catAr : selectedProduct.catEn}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl text-navy mb-3">
                  {lang === 'ar' ? selectedProduct.titleAr : selectedProduct.titleEn}
                </h1>
                <div className="text-2xl font-semibold text-gold-dark mb-5">
                  {selectedProduct.oldPrice && (
                    <span className="line-through text-[#666] font-normal me-3 text-lg">
                      {selectedProduct.oldPrice} QAR
                    </span>
                  )}
                  {selectedProduct.price} QAR
                </div>
                <p className="text-sm text-[#666] leading-relaxed mb-7">
                  {lang === 'ar' ? selectedProduct.descAr : selectedProduct.descEn}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <div className="text-xs font-semibold uppercase tracking-[1.5px] text-navy mb-2.5">
                    {lang === 'ar' ? 'المقاس' : 'Select Size'}
                  </div>
                  <div className="flex gap-2.5">
                    {['S', 'M', 'L', 'XL'].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`w-11 h-10 text-xs font-semibold border rounded-xs transition-colors cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-navy text-gold-light border-navy'
                            : 'bg-white text-navy border-[#E5DFD5] hover:border-navy'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Qty + Add to Cart */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <div className="inline-flex items-center border border-[#E5DFD5] h-12">
                    <button onClick={() => setDetailQty((q) => Math.max(1, q - 1))} className="px-3.5 h-full cursor-pointer">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-sm font-semibold">{detailQty}</span>
                    <button onClick={() => setDetailQty((q) => q + 1)} className="px-3.5 h-full cursor-pointer">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      for (let i = 0; i < detailQty; i++) addToCart(selectedProduct.id);
                    }}
                    className="flex-1 h-12 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer px-8"
                  >
                    {t.addToCart}
                  </button>
                </div>

                {/* Demo Specifications */}
                <div className="border-t border-[#E5DFD5] pt-6 space-y-2.5 text-xs text-[#666]">
                  <div className="flex justify-between">
                    <span className="font-semibold text-navy">{lang === 'ar' ? 'الخامة:' : 'Fabric:'}</span>
                    <span>{lang === 'ar' ? 'حرير طبيعي فاخر / دانتيل فرنسي' : '100% Premium Silk Blend / French Lace'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-navy">{lang === 'ar' ? 'التصميم:' : 'Origin:'}</span>
                    <span>{lang === 'ar' ? 'أتيليه الدوحة، قطر' : 'Doha Atelier, Qatar'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-navy">{lang === 'ar' ? 'التوصيل:' : 'Delivery:'}</span>
                    <span>{lang === 'ar' ? 'توصيل في نفس اليوم داخل الدوحة' : 'Same-day Express Delivery in Doha'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-navy">{lang === 'ar' ? 'العناية:' : 'Care:'}</span>
                    <span>{lang === 'ar' ? 'تنظيف جاف فقط' : 'Dry Clean Only'}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer t={t} lang={lang} onNavigate={navigate} onToggleLang={toggleLanguage} />

      {/* Cart Drawer */}
      {(cartOpen || quickView) && (
        <div
          className="fixed inset-0 bg-navy/55 z-50"
          onClick={() => {
            setCartOpen(false);
            setQuickView(null);
          }}
        />
      )}

      <aside
        className={`fixed top-0 end-0 w-full max-w-[400px] h-screen bg-white z-50 flex flex-col shadow-2xl transition-opacity duration-250 ${
          cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-6 py-5 bg-navy text-gold-light flex justify-between items-center">
          <h3 className="font-serif text-xl">{t.cartTitle}</h3>
          <button onClick={() => setCartOpen(false)} className="cursor-pointer"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {!cart.length ? (
            <p className="text-center text-[#666] py-10 text-sm">{t.cartEmpty}</p>
          ) : (
            cart.map((item) => {
              const p = PRODUCTS.find((prod) => prod.id === item.id);
              if (!p) return null;
              return (
                <div key={p.id} className="flex gap-3.5 pb-4 mb-4 border-b border-[#E5DFD5]">
                  <img src={p.image} alt={p.titleEn} className="w-16 h-22 object-cover rounded-xs" />
                  <div className="flex-1">
                    <div className="font-serif text-lg text-navy">{lang === 'ar' ? p.titleAr : p.titleEn}</div>
                    <div className="text-xs font-semibold text-gold-dark my-1">{p.price} QAR</div>
                    <div className="inline-flex items-center border border-[#E5DFD5]">
                      <button onClick={() => changeQty(p.id, -1)} className="p-1.5 cursor-pointer"><Minus className="w-3 h-3" /></button>
                      <span className="px-3 text-xs">{item.qty}</span>
                      <button onClick={() => changeQty(p.id, 1)} className="p-1.5 cursor-pointer"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <div className="p-6 bg-cream border-t border-[#E5DFD5]">
          <div className="flex justify-between font-bold text-navy mb-4">
            <span>{t.cartSubtotal}</span>
            <span>{cartSubtotal} QAR</span>
          </div>
          <button
            onClick={() => {
              setCartOpen(false);
              navigate('contact');
            }}
            className="w-full py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer"
          >
            {t.cartCheckout}
          </button>
        </div>
      </aside>

      {/* Quick View Modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 pointer-events-none">
          <div className="bg-white max-w-3xl w-full rounded overflow-hidden grid grid-cols-1 md:grid-cols-2 relative shadow-2xl pointer-events-auto">
            <button
              onClick={() => setQuickView(null)}
              className="absolute top-3.5 end-3.5 w-8 h-8 rounded-full bg-cream text-navy flex items-center justify-center z-10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img src={quickView.image} alt={quickView.titleEn} className="w-full h-full object-cover max-h-[460px]" />
            <div className="p-8 flex flex-col justify-center">
              <div className="text-[11px] uppercase tracking-[1.5px] text-[#666] mb-1.5">
                {lang === 'ar' ? quickView.catAr : quickView.catEn}
              </div>
              <h2 className="font-serif text-3xl text-navy mb-2">{lang === 'ar' ? quickView.titleAr : quickView.titleEn}</h2>
              <div className="text-lg font-semibold text-gold-dark mb-4">{quickView.price} QAR</div>
              <p className="text-sm text-[#666] mb-6 leading-relaxed">{lang === 'ar' ? quickView.descAr : quickView.descEn}</p>
              <button
                onClick={() => {
                  addToCart(quickView.id);
                  setQuickView(null);
                }}
                className="py-3.5 bg-navy text-gold-light text-xs font-semibold tracking-[1.5px] uppercase hover:bg-gold hover:text-navy transition-colors cursor-pointer"
              >
                {t.addToCart}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-navy text-gold-light px-6 py-3 rounded text-xs font-semibold border border-gold shadow-lg z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
