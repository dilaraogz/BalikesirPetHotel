import { CalendarCheck, Phone } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('iletisim');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="anasayfa" className="relative bg-gradient-to-r from-pet-blue to-blue-700 text-white">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Sevimli Dostlarınız İçin 
              <span className="text-pet-amber"> Güvenli Bir Yuva</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-blue-100 leading-relaxed">
              Kedi ve köpekleriniz için profesyonel bakım, güvenli konaklama ve sevgi dolu hizmet. 
              Balıkesir'in en güvenilir pet oteli.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={scrollToContact}
                className="bg-pet-amber text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-yellow-500 transition-colors flex items-center justify-center"
              >
                <CalendarCheck className="w-5 h-5 mr-2" />
                Rezervasyon Yap
              </button>
              <a 
                href="tel:+905321234567" 
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-pet-blue transition-colors flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Hemen Ara
              </a>
            </div>
          </div>
          <div className="lg:flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Mutlu köpekler ve kediler pet oteli tesisinde" 
              className="rounded-2xl shadow-2xl w-full max-w-lg" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
