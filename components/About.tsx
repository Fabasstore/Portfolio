import React from 'react';
import { User, BookOpen, Target, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-navy-800 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            {/* Abstract Image Placeholder */}
            <div className="w-full h-[400px] bg-gradient-to-br from-navy-700 to-navy-900 rounded-2xl border border-navy-600 flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
               <div className="text-center p-8 z-10">
                 <h3 className="text-6xl font-bold text-cyan-500/20 mb-2">EDUCATOR</h3>
                 <h3 className="text-6xl font-bold text-light-100 mb-2">&</h3>
                 <h3 className="text-6xl font-bold text-cyan-500/20">MARKETER</h3>
               </div>
               
               {/* Floating Badge */}
               <div className="absolute -bottom-6 -right-6 bg-cyan-500 text-navy-900 p-6 rounded-lg shadow-xl hidden md:block border border-light-100/20">
                 <p className="font-bold text-lg flex items-center gap-2"><Award size={20}/> 7+ Tahun</p>
                 <p className="text-sm font-medium">Di Ekosistem Edukasi</p>
               </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-12 h-1 bg-cyan-500"></span>
              <span className="text-cyan-400 font-bold uppercase tracking-widest">Tentang Saya</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-light-100 mb-6">
              Digital Marketer dengan <span className="text-cyan-400">Jiwa Pendidik.</span>
            </h2>

            <p className="text-light-300 text-lg leading-relaxed mb-6">
              Memiliki pengalaman <strong>2 tahun sebagai Guru Kelas & Team Teaching</strong>, serta tumbuh selama <strong>7+ tahun dalam ekosistem pendidikan berbasis karakter</strong> (Pesantren & Sekolah Alam). Latar belakang ini membentuk pola pikir saya yang unik dalam dunia marketing.
            </p>
            
            <p className="text-light-300 text-lg leading-relaxed mb-8">
              Saya tidak hanya menjalankan iklan teknis di Meta Ads, tetapi merancang strategi yang <strong>mengedukasi audiens</strong>, membangun kepercayaan (trust), dan membentuk loyalitas brand. Kombinasi <em>active learning mindset</em> dan analisis data yang tajam memungkinkan saya menciptakan campaign yang tidak hanya viral, tapi juga profitable dan berkelanjutan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Target className="text-cyan-400" />, title: "Data-Driven Strategy" },
                { icon: <BookOpen className="text-cyan-400" />, title: "Mentoring & Education" },
                { icon: <User className="text-cyan-400" />, title: "Character Building" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-navy-900 rounded-lg border border-navy-700 hover:border-cyan-500/50 transition-colors">
                  <div className="mb-2 p-2 bg-navy-800 rounded-full">{item.icon}</div>
                  <span className="text-light-200 font-medium text-sm text-center">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;