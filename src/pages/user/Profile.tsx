import { User, Mail, Shield, Settings, LogOut, ChevronRight, Bell, CreditCard } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.profile-stagger', {
      x: -20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, { scope: containerRef });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: User, label: 'Technical Profile', sub: 'Manage personal industrial ID' },
    { icon: Bell, label: 'Notifications', sub: 'Control procurement alerts' },
    { icon: CreditCard, label: 'Payment Methods', sub: 'Secure billing channels' },
    { icon: Shield, label: 'Security Registry', sub: 'Encryption and access keys' },
    { icon: Settings, label: 'System Settings', sub: 'Interface and API configurations' },
  ];

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto px-4 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: User Overview */}
        <div className="lg:col-span-1 space-y-8">
          <div className="profile-stagger clay-surface p-10 flex flex-col items-center text-center space-y-6 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] shadow-2xl">
            <div className="w-40 h-40 rounded-full clay-pressed p-3 relative group">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white/80 shadow-inner">
                <img 
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} 
                  alt={user.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute inset-0 bg-blue-600/10 rounded-full scale-110 blur-xl opacity-50 animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <h2 className="text-3xl font-black uppercase tracking-tight text-zinc-900">{user.name}</h2>
              <div className="flex items-center justify-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
                <Shield size={14} /> Industrial Specialist
              </div>
            </div>

            <div className="w-full pt-6 border-t border-zinc-200">
               <div className="flex items-center justify-center gap-2 text-zinc-500 font-bold text-xs">
                 <Mail size={14} className="text-zinc-400" /> {user.email}
               </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full py-4 clay-btn flex items-center justify-center gap-3 text-red-500 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-red-50/50 transition-all active:scale-95"
            >
              <LogOut size={16} /> Terminate Session
            </button>
          </div>
        </div>

        {/* Right Column: Menu Options */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="profile-stagger text-4xl font-black uppercase tracking-tighter text-zinc-300 mb-8">Account Control</h1>
          
          <div className="space-y-4">
            {menuItems.map((item, idx) => (
              <button 
                key={idx}
                className="profile-stagger w-full flex items-center justify-between p-6 clay-surface-light bg-[#ece8e8] hover:bg-black/5 transition-all text-left group active:scale-[0.99] border-none shadow-md"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl clay-pressed flex items-center justify-center text-blue-600 shadow-inner group-hover:text-blue-500 transition-colors">
                    <item.icon size={24} />
                  </div>
                  <div className="space-y-1">
                    <div className="font-black uppercase tracking-tight text-zinc-300 text-lg">{item.label}</div>
                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{item.sub}</div>
                  </div>
                </div>
                <ChevronRight className="text-zinc-300 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
