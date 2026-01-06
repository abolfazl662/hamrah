
import React from 'react';
import { ConfigItem } from '../types';

interface ConfigCardProps {
  config: ConfigItem;
  onJoin: () => void;
}

const ConfigCard: React.FC<ConfigCardProps> = ({ config, onJoin }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(config.link);
    alert('لینک کانفیگ با موفقیت کپی شد!');
  };

  return (
    <div className={`glass relative overflow-hidden rounded-2xl transition-all duration-300 group hover:scale-[1.02] border-white/10 ${config.isActive ? 'border-cyan-500/50 neon-border' : 'opacity-80'}`}>
      {/* Protocol Badge */}
      <div className="absolute top-0 left-0">
        <div className={`px-4 py-1.5 rounded-br-2xl text-xs font-black orbitron uppercase ${
          config.protocol === 'VLESS' ? 'bg-cyan-600 text-white' : 'bg-indigo-600 text-white'
        }`}>
          {config.protocol}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="w-full text-right">
            <h3 className="text-xl font-bold text-white mb-2 orbitron tracking-wide">{config.name}</h3>
            <p className="text-[10px] text-gray-500 font-mono truncate dir-ltr text-left bg-black/30 p-2 rounded-lg">{config.link}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-cyan-400">
              <i className="fas fa-bolt text-sm"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">تاخیر (پینگ)</p>
              <p className="text-sm font-bold text-white orbitron">{config.ping} ms</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-purple-400">
              <i className="fas fa-hdd text-sm"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">حجم بسته</p>
              <p className="text-sm font-bold text-white orbitron">{config.size}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${
              config.status === 'Online' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
            }`}>
              <i className="fas fa-signal"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">وضعیت</p>
              <p className="text-sm font-bold text-white">{config.status === 'Online' ? 'متصل' : 'در حال بررسی'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-amber-400">
              <i className="fas fa-clock text-sm"></i>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">بروزرسانی</p>
              <p className="text-sm font-bold text-white orbitron">{config.time}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleCopy}
            className="flex-[2] py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(34,211,238,0.2)]"
          >
            <i className="fas fa-copy"></i>
            کپی لینک
          </button>
          <button 
            onClick={onJoin}
            className="flex-1 py-4 rounded-xl bg-[#229ED9] hover:bg-[#1e8ec4] text-white font-black text-xs transition-all flex items-center justify-center gap-2"
          >
            <i className="fab fa-telegram-plane"></i>
            عضویت
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfigCard;
