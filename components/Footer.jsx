import React from 'react';
import Link from 'next/link';
import { 
  FaTelegramPlane, 
  FaInstagram, 
  FaFacebookF, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Logotip va Ma'lumot */}
          <div className="space-y-6">
            <Link href="/" className="text-3xl font-black text-white tracking-tighter italic">
              Tour<span className="text-emerald-500">Go</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed">
              Biz bilan dunyoning eng go'zal go'shalariga unutilmas sayohatlarni amalga oshiring. Sifat va xavfsizlik bizning ustuvor vazifamizdir.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaTelegramPlane />, link: "https://t.me/yourchannel" },
                { icon: <FaInstagram />, link: "https://instagram.com" },
                { icon: <FaFacebookF />, link: "https://facebook.com" },
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.link} 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-emerald-600 hover:text-white transition-all border border-white/10"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. Tezkor havolalar */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Menyular</h4>
            <ul className="space-y-4">
              {['Bosh sahifa', 'Turlar', 'Hot Spots', 'Chegirmalar', 'Biz haqimizda'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-zinc-500 hover:text-emerald-500 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Foydali ma'lumotlar */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Yordam</h4>
            <ul className="space-y-4 text-zinc-500">
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">Tez-tez beriladigan savollar</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">Xizmat ko'rsatish shartlari</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">Maxfiylik siyosati</Link></li>
              <li><Link href="#" className="hover:text-emerald-500 transition-colors">Sayohat sug'urtasi</Link></li>
            </ul>
          </div>

          {/* 4. Kontaktlar */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Bog'lanish</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-zinc-500">
                <FaMapMarkerAlt className="text-emerald-500 mt-1 flex-shrink-0" />
                <span>Toshkent shahri, Chilonzor tumani, 12-kvartal</span>
              </li>
              <li className="flex items-center gap-4 text-zinc-500">
                <FaPhoneAlt className="text-emerald-500 flex-shrink-0" />
                <a href="tel:+998901234567" className="hover:text-emerald-500">+998 90 123 45 67</a>
              </li>
              <li className="flex items-center gap-4 text-zinc-500">
                <FaEnvelope className="text-emerald-500 flex-shrink-0" />
                <a href="mailto:info@tourgo.uz" className="hover:text-emerald-500">info@tourgo.uz</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Pastki qism */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm">
            © {currentYear} <span className="text-zinc-400 font-bold">TourGo</span>. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-6 text-xs text-zinc-600 uppercase font-bold tracking-widest">
            <span>Dizayn: AI Collaborator</span>
          </div>
        </div>
      </div>
    </footer>
  );
}