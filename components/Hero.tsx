import React from 'react';
import { ArrowRight, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Profile Photo */}
          <div className="mb-6">
            <div className="relative inline-block group">
              <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img 
                src="https://i.ibb.co/dwcghXGd/Muhammad-Basit-1.jpg" 
                alt="Muhammad Basit Hidayat" 
                className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-navy-800 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-6 border border-cyan-500/20">
            Digital Marketing Specialist
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 text-light-100">
            Muhammad Basit <br className="hidden md:block" />
            <span className="gradient-text">Hidayat, S.Pd</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-light-300 mb-8 max-w-2xl font-light">
            Ads Specialist • Funnel Builder • Creative Learning Marketer
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start items-start">
            <a 
              href="#contact" 
              className="group relative px-8 py-4 bg-cyan-500 text-navy-900 font-bold rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] flex items-center justify-center gap-2 w-full md:w-auto"
            >
              <span className="relative z-10">Kolaborasi Sekarang</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </a>
            
            <div className="flex flex-col items-center md:items-start w-full md:w-auto">
              <a 
                href="https://s.id/Portofolio-Digitalmarketing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto px-8 py-4 border border-light-300 text-light-200 font-medium rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-all flex items-center justify-center gap-2 bg-navy-800/50 backdrop-blur-sm"
              >
                <BarChart2 className="w-5 h-5" />
                Lihat Portofolio Meta Ads
              </a>
              <span className="text-xs text-cyan-400 mt-2 font-medium tracking-wide animate-pulse">
                Klik untuk lihat report & performa campaign saya
              </span>
            </div>
          </div>
        </MotionDiv>

        {/* Stats strip */}
        <MotionDiv 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-navy-700 pt-8"
        >
          {[
            { label: 'Managed Spend', value: '> Rp 1M+' },
            { label: 'Average ROAS', value: '4.5x' },
            { label: 'Happy Clients', value: '25+' },
            { label: 'Years Experience', value: '5+' },
          ].map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-light-100">{stat.value}</h3>
              <p className="text-sm text-cyan-400 uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
};

export default Hero;