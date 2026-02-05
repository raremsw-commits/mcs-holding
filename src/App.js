import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Camera, Bell, CreditCard, ShoppingCart, 
  X, CheckCircle2, Lock, ChevronRight, Zap, MapPin, Phone,
  Users, Truck, Eye, Smartphone, LayoutDashboard, Radio, Heart, Trash2, Plus, Minus, Star
} from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'MCS UltraEye 4K', price: 125000, desc: 'AI-камера с распознаванием лиц и ночным видением.', icon: <Camera size={32}/> },
  { id: 2, name: 'CyberLock MCS-G3', price: 89000, desc: 'Биометрический замок. Доступ по Face ID.', icon: <Lock size={32}/> },
  { id: 3, name: 'Signal Shield Pro', price: 55000, desc: 'Защита от глушилок и хакерских атак.', icon: <Radio size={32}/> },
  { id: 4, name: 'MCS Multi-Sensor', price: 35000, desc: 'Датчик дыма, воды и движения в одном.', icon: <Bell size={32}/> },
  { id: 5, name: 'SOS Button MCS', price: 15000, desc: 'Кнопка вызова ГБР в один клик.', icon: <Smartphone size={32}/> },
  { id: 6, name: 'MCS Control Hub', price: 150000, desc: 'Центральный пульт управления безопасностью.', icon: <LayoutDashboard size={32}/> },
];

const REVIEWS = [
  { id: 1, name: "Андрей С.", text: "Лучшая охрана в городе. ГБР приехали за 4 минуты, когда сработал датчик на складе. MCS — это мощь!", stars: 5 },
  { id: 2, name: "Жангирхан Б.", text: "Поставил систему CyberLock MCS в офис. Забыл про ключи, теперь всё по отпечатку. Технологии на высоте.", stars: 5 },
  { id: 3, name: "Алибек Т.", text: "Заказывал сопровождение ценного груза из Алматы в Астану. Ребята профессионалы, всё четко и вовремя.", stars: 5 },
  { id: 4, name: "Мария К.", text: "Установили видеонаблюдение дома. Теперь через приложение вижу всё, что происходит. Очень удобно!", stars: 4 },
];

