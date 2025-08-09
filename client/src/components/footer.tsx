import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="text-pet-amber text-2xl mr-3">🐾</div>
              <h3 className="text-2xl font-bold">Balıkesir Pet Oteli</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Sevgili dostlarınızın güvenliği ve mutluluğu için 2011 yılından beri hizmet veriyoruz. 
              Modern tesislerimiz ve deneyimli ekibimizle evcil dostlarınıza en iyi bakımı sunuyoruz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-pet-amber transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pet-amber transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pet-amber transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('anasayfa')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Anasayfa
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('hakkimizda')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hakkımızda
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('hizmetler')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hizmetlerimiz
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('galeri')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Galeri
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('iletisim')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  İletişim
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">İletişim</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <MapPin className="w-4 h-4 text-pet-amber mr-2 flex-shrink-0" />
                Altıeylül, Balıkesir
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-pet-amber mr-2 flex-shrink-0" />
                <a href="tel:+905321234567" className="hover:text-white transition-colors">
                  +90 532 123 45 67
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-pet-amber mr-2 flex-shrink-0" />
                <a href="mailto:info@balikesirpetotel.com" className="hover:text-white transition-colors">
                  info@balikesirpetotel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Balıkesir Pet Oteli. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
