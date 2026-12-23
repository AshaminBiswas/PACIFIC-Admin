import React, { useMemo, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { filterNavItemsForUser, getRoleBadgeInfo } from '../../utils/rbacNavigation';
// @ts-ignore
import logo from '../../image/logo/logo.webp';
import {
  LayoutDashboard,
  Package,
  FileText,
  Lightbulb,
  MonitorPlay,
  Layers,
  LayoutTemplate,
  MessageSquare,
  Star,
  HelpCircle,
  Users,
  FileDown,
  Briefcase,
  Receipt,
  Truck,
  CreditCard,
  QrCode,
  Building2,
  ClipboardList,
  Wrench,
  X,
  Globe,
  Ship,
  Coins,
  Mail,
  Anchor,
  ShieldCheck,
  Download,
  Lock,
  Columns,
  MapPin,
  UserCheck,
  Wallet,
  BarChart3,
  HardHat,
  Search,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onInstallApp?: () => void;
  isInstalled?: boolean;
}

interface SidebarNavItem {
  name: string;
  path: string;
  icon: LucideIcon;
  step?: string;
}

// 7-stage sales pipeline — starting from CRM through hardware issue list
export const salesPipelineItems: SidebarNavItem[] = [
  { name: 'CRM', path: '/admin/dashboard/wacrm', icon: MessageSquare, step: '00' },
  { name: 'Sales Quotations', path: '/admin/dashboard/sales-quotations', icon: FileText, step: '01' },
  { name: 'Proforma Invoices', path: '/admin/dashboard/proforma-invoices', icon: Receipt, step: '02' },
  { name: 'Bill & Tax Invoices', path: '/admin/dashboard/invoices', icon: Layers, step: '03' },
  { name: 'Packing Lists', path: '/admin/dashboard/packing-lists', icon: Package, step: '04' },
  { name: 'Dispatch & Gate Pass', path: '/admin/dashboard/dispatches', icon: Truck, step: '05' },
  { name: 'Issue Lists (HIL)', path: '/admin/dashboard/issue-lists', icon: Wrench, step: '06' },
];

export const procurementNavItems: SidebarNavItem[] = [
  { name: 'Purchase Orders', path: '/admin/dashboard/purchase-orders', icon: ClipboardList },
  { name: 'Suppliers & Vendors', path: '/admin/dashboard/vendors', icon: Briefcase },
  { name: 'Restroom Boards', path: '/admin/dashboard/inventory/boards', icon: Layers },
  { name: 'Hardware Inventory', path: '/admin/dashboard/inventory/hardware', icon: Wrench },
  { name: 'Locker Boards', path: '/admin/dashboard/inventory/lockers', icon: Lock },
  { name: 'UMP Partitions', path: '/admin/dashboard/inventory/ump', icon: Columns },
  { name: 'General Store', path: '/admin/dashboard/inventory/store', icon: Package },
];

export const crmFinanceNavItems: SidebarNavItem[] = [
  { name: 'Analytics & Reporting', path: '/admin/dashboard/analytics', icon: BarChart3 },
  { name: 'Daily Sales & Purchase', path: '/admin/dashboard/daily-reports', icon: Receipt },
  { name: 'Branch Debit & Credit', path: '/admin/dashboard/branch-ledger', icon: Building2 },
  { name: 'B2B Customers', path: '/admin/dashboard/customers', icon: Users },
  { name: 'Pacific Mail', path: '/admin/dashboard/mail', icon: Mail },
  { name: 'Payments & Ledger', path: '/admin/dashboard/payments', icon: CreditCard },
  { name: 'Daily Branch Expenses', path: '/admin/dashboard/daily-expenses', icon: Receipt },
  { name: 'UP Daily Expense', path: '/admin/dashboard/up-expenses', icon: Wallet },
  { name: 'UP Factory Employees', path: '/admin/dashboard/up-employees', icon: HardHat },
  { name: 'Installer Payments', path: '/admin/dashboard/installer-payments', icon: Wrench },
  { name: 'Employees & Payroll', path: '/admin/dashboard/employees', icon: UserCheck },
];

export const systemNavItems: SidebarNavItem[] = [
  { name: 'QR Center', path: '/admin/dashboard/qr-center', icon: QrCode },
  { name: 'Company Settings', path: '/admin/dashboard/company-settings', icon: Building2 },
  { name: 'Admins & Roles', path: '/admin/dashboard/admin-management', icon: ShieldCheck },
];

export const erpNavItems = [
  ...salesPipelineItems,
  ...procurementNavItems,
  ...crmFinanceNavItems,
  ...systemNavItems,
];

export const cmsNavItems: SidebarNavItem[] = [
  { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Products & Models', path: '/admin/dashboard/products', icon: Package },
  { name: 'Visitor Leads', path: '/admin/dashboard/leads', icon: Users },
  { name: 'Contact Queries', path: '/admin/dashboard/contact-queries', icon: MessageSquare },
  { name: 'Blogs CMS', path: '/admin/dashboard/blogs', icon: FileText },
  { name: 'Solutions CMS', path: '/admin/dashboard/solutions', icon: Lightbulb },
  { name: 'Hero Sliders', path: '/admin/dashboard/hero', icon: MonitorPlay },
  { name: 'Page Banners', path: '/admin/dashboard/page-banners', icon: LayoutTemplate },
  { name: 'Location Pages & Banners', path: '/admin/dashboard/locations', icon: MapPin },
  { name: 'PDF Catalogs', path: '/admin/dashboard/catalogs', icon: FileDown },
  { name: 'Client Testimonials', path: '/admin/dashboard/feedback', icon: Star },
  { name: 'FAQs', path: '/admin/dashboard/faq', icon: HelpCircle },
];

export const exportNavItems: SidebarNavItem[] = [
  { name: 'Export Dashboard', path: '/admin/dashboard/export', icon: Globe },
  { name: 'Export Orders & Hub', path: '/admin/dashboard/export/orders', icon: Ship },
  { name: 'Logistics & Vessels', path: '/admin/dashboard/export/shipments', icon: Anchor },
  { name: 'Foreign Buyers (CRM)', path: '/admin/dashboard/export/customers', icon: Users },
  { name: 'Export Quotations', path: '/admin/dashboard/export/quotations', icon: FileText },
  { name: 'Forex & eBRC Hub', path: '/admin/dashboard/export/realization', icon: Coins },
  { name: 'Trade Email Hub', path: '/admin/dashboard/export/emails', icon: Mail },
];

export const allNavItems = [...erpNavItems, ...exportNavItems, ...cmsNavItems];

interface SidebarSection {
  id: string;
  label: string;
  items: SidebarNavItem[];
  accent?: boolean;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  isOpen,
  onClose,
  isCollapsed = false,
  onInstallApp,
  isInstalled = false,
}) => {
  const location = useLocation();
  const { user } = useAdminAuth();
  const roleInfo = getRoleBadgeInfo(user?.role);

  const [searchQuery, setSearchQuery] = useState('');

  const sections = useMemo<SidebarSection[]>(() => {
    const raw: SidebarSection[] = [
      { id: 'sales', label: 'Sales Pipeline', items: filterNavItemsForUser(salesPipelineItems, user), accent: true },
      { id: 'procurement', label: 'Procurement & Stock', items: filterNavItemsForUser(procurementNavItems, user) },
      { id: 'finance', label: 'CRM & Finance', items: filterNavItemsForUser(crmFinanceNavItems, user) },
      { id: 'export', label: 'Export & Global Trade', items: filterNavItemsForUser(exportNavItems, user), accent: true },
      { id: 'cms', label: 'Website CMS', items: filterNavItemsForUser(cmsNavItems, user), accent: true },
      { id: 'system', label: 'System & Security', items: filterNavItemsForUser(systemNavItems, user) },
    ];
    return raw.filter((s) => s.items.length > 0);
  }, [user]);

  const isActive = (path: string) => {
    if (path === '/admin/dashboard') return location.pathname === '/admin/dashboard';
    if (path === '/admin/dashboard/export') return location.pathname === '/admin/dashboard/export';
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const activeSectionId = useMemo(() => {
    for (const section of sections) {
      if (section.items.some((item) => isActive(item.path))) {
        return section.id;
      }
    }
    return 'sales';
  }, [sections, location.pathname]);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => ({
    [activeSectionId]: true,
    cms: activeSectionId === 'cms',
  }));

  useEffect(() => {
    setOpenSections((prev) => (prev[activeSectionId] ? prev : { ...prev, [activeSectionId]: true }));
  }, [activeSectionId]);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    if (!normalizedQuery || isCollapsed) return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => item.name.toLowerCase().includes(normalizedQuery)),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, normalizedQuery, isCollapsed]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#030213] border-r border-white/10 flex flex-col h-full lg:static lg:translate-x-0 transition-all duration-200 ease-in-out shrink-0 ${
          isCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${
          isOpen ? 'translate-x-0 w-72 max-w-[85vw]' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div
          className={`border-b border-white/5 flex items-center shrink-0 bg-[#030213] ${
            isCollapsed ? 'py-3 px-2 flex-col justify-center' : 'px-4 py-3.5 justify-between'
          }`}
        >
          <div className={`flex items-center gap-3 overflow-hidden ${isCollapsed ? 'justify-center' : ''}`}>
            <img
              src={logo}
              alt="Pacific Products & Solutions"
              className={`object-contain rounded-xl bg-white/5 border border-white/10 shrink-0 ${
                isCollapsed ? 'h-10 w-10 p-1 mx-auto' : 'h-10 w-auto p-1.5'
              }`}
            />
            {!isCollapsed && (
              <div className="truncate min-w-0">
                <p className="text-xs font-black tracking-wider text-white truncate">PACIFIC CUBICLES</p>
                <span className={`inline-flex items-center px-1.5 py-0.5 mt-0.5 rounded text-[9px] font-bold tracking-wider ${roleInfo.badgeClass}`}>
                  {roleInfo.name}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-gray-400 hover:text-white hover:bg-white/5"
            aria-label="Close Menu"
            title="Close Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Search Filter (Expanded only) */}
        {!isCollapsed && (
          <div className="px-3 pt-3 pb-1 shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jump to module..."
                aria-label="Search navigation modules"
                className="w-full pl-8 pr-8 py-2 text-xs rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#7FB706]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <nav
          className={`flex-1 overflow-y-auto overscroll-contain no-scrollbar ${
            isCollapsed ? 'px-2 py-2 space-y-2' : 'p-3 space-y-3'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {visibleSections.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">No matching modules.</p>
          ) : (
            visibleSections.map((section) => {
              const isExpanded = Boolean(normalizedQuery) || Boolean(openSections[section.id]);

              return (
                <div key={section.id}>
                  {isCollapsed ? (
                    <div className="my-1.5 mx-1 border-t border-white/10" />
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest ${
                          section.accent ? 'text-[#7FB706]' : 'text-gray-400'
                        }`}
                      >
                        {section.label}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-150 ${
                          isExpanded ? 'rotate-0' : '-rotate-90'
                        }`}
                      />
                    </button>
                  )}

                  {(isCollapsed || isExpanded) && (
                    <div className="space-y-0.5 mt-1">
                      {section.items.map((item) => {
                        const active = isActive(item.path);
                        return (
                          <Link
                            key={`${section.id}-${item.path}`}
                            to={item.path}
                            onClick={onClose}
                            title={isCollapsed ? (item.step ? `${item.step} ${item.name}` : item.name) : undefined}
                            className={`flex items-center rounded-xl text-xs font-semibold transition-colors ${
                              isCollapsed
                                ? 'justify-center p-2 min-h-[42px] w-full'
                                : 'gap-2.5 px-3 py-2 min-h-[42px]'
                            } ${
                              active
                                ? 'bg-[#7FB706]/10 text-[#7FB706] border border-[#7FB706]/25'
                                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                            }`}
                          >
                            {!isCollapsed && item.step && (
                              <span
                                className={`shrink-0 text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-md border ${
                                  active
                                    ? 'bg-[#7FB706]/20 border-[#7FB706]/40 text-[#7FB706]'
                                    : 'bg-white/5 border-white/10 text-gray-500'
                                }`}
                              >
                                {item.step}
                              </span>
                            )}
                            <item.icon
                              className={`w-4 h-4 shrink-0 ${active ? 'text-[#7FB706]' : 'text-gray-400'}`}
                            />
                            {!isCollapsed && (
                              <span className={`truncate ${active ? 'text-[#7FB706]' : 'text-gray-300'}`}>
                                {item.name}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>

        {/* PWA Install Footer */}
        {!isInstalled && onInstallApp && (
          <div className="p-3 border-t border-white/5 shrink-0 bg-[#07061d]">
            <button
              type="button"
              onClick={onInstallApp}
              title="Install Pacific Admin as an app"
              className={`w-full flex items-center rounded-xl bg-[#7FB706]/15 hover:bg-[#7FB706]/25 border border-[#7FB706]/30 text-[#7FB706] text-xs font-bold transition-colors cursor-pointer min-h-[44px] ${
                isCollapsed ? 'justify-center p-2.5' : 'gap-2.5 px-3 py-2'
              }`}
            >
              <Download className="w-4 h-4 shrink-0" />
              {!isCollapsed && (
                <div className="text-left truncate">
                  <p className="text-white text-xs font-bold leading-tight">Install Mobile App</p>
                  <p className="text-[10px] text-gray-400 font-normal leading-tight">Add to Home Screen</p>
                </div>
              )}
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
