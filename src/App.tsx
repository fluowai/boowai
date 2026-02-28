/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Bot, 
  Users, 
  Link as LinkIcon, 
  Send, 
  Calendar, 
  History, 
  List, 
  Headphones, 
  Settings, 
  LogOut,
  Plus,
  Search,
  MoreVertical,
  Pause,
  Play,
  Trash2,
  Settings2,
  TrendingUp,
  MessageCircle,
  UserPlus,
  Clock,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
};

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chat', label: 'Chat', icon: MessageSquare, badge: 'Novidade' },
  { id: 'agents', label: 'Agentes IA', icon: Bot },
  { id: 'crm', label: 'CRM', icon: Users },
  { id: 'connections', label: 'Conexões', icon: LinkIcon },
  { id: 'blasts-individual', label: 'Disparos Individuais', icon: Send },
  { id: 'blasts-group', label: 'Disparos Grupos', icon: Send },
  { id: 'agenda', label: 'Agenda', icon: Calendar },
  { id: 'history', label: 'Histórico de disparos', icon: History },
  { id: 'lists', label: 'Listas', icon: List },
  { id: 'support', label: 'Suporte', icon: Headphones },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('agents');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar on tab change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeTab]);

  const SidebarContent = () => (
    <>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-green-200">
              D
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-none tracking-tight">DIGITAL</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Sistemas</span>
          </div>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden p-2 text-slate-400 hover:bg-slate-100 rounded-lg"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-2 overflow-y-auto space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-green-50 text-green-600 font-medium" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-green-500 rounded-r-full"
                />
              )}
              <item.icon className={cn("w-5 h-5", isActive ? "text-green-600" : "text-slate-400 group-hover:text-slate-600")} />
              <span className="text-sm flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors group">
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Sair</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-slate-800 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden flex flex-col shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0 z-30">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg lg:text-xl font-bold text-slate-900 truncate">
              {navItems.find(i => i.id === activeTab)?.label}
            </h1>
            {activeTab === 'chat' && (
              <div className="hidden sm:flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Online
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3 lg:gap-6">
            <div className="relative hidden xl:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-green-500 outline-none w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-2 lg:gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-none">Victor Eder</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Admin</p>
              </div>
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-green-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-green-100 shrink-0">
                VE
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === 'agents' && <AgentsView />}
              {activeTab === 'dashboard' && <DashboardView />}
              {activeTab === 'chat' && <ChatView />}
              {activeTab === 'connections' && <ConnectionsView />}
              {!['agents', 'dashboard', 'chat', 'connections'].includes(activeTab) && (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center px-4">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    {React.createElement(navItems.find(i => i.id === activeTab)?.icon || LayoutDashboard, { className: "w-8 h-8 lg:w-10 lg:h-10" })}
                  </div>
                  <p className="text-base lg:text-lg font-medium">Conteúdo de {navItems.find(i => i.id === activeTab)?.label} em desenvolvimento</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function DashboardView() {
  const stats = [
    { label: 'Total de Leads', value: '1,284', icon: Users, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Conversas Ativas', value: '432', icon: MessageCircle, color: 'bg-green-500', trend: '+5%' },
    { label: 'Agentes Online', value: '8', icon: Bot, color: 'bg-purple-500', trend: 'Estável' },
    { label: 'Taxa de Conversão', value: '18.4%', icon: TrendingUp, color: 'bg-orange-500', trend: '+2.4%' },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2.5 lg:p-3 rounded-xl text-white shadow-lg", stat.color)}>
                <stat.icon className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <span className={cn(
                "text-[10px] lg:text-xs font-bold px-2 py-1 rounded-full",
                stat.trend.startsWith('+') ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
              )}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-xs lg:text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-base lg:text-lg mb-6">Atividade Recente</h3>
          <div className="space-y-5 lg:space-y-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex gap-3 lg:gap-4">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <UserPlus className="w-4 h-4 lg:w-5 lg:h-5 text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs lg:text-sm font-medium text-slate-900 truncate">Novo lead capturado via WhatsApp</p>
                  <p className="text-[10px] lg:text-xs text-slate-400">Há {i * 15} min</p>
                </div>
                <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg self-start shrink-0">
                  Sucesso
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-base lg:text-lg mb-6">Desempenho dos Agentes</h3>
          <div className="space-y-5 lg:space-y-6">
            {['Vendas_Bot', 'Suporte_IA', 'Agendador'].map((name, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs lg:text-sm">
                  <span className="font-medium text-slate-700">{name}</span>
                  <span className="text-slate-400">{85 - i * 10}% Eficiência</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${85 - i * 10}%` }}
                    className="h-full bg-green-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatView() {
  const [message, setMessage] = useState('');
  const [isContactListOpen, setIsContactListOpen] = useState(true);
  
  return (
    <div className="h-full flex flex-col lg:flex-row gap-4 lg:gap-6 relative overflow-hidden">
      {/* Contact List (Responsive) */}
      <div className={cn(
        "w-full lg:w-80 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden transition-all duration-300",
        !isContactListOpen && "hidden lg:flex"
      )}>
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h4 className="font-bold text-sm">Contatos</h4>
          <button className="lg:hidden p-1 text-slate-400"><Plus className="w-5 h-5" /></button>
        </div>
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar contatos..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <button 
              key={i} 
              onClick={() => setIsContactListOpen(false)}
              className={cn(
                "w-full p-4 flex gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50",
                i === 1 && "bg-green-50/50"
              )}
            >
              <div className="relative shrink-0">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-sm">
                  {['JD', 'AS', 'MK', 'RL', 'TP', 'BW'][i-1]}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-4 lg:h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-bold text-slate-900 truncate">Contato {i}</span>
                  <span className="text-[10px] text-slate-400 shrink-0 ml-2">14:2{i}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">Olá, gostaria de saber mais sobre...</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area (Responsive) */}
      <div className={cn(
        "flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden transition-all duration-300",
        isContactListOpen && "hidden lg:flex"
      )}>
        <div className="p-3 lg:p-4 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-3 min-w-0">
            <button 
              onClick={() => setIsContactListOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-400 hover:bg-slate-100 rounded-lg"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-sm shrink-0">JD</div>
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-slate-900 truncate">João Diniz</h4>
              <p className="text-[10px] text-green-500 font-bold uppercase truncate">Digitando...</p>
            </div>
          </div>
          <div className="flex gap-1 lg:gap-2 shrink-0">
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><Settings2 className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex-1 p-4 lg:p-6 overflow-y-auto space-y-4 bg-slate-50/50 custom-scrollbar">
          <div className="flex justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">Hoje</span>
          </div>
          
          <div className="flex gap-2 lg:gap-3 max-w-[90%] lg:max-w-[80%]">
            <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-slate-200 flex items-center justify-center text-[10px] lg:text-xs font-bold shrink-0">JD</div>
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100">
              <p className="text-xs lg:text-sm text-slate-700">Olá! Vi o anúncio no Instagram e gostaria de saber como funciona o sistema de agentes.</p>
              <span className="text-[10px] text-slate-400 mt-1 block">14:20</span>
            </div>
          </div>

          <div className="flex gap-2 lg:gap-3 max-w-[90%] lg:max-w-[80%] ml-auto flex-row-reverse">
            <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-green-500 flex items-center justify-center text-[10px] lg:text-xs font-bold text-white shrink-0">VE</div>
            <div className="bg-green-500 p-3 rounded-2xl rounded-tr-none shadow-md text-white">
              <p className="text-xs lg:text-sm">Olá João! Com certeza. Nosso sistema permite criar agentes de IA personalizados que atendem seus clientes 24/7 via WhatsApp e CRM.</p>
              <span className="text-[10px] text-green-100 mt-1 block">14:22</span>
            </div>
          </div>
        </div>

        <div className="p-3 lg:p-4 border-t border-slate-100">
          <div className="flex gap-2 lg:gap-3">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Digite..." 
              className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2.5 lg:py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all"
            />
            <button className="bg-green-500 text-white p-2.5 lg:p-3 rounded-xl shadow-lg shadow-green-100 hover:bg-green-600 transition-colors shrink-0">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectionsView() {
  const [connections, setConnections] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [selectedInstance, setSelectedInstance] = useState<string | null>(null);
  const [newInstanceName, setNewInstanceName] = useState('');

  const fetchConnections = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/evolution/instances');
      const data = await response.json();
      setConnections(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching connections:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  const createConnection = async () => {
    if (!newInstanceName) return;
    setLoading(true);
    try {
      const response = await fetch('/api/evolution/instance/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceName: newInstanceName, token: '', qrcode: true })
      });
      await response.json();
      setNewInstanceName('');
      fetchConnections();
    } catch (error) {
      console.error('Error creating connection:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteConnection = async (name: string) => {
    if (!confirm(`Deseja excluir a conexão ${name}?`)) return;
    setLoading(true);
    try {
      await fetch(`/api/evolution/instance/delete/${name}`, { method: 'DELETE' });
      fetchConnections();
    } catch (error) {
      console.error('Error deleting connection:', error);
    } finally {
      setLoading(false);
    }
  };

  const connectInstance = async (name: string) => {
    setLoading(true);
    setSelectedInstance(name);
    try {
      const response = await fetch(`/api/evolution/instance/connect/${name}`);
      const data = await response.json();
      if (data.base64) {
        setQrCode(data.base64);
      }
    } catch (error) {
      console.error('Error connecting instance:', error);
    } finally {
      setLoading(false);
    }
  };

  const reconnectInstance = async (name: string) => {
    setLoading(true);
    try {
      await fetch(`/api/evolution/instance/logout/${name}`, { method: 'DELETE' });
      connectInstance(name);
    } catch (error) {
      console.error('Error reconnecting instance:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Suas Conexões</h2>
          <p className="text-slate-500 text-xs lg:text-sm">Gerencie suas conexões com o WhatsApp via Evolution API</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2">
          <input 
            type="text" 
            value={newInstanceName}
            onChange={(e) => setNewInstanceName(e.target.value)}
            placeholder="Nome da instância..."
            className="flex-1 sm:w-48 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500"
          />
          <button 
            onClick={createConnection}
            disabled={loading || !newInstanceName}
            className="bg-green-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-100 hover:bg-green-600 transition-all disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Criar
          </button>
        </div>
      </div>

      {qrCode && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-2xl border border-green-200 shadow-xl flex flex-col items-center gap-4 max-w-sm mx-auto"
        >
          <div className="flex justify-between w-full items-center mb-2">
            <h3 className="font-bold text-slate-900">Escaneie o QR Code</h3>
            <button onClick={() => { setQrCode(null); setSelectedInstance(null); }} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <img src={qrCode} alt="QR Code" className="w-64 h-64" />
          </div>
          <p className="text-xs text-slate-500 text-center">Instância: <span className="font-bold text-green-600">{selectedInstance}</span></p>
          <button 
            onClick={() => connectInstance(selectedInstance!)}
            className="text-xs font-bold text-green-600 hover:underline"
          >
            Atualizar QR Code
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {connections.map((conn) => (
          <motion.div 
            key={conn.instance.instanceName}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl border border-slate-200 p-5 lg:p-6 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3 min-w-0">
                <div className={cn(
                  "w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center transition-colors shrink-0",
                  conn.instance.status === 'open' ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-600"
                )}>
                  <LinkIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-base lg:text-lg truncate">{conn.instance.instanceName}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Status: {conn.instance.status}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => reconnectInstance(conn.instance.instanceName)}
                  className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all"
                  title="Reconectar"
                >
                  <History className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => deleteConnection(conn.instance.instanceName)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  title="Excluir"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <div className={cn("w-2 h-2 rounded-full", conn.instance.status === 'open' ? "bg-green-500 animate-pulse" : "bg-slate-300")} />
                  <span className={conn.instance.status === 'open' ? "text-green-600" : "text-slate-500"}>
                    {conn.instance.status === 'open' ? 'Conectado' : 'Desconectado'}
                  </span>
                </div>
              </div>
              
              {conn.instance.status !== 'open' && (
                <button 
                  onClick={() => connectInstance(conn.instance.instanceName)}
                  className="w-full py-2 bg-green-50 text-green-600 rounded-xl text-xs font-bold hover:bg-green-100 transition-colors"
                >
                  Conectar / Gerar QR Code
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {connections.length === 0 && !loading && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
            <LinkIcon className="w-12 h-12 mb-4 opacity-20" />
            <p className="font-medium">Nenhuma conexão encontrada</p>
            <p className="text-xs">Crie uma nova instância acima para começar</p>
          </div>
        )}
      </div>
    </div>
  );
}

function AgentsView() {
  const [agents, setAgents] = useState<any[]>([]);
  const [instances, setInstances] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    prompt: '',
    model: 'gemini-3-flash-preview',
    instance_name: ''
  });

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/agents');
      const data = await response.json();
      setAgents(data);
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchInstances = async () => {
    try {
      const response = await fetch('/api/evolution/instances');
      const data = await response.json();
      setInstances(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching instances:', error);
    }
  };

  useEffect(() => {
    fetchAgents();
    fetchInstances();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = editingAgent ? `/api/agents/${editingAgent.id}` : '/api/agents';
      const method = editingAgent ? 'PUT' : 'POST';
      
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      setIsModalOpen(false);
      setEditingAgent(null);
      setFormData({ name: '', prompt: '', model: 'gemini-3-flash-preview', instance_name: '' });
      fetchAgents();
    } catch (error) {
      console.error('Error saving agent:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    try {
      await fetch(`/api/agents/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchAgents();
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const deleteAgent = async (id: number) => {
    if (!confirm('Deseja excluir este agente?')) return;
    try {
      await fetch(`/api/agents/${id}`, { method: 'DELETE' });
      fetchAgents();
    } catch (error) {
      console.error('Error deleting agent:', error);
    }
  };

  const openEditModal = (agent: any) => {
    setEditingAgent(agent);
    setFormData({
      name: agent.name,
      prompt: agent.prompt || '',
      model: agent.model || 'gemini-3-flash-preview',
      instance_name: agent.instance_name || ''
    });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Seus Agentes</h2>
          <p className="text-slate-500 text-xs lg:text-sm">Gerencie e monitore o desempenho das suas IAs</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2">
          <button 
            onClick={() => { fetchAgents(); fetchInstances(); }}
            className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            title="Atualizar"
          >
            <History className="w-5 h-5" />
          </button>
          <button 
            onClick={() => { setEditingAgent(null); setFormData({ name: '', prompt: '', model: 'gemini-3-flash-preview', instance_name: '' }); setIsModalOpen(true); }}
            className="flex-1 sm:flex-none bg-green-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-100 hover:bg-green-600 transition-all"
          >
            <Plus className="w-4 h-4" />
            Novo Agente
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {agents.map(agent => {
          const instance = instances.find(i => i.instance.instanceName === agent.instance_name);
          const isInstanceOpen = instance?.instance.status === 'open';

          return (
            <motion.div 
              key={agent.id} 
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-slate-200 p-5 lg:p-6 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={cn(
                    "w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center transition-colors shrink-0",
                    agent.status === 'active' ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-600"
                  )}>
                    <Bot className="w-5 h-5 lg:w-6 lg:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-900 text-base lg:text-lg truncate">{agent.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: {agent.id}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <div className="flex items-center gap-1 min-w-0">
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-wider truncate max-w-[80px]",
                          isInstanceOpen ? "text-green-600" : "text-slate-400"
                        )}>
                          {agent.instance_name || 'Sem Instância'}
                        </span>
                        {agent.instance_name && (
                          <div className={cn("w-1.5 h-1.5 rounded-full", isInstanceOpen ? "bg-green-500" : "bg-slate-300")} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-full border border-slate-100">
                  <button 
                    onClick={() => toggleStatus(agent.id, agent.status)}
                    className={cn(
                      "w-7 h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center transition-all",
                      agent.status === 'paused' ? "bg-white shadow-sm text-orange-500" : "text-slate-300 hover:text-slate-400"
                    )}
                  >
                    <Pause className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  </button>
                  <button 
                    onClick={() => toggleStatus(agent.id, agent.status)}
                    className={cn(
                      "w-7 h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center transition-all",
                      agent.status === 'active' ? "bg-white shadow-sm text-green-500" : "text-slate-300 hover:text-slate-400"
                    )}
                  >
                    <Play className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <div className={cn("w-2 h-2 rounded-full animate-pulse", agent.status === 'active' ? "bg-green-500" : "bg-orange-400")} />
                  <span className={agent.status === 'active' ? "text-green-600" : "text-orange-500"}>
                    {agent.status === 'active' ? 'Em Execução' : 'Pausado'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[9px] lg:text-[10px] text-slate-400 font-bold">
                  <Clock className="w-3 h-3" />
                  Ativo
                </div>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-dashed border-slate-200 group-hover:bg-white group-hover:border-green-200 transition-all">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Modelo</span>
                <span className="text-sm font-black text-slate-900 tracking-tighter">{agent.model}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border-2 border-white bg-green-500 flex items-center justify-center text-[8px] text-white font-bold">IA</div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => openEditModal(agent)}
                  className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all"
                >
                  <Settings2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => deleteAgent(agent.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}

        <button 
          onClick={() => { setEditingAgent(null); setFormData({ name: '', prompt: '', model: 'gemini-3-flash-preview', instance_name: '' }); setIsModalOpen(true); }}
          className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-6 flex flex-col items-center justify-center gap-4 hover:border-green-500 hover:bg-green-50/50 transition-all group min-h-[300px] lg:min-h-[340px] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-green-100 group-hover:rotate-12 transition-all duration-300 relative z-10">
            <Plus className="w-8 h-8 lg:w-10 lg:h-10 text-slate-400 group-hover:text-green-600 transition-colors" />
          </div>
          <div className="text-center relative z-10">
            <h3 className="font-bold text-slate-900 text-lg lg:text-xl">Criar Novo Agente</h3>
            <p className="text-xs lg:text-sm text-slate-400 mt-2">Configure uma nova inteligência<br />artificial para seu negócio</p>
          </div>
        </button>
      </div>

      {/* Agent Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{editingAgent ? 'Editar Agente' : 'Novo Agente IA'}</h3>
                  <p className="text-xs text-slate-500">Configure as instruções e o comportamento da sua IA</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nome do Agente</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Ex: Vendedor WhatsApp"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Modelo de IA</label>
                    <select 
                      value={formData.model}
                      onChange={(e) => setFormData({...formData, model: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all appearance-none"
                    >
                      <option value="gemini-3-flash-preview">Gemini 3 Flash (Rápido)</option>
                      <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Inteligente)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Instância WhatsApp (Evolution)</label>
                  <select 
                    value={formData.instance_name}
                    onChange={(e) => setFormData({...formData, instance_name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all appearance-none"
                  >
                    <option value="">Selecione uma instância...</option>
                    {instances.map(inst => (
                      <option key={inst.instance.instanceName} value={inst.instance.instanceName}>
                        {inst.instance.instanceName} ({inst.instance.status})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Instruções do Sistema (Prompt)</label>
                  <textarea 
                    required
                    rows={6}
                    value={formData.prompt}
                    onChange={(e) => setFormData({...formData, prompt: e.target.value})}
                    placeholder="Descreva como o agente deve se comportar, sua personalidade e objetivos..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-[2] px-4 py-3 bg-green-500 text-white rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-green-600 transition-all disabled:opacity-50"
                  >
                    {loading ? 'Salvando...' : (editingAgent ? 'Salvar Alterações' : 'Criar Agente')}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
