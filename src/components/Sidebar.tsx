'use client';

import { 
  LayoutDashboard, 
  Building2, 
  FileText, 
  Users, 
  Calendar, 
  Cloud, 
  Bell, 
  Settings, 
  ShieldCheck,
  ChevronLeft,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { toast } from 'sonner';
import { useSidebar } from '@/context/SidebarContext';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Empresas', href: '/empresas', icon: Building2 },
  { name: 'Licenças', href: '/licencas', icon: FileText },
  { name: 'Equipes', href: '/equipes', icon: Users },
  { name: 'Agenda', href: '/agenda', icon: Calendar },
  { name: 'Documentos', href: '/documentos', icon: Cloud },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <div className={clsx(
      "h-screen bg-[var(--color-sidebar-bg)] flex flex-col fixed left-0 top-0 text-[var(--color-sidebar-fg)] transition-all duration-300 z-20",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header / Logo */}
      <div className={clsx(
        "h-16 flex items-center justify-between px-4 border-b border-white/5 relative",
        isCollapsed ? "justify-center" : ""
      )}>
        <div className="flex items-center overflow-hidden">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && <span className="font-semibold tracking-wide ml-3 whitespace-nowrap">Licenças360</span>}
        </div>
        <button 
          onClick={toggleSidebar}
          className={clsx(
            "text-[var(--color-sidebar-muted)] hover:text-white transition-all duration-300 p-1.5 hover:bg-white/5 rounded-lg shrink-0",
            isCollapsed 
              ? "absolute -right-3 top-5 bg-[var(--color-sidebar-bg)] border border-white/10 z-30 shadow-md p-1" 
              : ""
          )}
          title={isCollapsed ? "Expandir menu" : "Recolher menu"}
        >
          <ChevronLeft className={clsx("w-4 h-4 transition-transform duration-300", isCollapsed && "rotate-180")} />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={clsx(
                "flex items-center px-3 py-2.5 rounded-lg text-sm transition-colors",
                isActive 
                  ? "bg-primary text-white font-medium" 
                  : "text-[var(--color-sidebar-muted)] hover:text-white hover:bg-white/5",
                isCollapsed ? "justify-center px-0" : ""
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <item.icon className={clsx("w-5 h-5 shrink-0", isCollapsed ? "mr-0" : "mr-3", isActive ? "text-white" : "")} />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="px-3 pb-2 flex flex-col gap-1 border-t border-white/5 pt-4">
        <Link 
          href="/notificacoes" 
          className={clsx(
            "flex items-center px-3 py-2.5 rounded-lg text-sm text-[var(--color-sidebar-muted)] hover:text-white hover:bg-white/5 transition-colors",
            isCollapsed ? "justify-center px-0" : ""
          )}
          title={isCollapsed ? "Notificações" : undefined}
        >
          <Bell className={clsx("w-5 h-5 shrink-0", isCollapsed ? "mr-0" : "mr-3")} />
          {!isCollapsed && <span>Notificações</span>}
        </Link>
        <Link 
          href="/configuracoes" 
          className={clsx(
            "flex items-center px-3 py-2.5 rounded-lg text-sm text-[var(--color-sidebar-muted)] hover:text-white hover:bg-white/5 transition-colors",
            isCollapsed ? "justify-center px-0" : ""
          )}
          title={isCollapsed ? "Configurações" : undefined}
        >
          <Settings className={clsx("w-5 h-5 shrink-0", isCollapsed ? "mr-0" : "mr-3")} />
          {!isCollapsed && <span>Configurações</span>}
        </Link>
      </div>

      {/* Admin Profile */}
      <div className={clsx(
        "p-4 border-t border-white/5 mt-2 flex items-center justify-between hover:bg-white/5 transition-colors relative",
        isCollapsed ? "justify-center p-3" : ""
      )}>
        <Link href="/configuracoes" className="flex items-center overflow-hidden cursor-pointer after:absolute after:inset-0">
          <div className="w-9 h-9 rounded-full bg-slate-300 text-slate-800 flex items-center justify-center font-bold text-sm shrink-0">
            A
          </div>
          {!isCollapsed && (
            <div className="ml-3 truncate flex-1">
              <p className="text-sm font-medium text-white truncate">Admin</p>
              <p className="text-xs text-[var(--color-sidebar-muted)] truncate">admin@empresa.com</p>
            </div>
          )}
        </Link>
        {!isCollapsed && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toast.success('Logout realizado com sucesso!');
            }}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-[var(--color-sidebar-muted)] hover:text-white ml-2 relative z-10"
            title="Sair"
          >
            <LogOut className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
