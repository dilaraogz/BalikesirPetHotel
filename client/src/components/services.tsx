import { Heart, Clock, Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Köpek Oteli",
      icon: "🐕",
      description: "Köpekleriniz için güvenli, temiz ve rahat konaklama. Büyüklüklerine göre özel odalar ve geniş oyun alanları.",
      features: ["24/7 Profesyonel Bakım", "Geniş Oyun Alanları", "Özel Beslenme Programı", "Veteriner Desteği"],
      gradient: "from-pet-blue to-blue-700"
    },
    {
      title: "Kedi Oteli",
      icon: "🐱",
      description: "Kedileriniz için huzurlu, sessiz ve konforlu ortam. Özel kedi odaları ve tırmalama alanları.",
      features: ["Sessiz ve Huzurlu Ortam", "Özel Kedi Odaları", "Tırmalama Alanları", "İklim Kontrolü"],
      gradient: "from-pet-green to-green-700"
    },
    {
      title: "Günlük Bakım",
      icon: "⏰",
      description: "Gün içinde evcil dostlarınız için özel bakım hizmeti. Çalışma saatlerinizde güvende kalmaları için.",
      features: ["Esnek Saatler", "Günlük Aktiviteler", "Sosyalleşme İmkanı", "Öğle Yemeği Dahil"],
      gradient: "from-pet-amber to-orange-600"
    },
    {
      title: "Özel Bakım",
      icon: "💜",
      description: "Yaşlı veya özel ihtiyacı olan evcil dostlarınız için bireysel bakım hizmeti.",
      features: ["İlaç Takibi", "Özel Diyet", "Bireysel İlgi", "Sağlık Raporları"],
      gradient: "from-purple-600 to-purple-800"
    }
  ];

  return (
    <section id="hizmetler" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sevgili dostlarınız için sunduğumuz profesyonel hizmetler ile onların mutluluğu ve güvenliği bizim önceliğimiz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${service.gradient} text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4 text-pet-amber">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="opacity-90 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="text-sm space-y-2 text-left">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-4 h-4 mr-2 text-pet-amber flex-shrink-0" />
                      <span className="opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