const SERVICES = [
  { n: 'Пультовая охрана', d: 'Мониторинг 24/7 и выезд ГБР за 5 минут.', p: 'от 15 000 ₸', i: <Zap/> },
  { n: 'Охрана бизнеса', d: 'Стационарные посты и контроль доступа.', p: 'от 250 000 ₸', i: <ShieldCheck/> },
  { n: 'Сопровождение грузов', d: 'Вооруженная охрана ценных перевозок.', p: 'от 80 000 ₸', i: <Truck/> },
  { n: 'Личная охрана VIP', d: 'Телохранители с высшей подготовкой.', p: 'от 500 000 ₸', i: <Users/> },
  { n: 'MCS Видеоаналитика', d: 'Проектирование зон без слепых пятен.', p: 'от 100 000 ₸', i: <Eye/> },
  { n: 'Кнопка SOS', d: 'Вызов защиты по GPS через смартфон.', p: 'от 5 000 ₸', i: <Smartphone/> },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item));
    } else {
      setCart([...cart, {...product, qty: 1}]);
    }
    setShowCartModal(true);
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  
  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return {...item, qty: newQty};
      }
      return item;
    }));
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setShowCartModal(false);
        setCart([]);
        setPage('home');
      }, 3000);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-sans">
      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div onClick={() => setPage('home')} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <ShieldCheck className="text-white font-bold" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter uppercase italic block leading-none">MCS</span>
              <span className="text-[8px] text-blue-500 font-bold uppercase tracking-widest">Mansur Cyber Security</span>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-500">
            {['home', 'services', 'shop'].map((p) => (
              <button key={p} onClick={() => setPage(p)} className={`hover:text-blue-500 transition-all ${page === p ? 'text-blue-500' : ''}`}>
                {p === 'home' ? 'Главная' : p === 'services' ? 'Услуги' : 'Магазин'}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <button onClick={() => setShowCartModal(true)} className="relative p-2 text-gray-400 hover:text-white transition-all">
                <ShoppingCart size={22} />
                {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 text-[9px] w-5 h-5 rounded-full flex items-center justify-center text-white font-bold">{cart.length}</span>}
             </button>
             <a href="tel:+77071114999" className="hidden lg:flex bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase hover:bg-blue-600 transition-all items-center gap-2">
               <Phone size={14} className="text-blue-500" /> +7 707 111 4999
             </a>
          </div>
        </div>
      </header>

      {/* RENDER PAGES */}
      <div className="pt-20">
        {page === 'home' && (
          <div className="animate-in fade-in duration-1000">
            {/* HERO */}
            <section className="px-6 py-32 max-w-7xl mx-auto text-center">
              <div className="inline-block px-4 py-1 border border-blue-500/30 rounded-full text-blue-500 text-[10px] font-black uppercase tracking-widest mb-8">Next Gen Security Systems</div>
              <h1 className="text-6xl md:text-[130px] font-black leading-none tracking-tighter mb-8 uppercase italic underline decoration-blue-600 decoration-8">MCS HOLDING</h1>
              <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-12 italic font-medium">Ваша безопасность — это наша цифровая ответственность. Решения MCS защищают тысячи объектов по всему Казахстану.</p>
              <div className="flex flex-col md:flex-row gap-6 justify-center">
                <button onClick={() => setPage('shop')} className="bg-blue-600 px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-blue-600/20">В МАГАЗИН MCS</button>
                <button onClick={() => setPage('services')} className="bg-white/5 border border-white/10 px-12 py-6 rounded-3xl font-black text-xl hover:bg-white/10 transition-all">УСЛУГИ ОХРАНЫ</button>
              </div>
            </section>

            {/* REVIEWS SECTION */}
            <section className="px-6 py-24 bg-white/[0.02]">
              <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">Клиенты о MCS</h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
              </div>
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {REVIEWS.map((r) => (
                  <div key={r.id} className="p-8 bg-white/5 border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all">
                    <div className="flex gap-1 mb-4">
                      {[...Array(r.stars)].map((_, i) => <Star key={i} size={14} className="fill-blue-500 text-blue-500" />)}
                    </div>
                    <p className="text-gray-400 text-sm mb-6 italic leading-relaxed">"{r.text}"</p>
                    <p className="text-white font-black uppercase text-xs italic">{r.name}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {page === 'shop' && (
          <div className="px-6 py-20 max-w-7xl mx-auto animate-in slide-in-from-bottom-10">
            <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-16 underline decoration-blue-600">MCS Market</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {PRODUCTS.map((p) => (
                <div key={p.id} className="bg-[#0d0d0f] border border-white/5 p-10 rounded-[50px] hover:border-blue-500/50 transition-all group relative">
                  <button onClick={() => toggleFavorite(p.id)} className={`absolute top-10 right-10 ${favorites.includes(p.id) ? 'text-red-500' : 'text-gray-700 hover:text-white'}`}>
                    <Heart size={24} fill={favorites.includes(p.id) ? "currentColor" : "none"} />
                  </button>
                  <div className="text-blue-500 mb-10 bg-blue-600/10 w-24 h-24 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-2xl shadow-blue-600/10">
                    {p.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter">{p.name}</h3>
                  <p className="text-gray-500 mb-10 text-sm font-medium">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black tracking-tighter font-mono">{p.price.toLocaleString()} ₸</span>
                    <button onClick={() => addToCart(p)} className="p-5 bg-white text-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all">
                      <ShoppingCart size={24}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === 'services' && (
          <div className="px-6 py-20 max-w-5xl mx-auto">
            <h2 className="text-5xl font-black mb-20 uppercase italic text-center underline decoration-blue-600">Направления MCS</h2>
            <div className="grid gap-6">
              {SERVICES.map((s, idx) => (
                <div key={idx} className="p-10 bg-white/5 border border-white/5 rounded-[40px] flex flex-col md:flex-row items-center justify-between hover:bg-blue-600/5 hover:border-blue-500 transition-all group">
                  <div className="flex flex-col md:flex-row items-center gap-10 mb-6 md:mb-0">
                    <div className="text-blue-500 bg-blue-500/10 p-6 rounded-3xl group-hover:scale-110 transition-transform">{s.i}</div>
                    <div className="text-center md:text-left">
                      <h3 className="text-3xl font-black uppercase italic mb-2 tracking-tighter">{s.n}</h3>
                      <p className="text-gray-500 font-medium">{s.d}</p>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <p className="text-blue-500 font-black text-xl mb-4 italic">{s.p}</p>
                    <button onClick={() => window.location.href='tel:+77071114999'} className="px-8 py-3 border border-white/10 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-all">Заказать</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="mt-40 border-t border-white/5 py-32 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-2">
            <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-8">MCS <span className="text-blue-600">HOLDING</span></h3>
            <p className="text-gray-500 max-w-sm mb-10 leading-relaxed">Лидер инновационных систем безопасности в Казахстане. От частных квартир до правительственных объектов.</p>
            <div className="flex gap-4">
              <a href="tel:+77071114999" className="p-4 bg-white/5 rounded-2xl hover:text-blue-500 transition-all"><Phone/></a>
              <div className="p-4 bg-white/5 rounded-2xl hover:text-blue-500 transition-all"><MapPin/></div>
            </div>
          </div>
          <div className="space-y-6 text-center md:text-left">
             <h4 className="text-blue-500 font-black uppercase text-xs tracking-[0.3em]">Контакт-центр</h4>
             <a href="tel:+77071114999" className="text-2xl font-black italic">+7 707 111 4999</a>
             <p className="text-gray-700 font-bold uppercase text-[10px]">Круглосуточный прием заявок 24/7/365</p>
          </div>
          <div className="text-center md:text-right">
             <h4 className="text-gray-500 font-black uppercase text-[10px] mb-4">Статус MCS</h4>
             <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-2 rounded-full font-bold text-[10px]">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                СИСТЕМЫ ОНЛАЙН
             </div>
          </div>
        </div>
      </footer>

      {/* MODAL CART */}
      {showCartModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-end">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => !isProcessing && setShowCartModal(false)}></div>
          <div className="relative bg-[#0d0d0f] border-l border-white/10 w-full max-w-lg h-full p-12 flex flex-col shadow-2xl animate-in slide-in-from-right duration-500 overflow-y-auto">
            {isSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="w-24 h-24 text-blue-500 mb-10 animate-bounce" />
                <h2 className="text-5xl font-black uppercase italic mb-4">MCS ОПЛАЧЕНО</h2>
                <p className="text-gray-500 italic">Наш менеджер свяжется с вами.</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-16">
                  <h3 className="text-3xl font-black uppercase italic">Корзина MCS</h3>
                  <button onClick={() => setShowCartModal(false)}><X size={32}/></button>
                </div>
                
                <div className="flex-1 space-y-8 mb-16">
                  {cart.length === 0 ? (
                    <div className="text-center opacity-10 font-black text-4xl uppercase italic py-20">Пусто</div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-8 p-6 bg-white/5 rounded-[32px] border border-white/5">
                        <div className="text-blue-500">{item.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-black uppercase italic text-xs mb-1">{item.name}</h4>
                          <p className="text-blue-500 font-black">{(item.price * item.qty).toLocaleString()} ₸</p>
                        </div>
                        <div className="flex items-center gap-4 bg-black p-2 rounded-2xl border border-white/10">
                          <button onClick={() => updateQty(item.id, -1)} className="hover:text-blue-500"><Minus size={16}/></button>
                          <span className="font-bold w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="hover:text-blue-500"><Plus size={16}/></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-700 hover:text-red-500"><Trash2 size={20}/></button>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <form onSubmit={handlePay} className="space-y-6 pt-10 border-t border-white/10">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-gray-600 font-black uppercase text-xs tracking-widest">ИТОГО К ОПЛАТЕ:</span>
                      <span className="text-4xl font-black text-blue-500 italic tracking-tighter">{totalPrice.toLocaleString()} ₸</span>
                    </div>
                    <div className="space-y-4">
                       <input required placeholder="ДАННЫЕ ВЛАДЕЛЬЦА" className="w-full bg-white/5 border border-white/5 p-5 rounded-2xl outline-none focus:border-blue-500 font-bold uppercase text-[10px]" />
                       <input required placeholder="НОМЕР КАРТЫ" className="w-full bg-white/5 border border-white/5 p-5 rounded-2xl outline-none focus:border-blue-500 font-mono tracking-widest text-lg" />
                       <div className="grid grid-cols-2 gap-4">
                         <input required placeholder="ММ/ГГ" className="bg-white/5 border border-white/5 p-5 rounded-2xl outline-none focus:border-blue-500 text-center font-bold" />
                         <input required placeholder="CVV" type="password" className="bg-white/5 border border-white/5 p-5 rounded-2xl outline-none focus:border-blue-500 text-center font-bold" />
                       </div>
                    </div>
                    <button type="submit" disabled={isProcessing} className="w-full py-8 bg-blue-600 rounded-[40px] font-black text-2xl uppercase tracking-tighter shadow-2xl shadow-blue-600/30">
                      {isProcessing ? "MCS PROCESSING..." : "ПОДТВЕРДИТЬ ОПЛАТУ"}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}