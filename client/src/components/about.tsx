import { Shield, UserCheck, Camera } from "lucide-react";

export default function About() {
  return (
    <section id="hakkimizda" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Hakkımızda</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Balıkesir Pet Oteli olarak, evcil dostlarınızın güvenliği ve mutluluğu için 2011 yılından beri hizmet veriyoruz. 
              Modern tesislerimiz ve deneyimli ekibimizle, sevgili dostlarınıza evlerindeymiş gibi hissettirecek bir ortam sunuyoruz.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Geniş oyun alanları, temiz ve konforlu konaklama odaları, 24/7 profesyonel bakım hizmeti ve veteriner desteğiyle 
              evcil dostlarınızın her türlü ihtiyacını karşılıyoruz.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-pet-blue mb-2">13+</div>
                <div className="text-gray-600">Yıllık Deneyim</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-pet-green mb-2">1000+</div>
                <div className="text-gray-600">Mutlu Müşteri</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center text-gray-700">
                <Shield className="w-5 h-5 text-pet-blue mr-2" />
                <span>Güvenli Ortam</span>
              </div>
              <div className="flex items-center text-gray-700">
                <UserCheck className="w-5 h-5 text-pet-green mr-2" />
                <span>Veteriner Desteği</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Camera className="w-5 h-5 text-pet-amber mr-2" />
                <span>Günlük Fotoğraflar</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <img 
              src="https://images.unsplash.com/photo-1582456891925-a53965520520?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080" 
              alt="Modern pet otel tesisi dış görünümü bahçeyle" 
              className="rounded-2xl shadow-lg w-full" 
            />
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1582456891925-a53965520520?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Temiz ve konforlu pet otel odası iç görünümü" 
                className="rounded-xl shadow-md" 
              />
              <img 
                src="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Geniş açık alanda oynayan köpekler" 
                className="rounded-xl shadow-md" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
