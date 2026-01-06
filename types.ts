
export type ProxyProtocol = 'VLESS' | 'VMess' | 'Trojan' | 'Shadowsocks';

export interface ConfigItem {
  id: string;
  name: string;
  protocol: ProxyProtocol;
  link: string;
  isActive: boolean;
  ping: number;
  status: 'Online' | 'Offline' | 'Testing';
  size: string;
  createdAt: string;
  time: string;
}

export interface NetworkStats {
  totalConfigs: number;
  activeConfigs: number;
  avgPing: number;
  totalSize: string;
}
