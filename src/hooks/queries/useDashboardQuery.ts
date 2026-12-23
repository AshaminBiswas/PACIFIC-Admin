import { useQuery } from '@tanstack/react-query';
import { dashboardApi, crmApi } from '../../api/services';
import { supabase } from '../../lib/supabase';
import { queryKeys } from '../../lib/queryClient';

export interface DashboardOverviewStats {
  counts: Record<string, number>;
  erpStats: {
    customers: number;
    quotations: number;
    proformaInvoices: number;
    orders: number;
    invoices: number;
  };
}

export function useOverviewStatsQuery() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats(),
    queryFn: async (): Promise<DashboardOverviewStats> => {
      const counts: Record<string, number> = {
        products: 0,
        blogs: 0,
        solutions: 0,
        hero_images: 0,
        page_banners: 0,
        catalogs: 0,
        contact_queries: 0,
        feedback: 0,
        faqs: 0,
      };

      // 1. Fetch ERP + CMS stats from backend in a single request
      let erpStats = { customers: 0, quotations: 0, proformaInvoices: 0, orders: 0, invoices: 0 };
      let hasBackendCmsCounts = false;
      try {
        const statsRes = await dashboardApi.getStats();
        const statsPayload = statsRes.data?.data;
        const statsData = statsPayload?.overview;

        let customerCount = statsData?.totalCustomers;
        if (customerCount === undefined) {
          try {
            const crmRes = await crmApi.listCustomers({ limit: 1 });
            customerCount = crmRes.data?.data?.total || 0;
          } catch {
            customerCount = 0;
          }
        }

        erpStats = {
          customers: customerCount || 0,
          quotations: statsData?.totalSalesQuotations || statsData?.totalQuotations || 0,
          proformaInvoices: statsData?.totalProformaInvoices || 0,
          orders: statsData?.totalProjects || 0,
          invoices: statsData?.totalInvoices || 0,
        };

        if (statsPayload?.cmsCounts) {
          Object.assign(counts, statsPayload.cmsCounts);
          hasBackendCmsCounts = true;
        }
      } catch (err) {
        console.warn('[useOverviewStatsQuery] ERP stats fetch warning:', err);
      }

      // 2. Fallback to Supabase REST counts only if backend didn't provide cmsCounts
      if (!hasBackendCmsCounts) {
        const tables = [
          { key: 'products', table: 'products' },
          { key: 'blogs', table: 'blogs' },
          { key: 'solutions', table: 'solutions' },
          { key: 'hero_images', table: 'hero_images' },
          { key: 'page_banners', table: 'page_banners' },
          { key: 'catalogs', table: 'catalogs' },
          { key: 'contact_queries', table: 'leads' },
          { key: 'feedback', table: 'testimonials' },
          { key: 'faqs', table: 'faqs' },
        ];

        try {
          const results = await Promise.all(
            tables.map(async (t) => {
              try {
                const r = await supabase.from(t.table).select('id', { count: 'exact', head: true });
                return { key: t.key, count: r.count || 0 };
              } catch {
                return { key: t.key, count: 0 };
              }
            })
          );

          results.forEach((r: { key: string; count: number }) => {
            counts[r.key] = r.count;
          });
        } catch (err) {
          console.warn('[useOverviewStatsQuery] CMS counts fetch warning:', err);
        }
      }

      return { counts, erpStats };
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 15,
    retry: 1,
  });
}
