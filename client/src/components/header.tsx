import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="text-pet-blue text-2xl mr-2">🐾</div>
              <h1 className="text-xl font-bold text-gray-900">Balıkesir Pet Oteli</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('anasayfa')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              Anasayfa
            </button>
            <button 
              onClick={() => scrollToSection('hakkimizda')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              Hakkımızda
            </button>
            <button 
              onClick={() => scrollToSection('hizmetler')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              Hizmetlerimiz
            </button>
            <button 
              onClick={() => scrollToSection('galeri')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              Galeri
            </button>
            <button 
              onClick={() => scrollToSection('yorumlar')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              Yorumlar
            </button>
            <button 
              onClick={() => scrollToSection('iletisim')} 
              className="text-gray-700 hover:text-pet-blue transition-colors font-medium"
            >
              İletişim
            </button>
          </nav>

          {/* Contact Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+905321234567" 
              className="bg-pet-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              Hemen Ara
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              type="button" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-pet-blue"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <button 
              onClick={() => scrollToSection('anasayfa')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              Anasayfa
            </button>
            <button 
              onClick={() => scrollToSection('hakkimizda')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              Hakkımızda
            </button>
            <button 
              onClick={() => scrollToSection('hizmetler')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              Hizmetlerimiz
            </button>
            <button 
              onClick={() => scrollToSection('galeri')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              Galeri
            </button>
            <button 
              onClick={() => scrollToSection('yorumlar')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              Yorumlar
            </button>
            <button 
              onClick={() => scrollToSection('iletisim')} 
              className="block px-3 py-2 text-gray-700 hover:text-pet-blue w-full text-left"
            >
              İletişim
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
