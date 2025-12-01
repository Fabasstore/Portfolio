import React from 'react';
import { MousePointerClick, TrendingUp, Filter, Video, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const servicesData: Service[] = [
  {
    id: 1,
    title: "Ads Specialist (FB & IG)",
    description: "Merancang struktur campaign Meta Ads yang presisi berbasis data. Fokus pada split testing, audience targeting yang tajam, dan optimasi budget untuk mencapai ROAS maksimal.",
    icon: "ads"
  },
  {
    id: 2,
    title: "Funnel & Landing Page",
    description: "Membangun journey audiens dari 'Cold' ke 'Hot' menggunakan Landing Page yang persuasif. Copywriting yang menghipnotis dan flow minim friksi untuk konversi tinggi.",
    icon: "funnel"
  },
  {
    id: 3,
    title: "Social Media Strategy",
    description: "Strategi konten organik untuk community growth. Mengubah followers menjadi loyalist brand dengan pilar konten yang relevan, edukatif, dan engaging.",
    icon: "growth"
  },
  {
    id: 4,
    title: "Creative Director (Edu-Branding)",
    description: "Mengarahkan visual dan narasi konten iklan agar memiliki 'Soul'. Spesialisasi dalam branding edukasi yang membangun karakter dan kepercayaan market.",
    icon: "video"
  }
];

const Services: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'ads': return <MousePointerClick size={32} />;
      case 'funnel': return <Filter size={32} />;
      case 'growth': return <TrendingUp size={32} />;
      case 'video': return <Video size={32} />;
      default: return <MousePointerClick size={32} />;
    }
  };

  return (
    <section id="services" className="py-20 bg-navy-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-bold uppercase tracking-widest text-sm">Keahlian & Layanan</span>
          <h2 className="text-3xl md:text-4xl font-bold text-light-100 mt-2">Solusi Digital Marketing Terpadu</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div 
              key={service.id}
              className="group p-8 bg-navy-800 rounded-2xl border border-navy-700 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-2 flex flex-col"
            >
              <div className="w-14 h-14 bg-navy-700 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500 group-hover:text-navy-900 transition-colors">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-bold text-light-100 mb-3">{service.title}</h3>
              <p className="text-light-300 text-sm leading-relaxed border-l-2 border-navy-600 pl-3 group-hover:border-cyan-500 transition-colors flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;