import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  Edit2,
  History,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { BoardInventoryItem } from '../../types/admin';

interface BoardStockMobileCardsProps {
  items: BoardInventoryItem[];
  loading: boolean;
  loadingText?: string;
  emptyText?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  onSelectInward: (item: BoardInventoryItem) => void;
  onSelectIssue: (item: BoardInventoryItem) => void;
  onOpenLedger?: (item: BoardInventoryItem) => void;
  onDelete: (id: string, label: string) => void;
}

/** Shared mobile card view for board, locker, UMP, and store inventory tables. */
export default function BoardStockMobileCards({
  items,
  loading,
  loadingText = 'Loading inventory records...',
  emptyText = 'No SKUs found.',
  emptyActionLabel,
  onEmptyAction,
  onSelectInward,
  onSelectIssue,
  onOpenLedger,
  onDelete,
}: BoardStockMobileCardsProps) {
  if (loading) {
    return (
      <div className="md:hidden py-12 text-center text-gray-400 text-xs">
        <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-[#7FB706]" />
        {loadingText}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="md:hidden py-12 px-4 text-center text-gray-400 text-xs space-y-2">
        <p className="font-semibold text-gray-300">{emptyText}</p>
        {emptyActionLabel && onEmptyAction && (
          <button
            type="button"
            onClick={onEmptyAction}
            className="mt-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#7FB706] hover:bg-[#6ca305] text-[#030213] font-bold text-xs transition"
          >
            {emptyActionLabel}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="md:hidden divide-y divide-white/10">
      {items.map((b) => {
        const currStock = Number(b.currentStock);
        const reorder = Number(b.reorderLevel);
        const isOut = currStock === 0;
        const isLow = currStock > 0 && currStock <= reorder;

        return (
          <div key={b.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-white text-sm tracking-wide">{b.designNo}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border ${
                      (b.warehouse || 'DELHI').toUpperCase() === 'KOLKATA'
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        : 'bg-sky-500/10 text-sky-300 border-sky-500/30'
                    }`}
                  >
                    {(b.warehouse || 'DELHI').toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-gray-400 truncate mt-0.5">
                  {b.designName || b.itemCode}
                </p>
                {(b.size || b.thickness || b.boardType) && (
                  <p className="text-[11px] text-gray-400 mt-1">
                    {[b.size, b.thickness, b.boardType].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              <div className="text-right shrink-0">
                <span
                  className={`font-mono text-lg font-black ${
                    isOut ? 'text-rose-400' : isLow ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                >
                  {currStock}
                </span>
                <p className="text-[10px] text-gray-500">Closing</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center bg-white/[0.03] rounded-xl p-2 text-[11px]">
              <div>
                <p className="text-gray-500 text-[10px]">Opening</p>
                <p className="font-mono text-gray-200 font-semibold">{b.openingStock ?? 0}</p>
              </div>
              <div>
                <p className="text-gray-500 text-[10px]">Reorder</p>
                <p className="font-mono text-amber-300 font-semibold">{reorder}</p>
              </div>
              <div>
                <p className="text-gray-500 text-[10px]">Issued</p>
                <p className="font-mono text-sky-300 font-semibold">{b.totalIssued ?? 0}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              <Link
                to={`/admin/dashboard/inventory/boards/${b.id}/edit`}
                className="min-h-[40px] min-w-[40px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </Link>
              <button
                type="button"
                onClick={() => onSelectInward(b)}
                className="min-h-[40px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold"
              >
                <ArrowDownRight className="w-3.5 h-3.5" />
                <span>In</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectIssue(b)}
                className="min-h-[40px] px-2.5 inline-flex items-center justify-center gap-1 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Issue</span>
              </button>
              {onOpenLedger && (
                <button
                  type="button"
                  onClick={() => onOpenLedger(b)}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl bg-white/5 text-sky-400 border border-white/10"
                  title="History"
                  aria-label="History"
                >
                  <History className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onDelete(b.id, b.designNo)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20"
                title="Delete"
                aria-label="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
