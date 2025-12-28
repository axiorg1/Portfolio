import React, { useState, useRef, useEffect } from 'react';
import { 
  Instagram, Send, Play, Pause, SkipBack, SkipForward,
  Bot, Cpu, Menu, X, User, Film, 
  Code2, Lock, TrendingUp, Zap, ExternalLink,
  Heart, MessageCircle, Eye, Share2, Star, Award, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Rasmiy Logotiplar ---
const TonIcon = () => (
  <svg width="28" height="28" viewBox="0 0 512 512" fill="none">
    <path d="M256 512C397.385 512 512 397.385 512 256C512 114.615 397.385 0 256 0C114.615 0 0 114.615 0 256C0 397.385 114.615 512 256 512Z" fill="#0088CC"/>
    <path d="M141.282 165.41C141.282 160.038 145.641 155.679 151.013 155.679H360.987C366.359 155.679 370.718 160.038 370.718 165.41V182.051C370.718 187.423 366.359 191.782 360.987 191.782H151.013C145.641 191.782 141.282 187.423 141.282 182.051V165.41Z" fill="white"/>
    <path d="M233.846 191.782H278.154V356.321H233.846V191.782Z" fill="white"/>
  </svg>
);

const UsdtIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="16" fill="#26A17B"/>
    <path d="M17.92 12.03v-1.68h4.55V7.41H9.53v2.94h4.55v1.68c-4.14.2-7.22 1.05-7.22 2.07 0 1.02 3.08 1.87 7.22 2.07v6.62h3.84v-6.62c4.14-.2 7.22-1.05 7.22-2.07 0-1.02-3.08-1.87-7.22-2.07zm0 3.73V15.7c3.27-.16 5.82-.77 5.82-1.5 0-.73-2.55-1.34-5.82-1.5v3.06z" fill="white"/>
  </svg>
);

