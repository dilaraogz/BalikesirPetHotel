import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertContactRequest } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    petType: "",
    serviceType: "",
    checkInDate: "",
    checkOutDate: "",
    message: ""
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactRequest) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Başarılı!",
        description: "Rezervasyon talebiniz alındı. En kısa sürede size dönüş yapacağız.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        petType: "",
        serviceType: "",
        checkInDate: "",
        checkOutDate: "",
        message: ""
      });
    },
    onError: (error: any) => {
      toast({
        title: "Hata!",
        description: error.message || "Bir hata oluştu. Lütfen tekrar deneyin.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.petType || !formData.serviceType || 
        !formData.checkInDate || !formData.checkOutDate) {
      toast({
        title: "Eksik Bilgi",
        description: "Lütfen zorunlu alanları doldurun.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate({
      name: formData.name,
      phone: formData.phone,
      email: formData.email || undefined,
      petType: formData.petType,
      serviceType: formData.serviceType,
      checkInDate: formData.checkInDate,
      checkOutDate: formData.checkOutDate,
      message: formData.message || undefined,
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="iletisim" className="py-20 bg-pet-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">İletişim</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Sevgili dostlarınız için rezervasyon yapmak veya bilgi almak için bizimle iletişime geçin.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold mb-8">İletişim Bilgileri</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-pet-amber text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Adresimiz</h4>
                  <p className="text-blue-100">
                    Altıeylül Mahallesi<br />
                    Pet Sokak No: 123<br />
                    10100 Altıeylül/Balıkesir
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-pet-amber text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Telefon</h4>
                  <p className="text-blue-100">
                    <a href="tel:+905321234567" className="hover:text-white transition-colors">
                      +90 532 123 45 67
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="text-pet-amber text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">E-posta</h4>
                  <p className="text-blue-100">
                    <a href="mailto:info@balikesirpetotel.com" className="hover:text-white transition-colors">
                      info@balikesirpetotel.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-pet-amber text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Çalışma Saatleri</h4>
                  <div className="text-blue-100 space-y-1">
                    <p>Pazartesi - Cumartesi: 08:00 - 20:00</p>
                    <p>Pazar: 09:00 - 18:00</p>
                    <p className="text-pet-amber font-medium">7/24 Acil Durum Desteği</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold mb-4">Sosyal Medya</h4>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Rezervasyon Formu</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Adınız Soyadınız *</label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Adınız Soyadınız"
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white placeholder-blue-200 focus:ring-pet-amber focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Telefon *</label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="0532 123 45 67"
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white placeholder-blue-200 focus:ring-pet-amber focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">E-posta</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="ornek@email.com"
                  className="bg-white bg-opacity-10 border-white border-opacity-20 text-white placeholder-blue-200 focus:ring-pet-amber focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Evcil Hayvan Türü *</label>
                  <Select value={formData.petType} onValueChange={(value) => handleInputChange('petType', value)}>
                    <SelectTrigger className="bg-white bg-opacity-10 border-white border-opacity-20 text-white focus:ring-pet-amber focus:border-transparent">
                      <SelectValue placeholder="Seçiniz" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Köpek</SelectItem>
                      <SelectItem value="cat">Kedi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Hizmet Türü *</label>
                  <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                    <SelectTrigger className="bg-white bg-opacity-10 border-white border-opacity-20 text-white focus:ring-pet-amber focus:border-transparent">
                      <SelectValue placeholder="Seçiniz" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hotel">Otel Konaklama</SelectItem>
                      <SelectItem value="daycare">Günlük Bakım</SelectItem>
                      <SelectItem value="special">Özel Bakım</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Giriş Tarihi *</label>
                  <Input
                    type="date"
                    value={formData.checkInDate}
                    onChange={(e) => handleInputChange('checkInDate', e.target.value)}
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white focus:ring-pet-amber focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Çıkış Tarihi *</label>
                  <Input
                    type="date"
                    value={formData.checkOutDate}
                    onChange={(e) => handleInputChange('checkOutDate', e.target.value)}
                    className="bg-white bg-opacity-10 border-white border-opacity-20 text-white focus:ring-pet-amber focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Özel İstekler ve Notlar</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  placeholder="Evcil dostunuzla ilgili özel bilgiler, ilaç kullanımı, alerjiler vb."
                  className="bg-white bg-opacity-10 border-white border-opacity-20 text-white placeholder-blue-200 focus:ring-pet-amber focus:border-transparent resize-none"
                />
              </div>

              <Button 
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-pet-amber text-gray-900 py-4 px-6 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-colors"
              >
                {contactMutation.isPending ? (
                  "Gönderiliyor..."
                ) : (
                  <>
                    <Mail className="w-5 h-5 mr-2" />
                    Rezervasyon Talebi Gönder
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
