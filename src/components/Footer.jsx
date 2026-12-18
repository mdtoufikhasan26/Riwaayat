import { ArrowRight, ChevronDown, Globe, Camera, Share2, MessageCircle } from 'lucide-react';

export default function Footer({ t, lang, onNavigate, onToggleLang }) {
  return (
    <footer className="relative bg-navy text-white/80 pt-20 pb-0 overflow-hidden border-t border-gold/25">
      <div className="max-w-[1340px] mx-auto px-6">
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16">
          {/* Col 1: Brand + Socials */}
          <div>
            <button onClick={() => onNavigate('home')} className="font-serif italic text-3xl text-white font-semibold tracking-wide mb-4 block cursor-pointer">
              {t.brandName}
            </button>
            <p className="text-xs text-white/70 max-w-xs leading-relaxed mb-6">
              {t.footerDesc}
            </p>
            <div className="flex items-center gap-3">
              {[Globe, Camera, Share2, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#social"
                  onClick={(e) => e.preventDefault()}
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/80 hover:border-gold hover:text-gold transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: EXPLORE */}
          <div>
            <h4 className="font-serif text-sm tracking-[1.5px] uppercase text-white mb-5">
              {lang === 'ar' ? 'استكشفي' : 'EXPLORE'}
            </h4>
            <ul className="space-y-3 text-xs text-white/75">
              <li><button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors cursor-pointer">{t.cat1}</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors cursor-pointer">{t.cat2}</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors cursor-pointer">{t.cat3}</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors cursor-pointer">{t.cat4}</button></li>
            </ul>
          </div>

          {/* Col 3: HELP */}
          <div>
            <h4 className="font-serif text-sm tracking-[1.5px] uppercase text-white mb-5">
              {lang === 'ar' ? 'المساعدة' : 'HELP'}
            </h4>
            <ul className="space-y-3 text-xs text-white/75">
              <li><button onClick={() => onNavigate('home')} className="hover:text-gold transition-colors cursor-pointer">{t.navHome}</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-gold transition-colors cursor-pointer">{t.navAbout}</button></li>
              <li><button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors cursor-pointer">{t.navShop}</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-gold transition-colors cursor-pointer">{t.navContact}</button></li>
            </ul>
          </div>

          {/* Col 4: STORE INFORMATION */}
          <div>
            <h4 className="font-serif text-sm tracking-[1.5px] uppercase text-white mb-5">
              {lang === 'ar' ? 'معلومات المتجر' : 'STORE INFORMATION'}
            </h4>
            <ul className="space-y-3 text-xs text-white/75">
              <li>{lang === 'ar' ? 'البريد:' : 'Email:'} hello@riwaayatfashion.qa</li>
              <li>{lang === 'ar' ? 'الهاتف:' : 'Phone:'} <span dir="ltr">+974 5550 1234</span></li>
              <li>{t.contactAddr}</li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 text-white border-b border-white/50 pb-1 hover:text-gold hover:border-gold transition-colors cursor-pointer mt-1"
                >
                  <span>{lang === 'ar' ? 'الاتجاهات' : 'Get direction'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 py-6 flex flex-wrap justify-between items-center gap-4 text-xs text-white/65">
          <span>{t.footerCopy}</span>

          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-white/25 rounded-xs text-white/85 hover:border-gold hover:text-gold transition-colors cursor-pointer"
          >
            <span>{t.langBtn}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2" dir="ltr">
            {/* Visa */}
            <div className="h-7 px-2.5 bg-white rounded-xs flex items-center justify-center">
              <svg viewBox="0 0 48 16" className="h-3.5 w-auto" aria-label="Visa">
                <text x="2" y="13" fill="#1A1F71" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="14" fontStyle="italic">VISA</text>
              </svg>
            </div>
            {/* Mastercard */}
            <div className="h-7 px-2 bg-white rounded-xs flex items-center justify-center">
              <svg viewBox="0 0 36 22" className="h-4 w-auto" aria-label="Mastercard">
                <circle cx="13" cy="11" r="8" fill="#EB001B" />
                <circle cx="23" cy="11" r="8" fill="#F79E1B" fillOpacity="0.88" />
              </svg>
            </div>
            {/* Amex */}
            <div className="h-7 px-2 bg-[#006FCF] rounded-xs flex items-center justify-center">
              <svg viewBox="0 0 38 16" className="h-3.5 w-auto" aria-label="American Express">
                <text x="2" y="12" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="10">AMEX</text>
              </svg>
            </div>
            {/* Apple Pay */}
            <div className="h-7 px-2.5 bg-white rounded-xs flex items-center justify-center">
              <svg viewBox="0 0 48 18" className="h-3.5 w-auto" aria-label="Apple Pay">
                <text x="2" y="13" fill="#000000" fontFamily="-apple-system, BlinkMacSystemFont, sans-serif" fontWeight="600" fontSize="12">&#63743; Pay</text>
              </svg>
            </div>
            {/* Mada */}
            <div className="h-7 px-2.5 bg-white rounded-xs flex items-center justify-center">
              <svg viewBox="0 0 44 16" className="h-3.5 w-auto" aria-label="Mada">
                <rect x="0" y="3" width="6" height="10" rx="1" fill="#00A651" />
                <text x="9" y="12" fill="#0055A5" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="11">mada</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Watermark Brand Name */}
      <div className="select-none pointer-events-none text-center leading-none overflow-hidden pt-2 -mb-4">
        <span className="font-serif text-[14vw] font-semibold uppercase tracking-[0.08em] text-white/[0.045] block">
          RIWAAYAT
        </span>
      </div>
    </footer>
  );
}
