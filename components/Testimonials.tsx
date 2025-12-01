import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Andi Wijaya",
    role: "Marketing Manager",
    company: "FashionBrand.id",
    content: "Mas Basit bukan cuma jago setting ads, tapi ngerti banget flow funneling. ROAS kami stabil di angka 7-8x selama 3 bulan handle campaign Q4 kemarin."
  },
  {
    id: 2,
    name: "Siska Putri",
    role: "Owner",
    company: "SkinGlow Official",
    content: "Pendekatannya sebagai educator kerasa banget. Kita dijelasin logic dibalik strategi, jadi owner juga paham. Hasilnya sales naik 200% dalam sebulan."
  },
  {
    id: 3,
    name: "Budi Santoso",
    role: "CEO",
    company: "EduTech Future",
    content: "Biaya per leads turun drastis, tapi kualitas leads justru membaik. Creative brief yang dikasih Mas Basit bener-bener impactful buat tim desain kami."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-navy-800">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-light-100 mb-16">Trusted by Brands</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-navy-900 p-8 rounded-2xl relative border border-navy-700 hover:border-cyan-500/50 transition-colors">
              <Quote className="absolute top-6 right-6 text-navy-700 w-10 h-10 fill-current" />
              <p className="text-light-300 mb-6 italic leading-relaxed relative z-10">"{t.content}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-navy-900 font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-light-100 font-bold">{t.name}</h4>
                  <p className="text-xs text-cyan-400">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;