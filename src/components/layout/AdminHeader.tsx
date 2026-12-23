import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, LogOut, ShieldCheck, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { getRoleBadgeInfo } from '../../utils/rbacNavigation';

interface AdminHeaderProps {
  currentTitle: string;
  onOpenSidebar: () => void;
  onLogout: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onInstallApp?: () => void;
  isInstalled?: boolean;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentTitle,
  onOpenSidebar,
  onLogout,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const { user } = useAdminAuth();
  const roleInfo = getRoleBadgeInfo(user?.role);
  const userDisplayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}`
    : user?.email?.split('@')[0] || 'Admin';

  return (
    <header className="h-14 sm:h-16 bg-[#030213]/85 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 flex items-center justify-between gap-2 shrink-0 z-20">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/5 text-gray-300 hover:text-white shrink-0"
          aria-label="Open Menu"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            className="hidden lg:flex items-center justify-center min-w-[40px] min-h-[40px] rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#7FB706] transition-colors border border-white/5 shrink-0"
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}

        <div className="min-w-0">
          <h1 className="text-sm sm:text-base lg:text-lg font-bold text-white tracking-wide flex items-center gap-2 truncate">
            <span className="truncate">{currentTitle}</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#7FB706] shrink-0" />
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Link
          to="/admin/dashboard/profile"
          className="flex items-center gap-2.5 px-2.5 sm:px-3 min-h-[44px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#7FB706]/40 transition text-left cursor-pointer group"
          title="Open Admin Profile: 2FA, Verify QR, Install App & Security Settings"
        >
          <div className="w-7 h-7 rounded-lg bg-[#7FB706]/20 border border-[#7FB706]/40 flex items-center justify-center text-[#7FB706] group-hover:scale-105 transition font-bold text-xs shrink-0">
            {userDisplayName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-white group-hover:text-[#7FB706] transition leading-none">
              {userDisplayName}
            </p>
            <p className="text-[10px] text-[#7FB706] font-semibold mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-2.5 h-2.5" />
              <span>{roleInfo.name}</span>
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors border border-red-500/20 cursor-pointer"
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
