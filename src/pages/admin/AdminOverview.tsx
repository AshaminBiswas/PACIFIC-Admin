import { Link } from 'react-router-dom';
import {
  Package,
  FileText,
  Lightbulb,
  MonitorPlay,
  LayoutTemplate,
  FileDown,
  MessageSquare,
  Star,
  HelpCircle,
  Users,
  Receipt,
  MapPin,
  BarChart3,
  Plus,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { useOverviewStatsQuery } from '../../hooks/queries/useDashboardQuery';

interface OverviewKpiCard {
  label: string;
  value: number;
  sub: string;
  to: string;
  icon: typeof Users;
  accent: string;
  bg: string;
  border: string;
}

interface CmsTile {
  label: string;
  to: string;
  icon: typeof Package;
  color: string;
  bg: string;
  countKey?: string;
  badgeText?: string;
}

const CMS_TILES: CmsTile[] = [
  { label: 'Products & Models', to: '/admin/dashboard/products', icon: Package, color: 'text-[#7FB706]', bg: 'bg-[#7FB706]/10', countKey: 'products' },
  { label: 'Blogs & Articles', to: '/admin/dashboard/blogs', icon: FileText, color: 'text-sky-400', bg: 'bg-sky-500/10', countKey: 'blogs' },
  { label: 'Solutions CMS', to: '/admin/dashboard/solutions', icon: Lightbulb, color: 'text-amber-400', bg: 'bg-amber-500/10', countKey: 'solutions' },
  { label: 'Hero Sliders', to: '/admin/dashboard/hero', icon: MonitorPlay, color: 'text-cyan-400', bg: 'bg-cyan-500/10', countKey: 'hero_images' },
  { label: 'Page Banners', to: '/admin/dashboard/page-banners', icon: LayoutTemplate, color: 'text-indigo-400', bg: 'bg-indigo-500/10', countKey: 'page_banners' },
  { label: 'Location Pages', to: '/admin/dashboard/locations', icon: MapPin, color: 'text-teal-400', bg: 'bg-teal-500/10', badgeText: 'SEO' },
  { label: 'PDF Catalogs', to: '/admin/dashboard/catalogs', icon: FileDown, color: 'text-orange-400', bg: 'bg-orange-500/10', countKey: 'catalogs' },
  { label: 'Contact Queries', to: '/admin/dashboard/contact-queries', icon: MessageSquare, color: 'text-emerald-400', bg: 'bg-emerald-500/10', countKey: 'contact_queries' },
  { label: 'Testimonials', to: '/admin/dashboard/feedback', icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-500/10', countKey: 'feedback' },
  { label: 'FAQs', to: '/admin/dashboard/faq', icon: HelpCircle, color: 'text-pink-400', bg: 'bg-pink-500/10', countKey: 'faqs' },
];

export default function AdminOverview() {
  const { data, isLoading: loading, isFetching, refetch } = useOverviewStatsQuery();
  const counts = data?.counts || {};
  const erpStats = data?.erpStats || {
    customers: 0,
    quotations: 0,
    proformaInvoices: 0,
    orders: 0,
    invoices: 0,
  };

  const erpCards: OverviewKpiCard[] = [
    {
      label: 'B2B Customers',
      value: erpStats.customers,
      sub: 'Active directory & ledger',
      to: '/admin/dashboard/customers',
      icon: Users,
      accent: 'text-sky-400',
      bg: 'bg-sky-500/10',
      border: 'hover:border-sky-500/30',
    },
    {
      label: 'Sales Quotations',
      value: erpStats.quotations,
      sub: 'Proposals & follow-ups',
      to: '/admin/dashboard/sales-quotations',
      icon: FileText,
      accent: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'hover:border-amber-500/30',
    },
    {
      label: 'Proforma Invoices',
      value: erpStats.proformaInvoices,
      sub: 'Advance & approval stage',
      to: '/admin/dashboard/proforma-invoices',
      icon: Receipt,
      accent: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'hover:border-purple-500/30',
    },
    {
      label: 'Invoices & Dues',
      value: erpStats.invoices,
      sub: 'Tax bills & collections',
      to: '/admin/dashboard/invoices',
      icon: Receipt,
      accent: 'text-[#7FB706]',
      bg: 'bg-[#7FB706]/10',
      border: 'hover:border-[#7FB706]/30',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Compact Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Dashboard Overview</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Operations metrics and website content at a glance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/dashboard/sales-quotations/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#7FB706] hover:bg-[#6ca305] text-[#030213] font-bold text-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>New Quotation</span>
          </Link>
          <Link
            to="/admin/dashboard/proforma-invoices/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs transition-colors"
          >
            <Plus className="w-4 h-4 text-[#7FB706]" />
            <span>New PI</span>
          </Link>
          <Link
            to="/admin/dashboard/analytics"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-semibold text-xs transition-colors"
          >
            <BarChart3 className="w-4 h-4 text-sky-400" />
            <span>Analytics</span>
          </Link>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            title="Refresh overview metrics"
            aria-label="Refresh overview metrics"
            className="inline-flex items-center justify-center p-2.5 min-h-[42px] min-w-[42px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin text-[#7FB706]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Band 1: Enterprise Operations */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Enterprise Operations
          </h2>
          <Link
            to="/admin/dashboard/analytics"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7FB706] hover:underline"
          >
            <span>Open Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {erpCards.map((card) => (
            <Link
              key={card.label}
              to={card.to}
              className={`bg-white/[0.04] border border-white/10 ${card.border} rounded-2xl p-4 sm:p-5 transition-all hover:bg-white/[0.06] group`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className={`w-9 h-9 rounded-xl ${card.bg} ${card.accent} flex items-center justify-center shrink-0`}>
                  <card.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {loading ? '—' : card.value}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#7FB706] transition-colors truncate">
                {card.label}
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5 truncate">{card.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Band 2: Website CMS */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Website CMS
          </h2>
          <span className="text-[11px] text-gray-500">Live public site content</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CMS_TILES.map((tile) => {
            const countValue = tile.countKey ? counts[tile.countKey] ?? 0 : null;
            return (
              <Link
                key={tile.to}
                to={tile.to}
                className="flex items-center justify-between gap-3 p-3.5 sm:p-4 min-h-[60px] rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 transition-all group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-lg ${tile.bg} ${tile.color} flex items-center justify-center shrink-0`}>
                    <tile.icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-gray-200 group-hover:text-white truncate">
                    {tile.label}
                  </span>
                </div>
                {tile.badgeText ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-gray-400 shrink-0">
                    {tile.badgeText}
                  </span>
                ) : (
                  <span className="text-sm font-bold text-white tabular-nums shrink-0">
                    {loading ? '—' : countValue}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
