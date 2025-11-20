import React from 'react';
import { UserRole } from '../types';
import { LayoutDashboard, PlusCircle, Truck, User, ShieldCheck, X, Database } from 'lucide-react';

interface SidebarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeView: 'dashboard' | 'new-request' | 'database';
  onViewChange: (view: 'dashboard' | 'new-request' | 'database') => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentRole, 
  onRoleChange, 
  activeView, 
  onViewChange,
  isOpen,
  onClose
}) => {
  // Handle navigation click to close sidebar on mobile
  const handleNavClick = (view: 'dashboard' | 'new-request' | 'database') => {
    onViewChange(view);
    onClose();
  };

  const handleRoleClick = (role: UserRole) => {
    onRoleChange(role);
    onViewChange('dashboard');
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-30 md:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-slate-900 text-white z-40 
        transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:shadow-none
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-lg">F</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight leading-none">FuelFlow</h1>
            </div>
          </div>
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-6 flex-1 overflow-y-auto">
          
          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">Menu</h3>
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${
                  activeView === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </button>
              
              {currentRole === UserRole.REQUESTER && (
                <button
                  onClick={() => handleNavClick('new-request')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${
                    activeView === 'new-request' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <PlusCircle size={18} />
                  New Request
                </button>
              )}

              {currentRole === UserRole.LOGISTICS_MANAGER && (
                <button
                  onClick={() => handleNavClick('database')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${
                    activeView === 'database' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Database size={18} />
                  Equipment DB
                </button>
              )}
            </div>
          </div>

          {/* Role Switcher (Simulation) */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">Simulate Role</h3>
            <div className="space-y-2">
              <button
                onClick={() => handleRoleClick(UserRole.REQUESTER)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all ${
                  currentRole === UserRole.REQUESTER 
                    ? 'bg-slate-800 border-indigo-500 text-white shadow-md shadow-black/20' 
                    : 'border-transparent text-slate-400 hover:bg-slate-800'
                }`}
              >
                <User size={18} className={currentRole === UserRole.REQUESTER ? 'text-indigo-400' : ''} />
                <div className="text-left">
                  <div className="text-sm font-medium">Requester</div>
                  <div className="text-[10px] text-slate-500">Submit requests</div>
                </div>
              </button>

              <button
                onClick={() => handleRoleClick(UserRole.SITE_MANAGER)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all ${
                  currentRole === UserRole.SITE_MANAGER 
                    ? 'bg-slate-800 border-indigo-500 text-white shadow-md shadow-black/20' 
                    : 'border-transparent text-slate-400 hover:bg-slate-800'
                }`}
              >
                <ShieldCheck size={18} className={currentRole === UserRole.SITE_MANAGER ? 'text-indigo-400' : ''} />
                <div className="text-left">
                  <div className="text-sm font-medium">Site Manager</div>
                  <div className="text-[10px] text-slate-500">Level 1 Approval</div>
                </div>
              </button>

              <button
                onClick={() => handleRoleClick(UserRole.LOGISTICS_MANAGER)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-all ${
                  currentRole === UserRole.LOGISTICS_MANAGER 
                    ? 'bg-slate-800 border-indigo-500 text-white shadow-md shadow-black/20' 
                    : 'border-transparent text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Truck size={18} className={currentRole === UserRole.LOGISTICS_MANAGER ? 'text-indigo-400' : ''} />
                <div className="text-left">
                  <div className="text-sm font-medium">Logistics</div>
                  <div className="text-[10px] text-slate-500">Level 2 Approval</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 text-xs text-slate-500">
          <div className="flex items-center justify-between">
            <span>v1.1.0</span>
          </div>
        </div>
      </div>
    </>
  );
};