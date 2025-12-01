import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PortfolioItem } from '../types';

const portfolioItems: PortfolioItem[] = [
  { id: 1, title: "Fashion Collection Carousel", imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop", metric: "ROAS 8.5x" },
  { id: 2, title: "Tech Webinar Landing Page", imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop", metric: "CR 22%" },
  { id: 3, title: "Food & Beverage Video Ad", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop", metric: "CPV Rp 15" },
  { id: 4, title: "Skincare Story Motion", imageUrl: "https://images.unsplash.com/photo-1571781926291-28b46c5a1be1?q=80&w=2068&auto=format&fit=crop", metric: "CTR 3.1%" },
  { id: 5, title: "Gadget Launch Campaign", imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop", metric: "Sold Out" },
  { id: 6, title: "Education Course Funnel", imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop", metric: "ROI 400%" },
];

const Gallery: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-navy-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-light-100">Galeri Portfolio</h2>
            <p className="text-light-300 mt-2 text-lg">Visual yang menghentikan scroll & Landing Page yang mengonversi.</p>
            <div className="mt-4 p-4 bg-navy-800 border-l-4 border-cyan-500 rounded-r-lg">
              <p className="text-cyan-400 text-sm italic font-medium">
                "Semua campaign, creative flow, dan angka di bawah ini dapat diverifikasi validitasnya melalui tombol Analytics & ROAS pada link portfolio resmi saya."
              </p>
            </div>
          </div>
          
          <a 
            href="https://s.id/Portofolio-Digitalmarketing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-shrink-0 px-6 py-3 bg-navy-800 border border-cyan-500/50 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500 hover:text-navy-900 transition-all flex items-center gap-2 group shadow-lg"
          >
            Lihat Portfolio Lengkap
            <ExternalLink size={18} className="group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer shadow-xl border border-navy-800 hover:border-cyan-500/50 transition-all">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 filter brightness-75 group-hover:brightness-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <span className="inline-block px-3 py-1 bg-cyan-500 text-navy-900 text-xs font-extrabold rounded mb-2 shadow-lg">
                  {item.metric}
                </span>
                <h3 className="text-xl font-bold text-light-100 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;