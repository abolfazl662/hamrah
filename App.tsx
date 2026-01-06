
import React, { useState, useEffect } from 'react';
import { ConfigItem } from './types';
import AnimatedBackground from './components/AnimatedBackground';
import ConfigCard from './components/ConfigCard';

const App: React.FC = () => {
  const [configs, setConfigs] = useState<ConfigItem[]>([]);

  useEffect(() => {
    // Shared configurations for the user
    const initialConfigs: ConfigItem[] = [
      {
        id: '1',
        name: 'سرور پرسرعت آلمان',
        protocol: 'VLESS',
        link: 'vless://premium-de@de.hamrah.net:443?encryption=none&security=tls&type=ws&host=de.hamrah.net&path=/vless#Germany-Premium',
        isActive: true,
        ping: 38,
        status: 'Online',
        size: '1.4 KB',
        createdAt: '1402/12/01',
        time: '12:45'
      },
      {
        id: '2',
        name: 'سرور گیمینگ فنلاند',
        protocol: 'VLESS',
        link: 'vless://gaming-fi@fi.hamrah.net:443?security=tls&sni=fi.hamrah.net#Finland-Gaming',
        isActive: true,
        ping: 45,
        status: 'Online',
        size: '1.1 KB',
        createdAt: '1402/12/01',
        time: '10:20'
      },
      {
        id: '3',
        name: 'سرور ویژه نت‌فلیکس',
        protocol: 'VLESS',
        link: 'vless://media-us@us.hamrah.net:443?encryption=none&security=tls&type=grpc&serviceName=vless-grpc#US-Media',
        isActive: true,
        ping: 180,
        status: 'Online',
        size: '2.5 KB',
        createdAt: '1402/12/01',
        time: '09:15'
      }
    ];
    setConfigs(initialConfigs);
  }, []);

  const handleJoinChannel = () => {
    window.open('https://t.me/example_channel', '_blank');
  };

  return (
    <div className="min-h-screen relative text-white selection:bg-cyan-500 selection:text-black">
      <AnimatedBackground />

      {/* Header */}
      <nav className="glass sticky top-0 z-40 border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)]">
            <i className="fas fa-shield-alt text-black text-xl"></i>
          </div>
          <h1 className="text-2xl font-black orbitron tracking-tighter uppercase italic">
            همراه <span className="text-cyan-400">کانفیگ</span>
          </h1>
        </div>
        
        {/* Statistics or Status indicator instead of the old button */}
        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">سیستم فعال است</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <header className="mb-16 text-right">
          <h2 className="text-4xl font-black mb-4 orbitron uppercase tracking-tighter">Hamrah Config</h2>
          <p className="text-cyan-400 max-w-2xl text-2xl font-black leading-relaxed">
            اینترنت یا برای همه آزاد است یا برای هیچکس.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {configs.map(config => (
            <ConfigCard 
              key={config.id} 
              config={config} 
              onJoin={handleJoinChannel}
            />
          ))}
        </div>
      </main>

      {/* Footer info */}
      <footer className="py-12 px-6 text-center text-gray-600 text-[11px] tracking-[0.1em] uppercase orbitron border-t border-white/5">
        &copy; 1402-1403 HAMRAH CONFIG &bull; طراحی شده برای دسترسی آزاد به اینترنت
      </footer>
    </div>
  );
};

export default App;
