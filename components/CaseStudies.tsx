import React, { useState } from 'react';
import { ArrowUpRight, Lock, Unlock, TrendingUp, MousePointer, DollarSign, BarChart2 } from 'lucide-react';
import { CaseStudy } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Brand Fashion Lokal (Scale-Up)",
    category: "Meta Ads • Sales Objective",
    objective: "Meningkatkan penjualan produk fashion wanita di Q4 dengan budget efisien.",
    strategy: "Implementasi Full-funnel Strategy (Cold, Warm, Hot). Testing 10+ variasi konten video/minggu dan penggunaan fitur 'Collection Ads' untuk pengalaman mobile yang seamless.",
    tools: ["Ads Manager", "Canva", "Google Analytics"],
    results: {
      roas: "8.5x",
      ctr: "2.4%",
      conversionRate: "4.8%",
      engagement: "15k+"
    }
  },
  {
    id: 2,
    title: "Lead Generation Webinar EdTech",
    category: "Lead Generation • Email Marketing",
    objective: "Mendapatkan 1000+ pendaftar webinar berkualitas dengan CPA (Cost Per Acquisition) rendah.",
    strategy: "Split test antara Lead Form Ads vs Landing Page. Menggunakan offer magnet berupa E-book gratis & Sertifikat untuk menarik audiens edukatif.",
    tools: ["Meta Lead Forms", "Mailchimp", "Zoom"],
    results: {
      roas: "CPA <15k",
      ctr: "1.8%",
      conversionRate: "22%",
      engagement: "3.2k leads"
    }
  },
  {
    id: 3,
    title: "Launching Brand Skincare",
    category: "Awareness & Conversion",
    objective: "Membangun Brand Awareness massif di bulan pertama dan konversi penjualan di bulan kedua.",
    strategy: "Kolaborasi dengan Influencer (Whitelisting Ads). Menggunakan konten testimoni autentik dan edukasi produk untuk membangun social proof.",
    tools: ["TikTok Ads", "Meta Ads", "Shopify"],
    results: {
      roas: "5.2x",
      ctr: "3.1%",
      conversionRate: "3.5%",
      engagement: "45k Reach"
    }
  }
];

const CaseStudies: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(null);
  const MotionDiv = motion.div as any;

  const toggleDetails = (id: number) => {
    if (activeId === id) {
      setActiveId(null);
    } else {
      setActiveId(id);
    }
  };

  return (
    <section id="case-studies" className="py-20 bg-navy-800 relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(10,26,47,0.9),rgba(10,26,47,0.9)),url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-light-100 mb-4">Studi Kasus & Hasil</h2>
          <p className="text-light-300 max-w-2xl text-lg">
            Masalah nyata, strategi berbasis data, dan hasil yang terukur.
            <br/><span className="text-cyan-400 text-sm font-semibold">*Klik project di bawah untuk melihat detail performa.</span>
          </p>
        </div>

        <div className="space-y-8">
          {caseStudies.map((study) => {
            const isActive = activeId === study.id;
            
            return (
              <div 
                key={study.id} 
                className={`bg-navy-900 border rounded-2xl overflow-hidden transition-all duration-500 ${isActive ? 'border-cyan-500 shadow-[0_0_30px_rgba(0,229,255,0.15)]' : 'border-navy-700 hover:border-navy-500'}`}
              >
                <div className="p-6 md:p-8 grid md:grid-cols-12 gap-6 items-center cursor-pointer" onClick={() => toggleDetails(study.id)}>
                  {/* Summary Side */}
                  <div className="md:col-span-8">
                    <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2 block">{study.category}</span>
                    <h3 className="text-2xl font-bold text-light-100 mb-3">{study.title}</h3>
                    <p className="text-light-300 mb-4 line-clamp-2 md:line-clamp-none">{study.objective}</p>
                    <div className="flex flex-wrap gap-2">
                      {study.tools.map((tool, idx) => (
                        <span key={idx} className="px-3 py-1 bg-navy-800 text-light-300 text-xs rounded-full border border-navy-700">{tool}</span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Side */}
                  <div className="md:col-span-4 flex justify-end">
                    <button 
                      className={`w-full md:w-auto px-6 py-4 rounded-xl flex items-center justify-center gap-3 transition-all font-bold ${isActive ? 'bg-cyan-500 text-navy-900 shadow-lg' : 'bg-navy-800 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10'}`}
                    >
                      {isActive ? <Unlock size={20} /> : <Lock size={20} />}
                      {isActive ? 'Tutup Detail' : 'Buka Data ROAS'}
                    </button>
                  </div>
                </div>

                {/* Hidden/Expanded Analytics Section */}
                <AnimatePresence>
                  {isActive && (
                    <MotionDiv 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-t border-navy-700 bg-navy-900/50"
                    >
                      <div className="p-6 md:p-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                          <div className="p-4 bg-navy-800 rounded-lg border border-cyan-500/20 text-center">
                            <DollarSign className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                            <p className="text-sm text-light-300">Result / ROAS</p>
                            <p className="text-2xl font-bold text-light-100">{study.results.roas}</p>
                          </div>
                          <div className="p-4 bg-navy-800 rounded-lg border border-navy-700 text-center">
                            <MousePointer className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                            <p className="text-sm text-light-300">CTR (Link)</p>
                            <p className="text-xl font-bold text-light-100">{study.results.ctr}</p>
                          </div>
                          <div className="p-4 bg-navy-800 rounded-lg border border-navy-700 text-center">
                            <TrendingUp className="w-6 h-6 text-green-400 mx-auto mb-2" />
                            <p className="text-sm text-light-300">Conv. Rate</p>
                            <p className="text-xl font-bold text-light-100">{study.results.conversionRate}</p>
                          </div>
                          <div className="p-4 bg-navy-800 rounded-lg border border-navy-700 text-center">
                            <ArrowUpRight className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                            <p className="text-sm text-light-300">Total Engagement</p>
                            <p className="text-xl font-bold text-light-100">{study.results.engagement}</p>
                          </div>
                        </div>
                        
                        <div className="bg-navy-800 p-6 rounded-lg border-l-4 border-cyan-500 mb-8">
                          <h4 className="text-lg font-bold text-light-100 mb-2">Winning Strategy</h4>
                          <p className="text-light-300 leading-relaxed">{study.strategy}</p>
                        </div>

                        {/* Link to Portfolio */}
                        <div className="flex flex-col items-center sm:items-start border-t border-navy-700 pt-6">
                           <p className="text-cyan-400 text-sm mb-3 font-bold flex items-center gap-2 animate-pulse">
                            <ArrowUpRight size={16} />
                            Ingin bukti nyata? Cek laporan lengkapnya di bawah ini:
                          </p>
                          <a 
                            href="https://s.id/Portofolio-Digitalmarketing" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-cyan-500 text-navy-900 hover:bg-cyan-400 rounded-lg transition-all flex items-center gap-3 font-bold shadow-lg hover:shadow-cyan-500/30 w-full sm:w-auto justify-center group"
                          >
                            <BarChart2 size={20} className="group-hover:scale-110 transition-transform" />
                            Lihat Analytics & ROAS (Klik di sini)
                          </a>
                        </div>
                      </div>
                    </MotionDiv>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;