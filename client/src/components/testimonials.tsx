import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ayşe K.",
      review: "Ailecek seyahat ettiğimiz zamanlarda kedimizi gönül rahatlığıyla bırakabildiğim güzel bir yuva. Yıllardır aynı kalitede hizmet verebilmek, bu istikrar takdir edilesi.",
      role: "Müşteri"
    },
    {
      name: "Mehmet S.",
      review: "Gerçekten memnun kaldığımız Balıkesir Pet Oteli'ne Golden Retriever'ımızı her zaman emanet ediyoruz. Mükemmel davranışa sahip, eksiksiz tesislere sahip profesyonel bir ekip.",
      role: "Müşteri"
    },
    {
      name: "Fatma A.",
      review: "Border Collie oğlum burada 8 gün kaldı. İlk kez bir otelden çıkmak istemedi, hatta beni de çağırdı içeri oynayalım diye! Tüm ekibe sonsuz teşekkürler.",
      role: "Müşteri"
    }
  ];

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star key={index} className="w-5 h-5 fill-current text-pet-amber" />
    ));
  };

  return (
    <section id="yorumlar" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Müşteri Yorumları</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Müşterilerimizin deneyimleri bizim en büyük motivasyonumuz. İşte onların yorumları.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="flex">
                  {renderStars()}
                </div>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.review}"
              </p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