const VerifiedBadge = () => (
  <motion.svg 
    animate={{ scale: [1, 1.2, 1] }} 
    transition={{ duration: 2, repeat: Infinity }}
    width="16" height="16" viewBox="0 0 24 24" fill="none" className="ml-1"
  >
    <path d="M10.29 2.3a2.63 2.63 0 0 1 3.42 0l.66.58c.45.4.98.63 1.54.7l.87.1c1.3.16 2.33 1.2 2.49 2.5l.1.87c.07.56.3 1.1.7 1.54l.58.66a2.63 2.63 0 0 1 0 3.42l-.58.66c-.4.45-.63.98-.7 1.54l-.1.87c-.16 1.3-1.2 2.33-2.5 2.49l-.87.1c-.56.07-1.1.3-1.54.7l-.66.58a2.63 2.63 0 0 1-3.42 0l-.66-.58c-.45-.4-.98-.63-1.54-.7l-.87-.1c-1.3-.16-2.33-1.2-2.49-2.5l-.1-.87c-.07-.56-.3-1.1-.7-1.54l-.58-.66a2.63 2.63 0 0 1 0-3.42l.58-.66c.4-.45.63-.98.7-1.54l.1-.87c.16-1.3 1.2-2.33 2.5-2.49l.87-.1c.56-.07 1.1-.3 1.54-.7l.66-.58Z" fill="#0095f6"/>
    <path d="m9 12 2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </motion.svg>
);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [prices, setPrices] = useState({ ton: 19954, usdt: 12182 });
  const audioRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 5000);
    const interval = setInterval(() => {
      setPrices({
        ton: 19950 + Math.floor(Math.random() * 15),
        usdt: 12180 + Math.floor(Math.random() * 5)
      });
    }, 3000);
    return () => { clearTimeout(timer); clearInterval(interval); };
  }, []);

  const tracks = [
    { title: "Nashed", artist: "M.Nasriddinov", src: "/music3.mp3" },
    { title: "Lyubi Menya", artist: "Remix Version", src: "/music2.mp3" }
  ];

  const projects = [
    { id: '@Rasmiyat_uz_bot', title: 'Hokimiyat System', desc: 'Mahalla ovoz berish va raqamli boshqaruv platformasi.', link: 'https://t.me/Rasmiyat_uz_bot' },
    { id: '@myassistancasbot', title: 'My Assistance', desc: 'Xavfsiz aloqa va shaxsiy menejer boti.', link: 'https://t.me/myassistancasbot' },
    { id: '@uno_uz_bot', title: 'Uno Game Master', desc: 'Telegram guruhlari uchun eng mashhur karta oʻyini.', link: 'https://t.me/uno_uz_bot' },
    { id: '@zeezsmmbot', title: 'Zeez Media Kino', desc: 'Barcha yangi kinolar va HD premyeralar bazasi.', link: 'https://t.me/zeezsmmbot' },
    { id: '@Noldan_Tredgacha_bot', title: 'Trading Academy', desc: 'Digital mahsulotlar va professional trading darslari.', link: 'https://t.me/Noldan_Tredgacha_bot' },
    { id: '@translateruzbengbot', title: 'AI Translator', desc: 'Sunʼiy intellekt asosida ishlovchi aqlli tarjimon.', link: 'https://t.me/translateruzbengbot' }
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  if (loading) return (
    <div className="h-screen bg-[#080707] flex flex-col items-center justify-center overflow-hidden">
      <motion.div 
        animate={{ 
          rotate: 360, 
          boxShadow: ["0 0 20px #D4AF37", "0 0 50px #D4AF37", "0 0 20px #D4AF37"] 
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="w-24 h-24 border-t-4 border-[#D4AF37] rounded-full flex items-center justify-center mb-8"
      >
        <span className="text-5xl font-black text-[#D4AF37]">N</span>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-2xl font-black text-white uppercase tracking-[0.4em]"
      >
        MUHAMMADJON
      </motion.h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080707] text-[#e7e5e4] pb-24 font-sans overflow-x-hidden">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brown-900/10 blur-[100px] rounded-full" 
        />
      </div>

      {/* HEADER */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-5 backdrop-blur-2xl border-b border-white/5 flex justify-between items-center">
        <motion.div whileHover={{ scale: 1.1 }} className="text-2xl font-black tracking-tighter text-[#D4AF37] drop-shadow-md">M.NASRIDDINOV</motion.div>
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="p-2 bg-white/5 rounded-2xl border border-[#D4AF37]/20 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} className="text-[#D4AF37]" />}
        </motion.button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="fixed inset-0 bg-[#080707]/98 z-[90] flex flex-col items-center justify-center space-y-8 backdrop-blur-3xl"
          >
            {['About Me', 'Skills', 'Projects', 'My Blog', 'TON / USDT', 'Contact'].map((item, idx) => (
              <motion.button 
                key={item} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                onClick={() => scrollTo(item.toLowerCase().replace(/ /g, ''))} 
                className="text-4xl font-black uppercase tracking-tighter hover:text-[#D4AF37] hover:scale-110 transition-all"
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-md mx-auto px-6 pt-32 space-y-28 relative z-10">
        
        {/* HERO SECTION */}
        <section className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ rotateY: 180, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 1.5 }}
            className="relative"
          >
            <motion.div 
              animate={{ boxShadow: ["0 0 20px #D4AF37", "0 0 60px #D4AF37", "0 0 20px #D4AF37"] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="relative p-1 rounded-[4rem] bg-gradient-to-tr from-[#D4AF37] to-transparent"
            >
              <img src="/main-avatar.png" className="w-44 h-44 rounded-[3.8rem] object-cover border-4 border-[#080707]" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-3 -right-3 bg-[#D4AF37] text-black px-5 py-2 rounded-2xl font-black text-xs border-4 border-[#080707] shadow-2xl"
            >
              ACTIVE
            </motion.div>
          </motion.div>
          <div className="mt-10 space-y-3">
            <motion.h1 initial={{ scale: 0.5 }} whileInView={{ scale: 1 }} className="text-4xl font-black text-white tracking-tighter uppercase italic drop-shadow-2xl">Muhammadjon</motion.h1>
            <p className="text-[#D4AF37] font-bold text-[10px] tracking-[0.5em] uppercase opacity-80">Full-Stack Bot Developer</p>
          </div>
        </section>

        {/* CURRENCY SECTION */}
        <section id="ton/usdt" className="space-y-6">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center text-[10px] font-black text-white/30 tracking-widest uppercase italic">Live Crypto Rates</motion.h2>
          <div className="grid grid-cols-1 gap-5">
            <CurrencyBox label="1 TON COIN" price={`${prices.ton.toLocaleString()} UZS`} icon={<TonIcon />} glow="shadow-[0_0_20px_rgba(0,136,204,0.3)]" />
            <CurrencyBox label="1 USDT TOKEN" price={`${prices.usdt.toLocaleString()} UZS`} icon={<UsdtIcon />} glow="shadow-[0_0_20px_rgba(38,161,123,0.3)]" />
          </div>
        </section>

        {/* MUSIC PLAYER */}
        <motion.section 
          whileInView={{ x: [-20, 0], opacity: [0, 1] }}
          className="bg-gradient-to-br from-[#1c1917] to-[#080707] border border-[#D4AF37]/20 rounded-[3rem] p-7 shadow-2xl flex items-center gap-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10"><Zap size={40} className="text-[#D4AF37]" /></div>
          <motion.div animate={isPlaying ? { rotate: 360 } : {}} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="w-20 h-20 rounded-full border-4 border-[#D4AF37] p-1 shadow-[0_0_20px_#D4AF37]">
             <img src="/main-avatar.png" className="w-full h-full rounded-full object-cover" />
          </motion.div>
          <div className="flex-1 min-w-0">
             <h4 className="font-black text-white text-base uppercase truncate italic tracking-tight">{tracks[currentTrack].title}</h4>
             <p className="text-[9px] text-[#D4AF37] font-bold uppercase mt-1 opacity-60 italic">{tracks[currentTrack].artist}</p>
             <div className="flex gap-8 mt-5 text-[#D4AF37]">
                <SkipBack size={22} className="cursor-pointer hover:scale-125" onClick={() => setCurrentTrack(0)} />
                <button onClick={() => { isPlaying ? audioRef.current.pause() : audioRef.current.play(); setIsPlaying(!isPlaying); }}>
                   {isPlaying ? <Pause size={30} fill="currentColor"/> : <Play size={30} fill="currentColor"/>}
                </button>
                <SkipForward size={22} className="cursor-pointer hover:scale-125" onClick={() => setCurrentTrack(1)} />
             </div>
          </div>
          <audio ref={audioRef} src={tracks[currentTrack].src} onEnded={() => setCurrentTrack(c => (c+1)%tracks.length)} />
        </motion.section>

        {/* ABOUT ME - TO'LIQ MA'LUMOTLAR */}
        <section id="aboutme" className="space-y-8">
          <h2 className="text-[#D4AF37] font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2 italic"><User size={20}/> Professional Profile</h2>
          <div className="grid grid-cols-2 gap-4">
            <InfoItem icon={<User size={12}/>} label="Ism" value="Muhammadjon" />
            <InfoItem icon={<Star size={12}/>} label="Familiya" value="Nasriddinov" />
            <InfoItem icon={<Award size={12}/>} label="Yosh" value="15 yoshda" />
            <InfoItem icon={<Cpu size={12}/>} label="Kasbi" value="Dasturchi" />
            <InfoItem icon={<Code2 size={12}/>} label="Tajriba" value="2+ yillik" />
            <InfoItem icon={<TrendingUp size={12}/>} label="Hobby" value="GYM / Workout" />
            <InfoItem icon={<Star size={12}/>} label="Klub" value="Real Madrid" />
            <InfoItem icon={<Zap size={12}/>} label="Maqsad" value="IT SENIOR" />
            <InfoItem icon={<Shield size={12}/>} label="Manzil" value="TOSHKENT" />
            <InfoItem icon={<Film size={12}/>} label="Rang" value="Jigar rang" />
            <InfoItem icon={<Lock size={12}/>} label="Status" value="Developer" />
            <InfoItem icon={<Heart size={12}/>} label="Yo'nalish" value="Backend/Frontent" />
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="space-y-10">
          <h2 className="text-[#D4AF37] font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2 italic"><Code2 size={20}/> Mastery Levels</h2>
          <div className="bg-[#141211] p-9 rounded-[3rem] border border-white/5 space-y-8 shadow-2xl relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#D4AF37]/5 blur-3xl rounded-full" />
             <SkillProgress label="Python (Aiogram/Django)" p="98%" />
             <SkillProgress label="PHP (Laravel/Native)" p="88%" />
             <SkillProgress label="React / Tailwind CSS" p="82%" />
             <SkillProgress label="SQL Databases" p="90%" />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="space-y-10">
          <h2 className="text-[#D4AF37] font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2 italic"><Bot size={20}/> Innovation Hub</h2>
          <div className="grid gap-6">
            {projects.map((p, i) => (
              <motion.a 
                key={i} href={p.link} 
                initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(212,175,55,0.15)" }}
                className="bg-gradient-to-r from-[#1c1917] to-[#080707] p-7 rounded-[2.8rem] border border-white/5 block group relative"
              >
                <div className="flex justify-between items-start mb-4">
                   <h3 className="font-black text-white text-lg italic uppercase tracking-tighter">{p.title}</h3>
                   <div className="p-2 bg-[#D4AF37] text-black rounded-xl group-hover:rotate-45 transition-transform"><ExternalLink size={16} /></div>
                </div>
                <p className="text-xs text-white/50 leading-relaxed italic pr-4">{p.desc}</p>
                <div className="mt-6 text-[10px] font-black text-[#D4AF37] tracking-[0.2em] uppercase">{p.id}</div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* MY BLOG */}
        <section id="myblog" className="space-y-10">
          <h2 className="text-[#D4AF37] font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2 italic"><Film size={20}/> Lifestyle Feed</h2>
          <motion.div 
            whileInView={{ scale: [0.95, 1] }}
            className="bg-[#141211] rounded-[3rem] border border-[#D4AF37]/10 overflow-hidden shadow-2xl"
          >
            <div className="p-7 flex items-center gap-4 border-b border-white/5">
              <img src="/main-avatar.png" className="w-14 h-14 rounded-full border-2 border-[#D4AF37]" />
              <div>
                <div className="flex items-center">
                  <span className="font-black text-sm text-white uppercase italic tracking-tight">M.Nasriddinov</span>
                  <VerifiedBadge />
                </div>
                <p className="text-[9px] text-white/30 font-bold uppercase mt-1">Digital Nomad • Uzbekistan</p>
              </div>
            </div>
            <div className="relative group">
               <video src="/gym-blog.mp4" controls className="w-full aspect-square object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="p-9 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex gap-10">
                  <motion.button whileTap={{ scale: 1.5 }} onClick={() => setIsLiked(!isLiked)} className={`flex items-center gap-3 ${isLiked ? 'text-red-500' : 'text-white/60'}`}>
                    <Heart size={15} fill={isLiked ? "currentColor" : "none"} />
                    <span className="text-sm font-black text-white">997K</span>
                  </motion.button>
                  <div className="flex items-center gap-3 text-white/60">
                    <MessageCircle size={15} />
                    <span className="text-sm font-black text-white">456K</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white/40">
                  <Eye size={15} />
                  <span className="text-xs font-black uppercase italic tracking-tighter">1.7M </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/70 italic font-medium bg-white/5 p-4 rounded-2xl border-l-4 border-[#D4AF37]">
                Gym — bu shunchaki mashq zali emas, balki kuch, intizom va xarakter shakllanadigan makon. Bu yerda har bir tomchi ter natijaga, har bir harakat esa yanada savlatli qiyofaga aylanish yo‘lini ochadi. Xo‘sh, sen qachon gymga jiddiy kirishasan? 🚀🔥
              </p>
            </div>
          </motion.div>
        </section>

        {/* FOOTER */}
        <section id="contact" className="text-center py-24 space-y-12 border-t border-white/5 relative">
           <motion.div 
             animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4, repeat: Infinity }}
             className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#D4AF37]/5 blur-[100px]"
           />
           <h2 className="text-4xl font-black italic uppercase leading-none tracking-tighter text-white">
             ORZUYINGIZDAGI <br/> <span className="text-[#D4AF37] text-6xl drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">PROYEKTNI</span> <br/> YARATING!
           </h2>
           <motion.a 
             whileHover={{ scale: 1.05, boxShadow: "0 0 30px #D4AF37" }} 
             whileTap={{ scale: 0.95 }}
             href="https://t.me/crypto_operator" 
             className="bg-[#D4AF37] text-black px-16 py-6 rounded-[2.5rem] font-black text-base uppercase tracking-[0.2em] inline-block shadow-[0_20px_50px_rgba(212,175,55,0.3)] transition-all"
           >
             Murojaat qilish
           </motion.a>
           <div className="flex justify-center gap-10 pt-10 text-white/20">
              <motion.div whileHover={{ scale: 1.5, color: '#D4AF37' }}><Instagram size={28} /></motion.div>
              <motion.div whileHover={{ scale: 1.5, color: '#D4AF37' }}><Send size={28} /></motion.div>
           </div>
           <p className="text-[10px] text-white/10 uppercase tracking-[1em] font-bold mt-16 italic">N.MUHAMMADJON © 2025 PROTOCOL</p>
        </section>

      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---
function CurrencyBox({ label, price, icon, glow }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03, rotate: 1 }}
      className={`bg-[#141211] p-7 rounded-[3rem] border border-white/5 flex items-center justify-between shadow-2xl ${glow}`}
    >
      <div className="flex items-center gap-5">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center shadow-inner"
        >
          {icon}
        </motion.div>
        <div>
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">{label}</p>
          <p className="text-[9px] text-[#D4AF37] font-black uppercase mt-1 italic tracking-widest">Global Market</p>
        </div>
      </div>
      <p className="text-2xl font-black text-white italic tracking-tighter drop-shadow-md">{price}</p>
    </motion.div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: '#D4AF37' }}
      className="bg-white/5 p-5 rounded-[2rem] border border-white/5 transition-all group shadow-lg"
    >
      <div className="flex items-center gap-2 mb-2 opacity-40 group-hover:opacity-100 transition-all">
        <span className="text-[#D4AF37]">{icon}</span>
        <p className="text-[9px] text-[#D4AF37] uppercase font-black italic tracking-widest">{label}</p>
      </div>
      <p className="text-white font-black text-[13px] tracking-tight truncate">{value}</p>
    </motion.div>
  );
}

function SkillProgress({ label, p }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between text-[11px] text-white font-black uppercase tracking-widest italic">
        <span>{label}</span><span className="text-[#D4AF37] drop-shadow-[0_0_10px_#D4AF37]">{p}</span>
      </div>
      <div className="h-[5px] bg-white/5 rounded-full overflow-hidden border border-white/5">
        <motion.div 
          initial={{ width: 0 }} whileInView={{ width: p }} transition={{ duration: 2, ease: "easeOut" }} 
          className="h-full bg-gradient-to-r from-brown-900 via-[#D4AF37] to-white shadow-[0_0_15px_#D4AF37]" 
        />
      </div>
    </div>
  );
}
