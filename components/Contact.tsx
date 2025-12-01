import React from 'react';
import { Mail, MapPin, Phone, Linkedin, Instagram, ExternalLink, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-navy-900 border-t border-navy-700 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-light-100 mb-6">Siap Meningkatkan Bisnis Anda?</h2>
            <p className="text-light-300 text-lg mb-8 max-w-md leading-relaxed">
              Diskusikan strategi marketing yang profitable, data-driven, dan edukatif sekarang juga. Jangan biarkan budget iklan Anda terbuang percuma.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <a 
                href="https://wa.me/6289773179222" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] text-lg w-full md:w-auto transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" />
                Chat via WhatsApp
              </a>

              <a 
                href="https://s.id/Portofolio-Digitalmarketing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-navy-800 hover:bg-navy-700 text-cyan-400 border border-cyan-500/50 hover:border-cyan-400 font-bold rounded-lg transition-all hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] text-lg w-full md:w-auto group"
              >
                <ExternalLink className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                Lihat Portfolio
              </a>
            </div>
            <p className="text-xs text-light-300 mt-4 opacity-70 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Fast Response: Senin - Sabtu (09.00 - 17.00)
            </p>
          </div>

          <div className="bg-navy-800 p-8 rounded-2xl border border-navy-700 shadow-2xl">
            <h3 className="text-2xl font-bold text-light-100 mb-6 border-b border-navy-700 pb-4">Informasi Kontak</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-navy-900 rounded-lg text-cyan-400 group-hover:text-light-100 group-hover:bg-cyan-500 transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-light-300 mb-1">Email</p>
                  <a href="mailto:Basithidayatmuhammad@gmail.com" className="text-light-100 font-medium hover:text-cyan-400 transition-colors">
                    Basithidayatmuhammad@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-navy-900 rounded-lg text-cyan-400 group-hover:text-light-100 group-hover:bg-cyan-500 transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-light-300 mb-1">WhatsApp / Telepon</p>
                  <a href="https://wa.me/6289773179222" target="_blank" className="text-light-100 font-medium hover:text-cyan-400 transition-colors">
                    0897-7317-9222
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-navy-900 rounded-lg text-cyan-400 group-hover:text-light-100 group-hover:bg-cyan-500 transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-light-300 mb-1">Lokasi</p>
                  <p className="text-light-100 font-medium">Jakarta Selatan, Indonesia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div>
            <p className="text-light-300 text-sm">
              © {new Date().getFullYear()} Muhammad Basit Hidayat, S.Pd. All rights reserved.
            </p>
            <a href="https://s.id/Portofolio-Digitalmarketing" target="_blank" rel="noopener noreferrer" className="inline-block mt-2 group">
              <p className="text-cyan-500/80 text-xs hover:text-cyan-400 transition-colors cursor-pointer flex items-center gap-1 justify-center md:justify-start">
                <ExternalLink size={10} />
                Portofolio resmi saya untuk Digital Marketing & Advertising Analytics
              </p>
            </a>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-light-300 hover:text-cyan-400 transition-colors p-2 bg-navy-800 rounded-full hover:bg-navy-700"><Linkedin size={20} /></a>
            <a href="#" className="text-light-300 hover:text-cyan-400 transition-colors p-2 bg-navy-800 rounded-full hover:bg-navy-700"><Instagram size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;