import React from "react";
import { Skeleton } from "./Skeleton";

export interface TableColumn<T> {
  header: React.ReactNode;
  render: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  isLoading?: boolean;
  emptyState?: React.ReactNode;
  keyExtractor?: (item: T, index: number) => string | number;
  className?: string;
  rowClassName?: string;
}

export function Table<T>({
  data,
  columns,
  isLoading = false,
  emptyState,
  keyExtractor,
  className = "",
  rowClassName = "",
}: TableProps<T>) {
  const defaultKeyExtractor = (_item: T, index: number) => index;
  const extractKey = keyExtractor || defaultKeyExtractor;

  return (
    <div
      className={`w-full overflow-x-auto rounded-2xl border border-secondary-100/60 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] ${className}`}
    >
      <table className="w-full text-left border-collapse font-sans text-sm">
        <thead>
          <tr className="border-b border-secondary-100/40 bg-secondary-50/30">
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`py-3.5 px-5 text-[10px] font-black text-secondary-400 uppercase tracking-[0.15em] ${col.className || ""}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary-100/30">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr
                key={`skeleton-row-${rIdx}`}
                className="hover:bg-secondary-50/30 transition-colors"
              >
                {columns.map((col, cIdx) => (
                  <td key={`skeleton-cell-${cIdx}`} className="py-4 px-5">
                    <Skeleton className="h-4 w-full max-w-30" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-12 px-5 text-center">
                {emptyState || (
                  <div className="flex flex-col items-center justify-center text-secondary-400 gap-1.5">
                    <p className="text-sm font-medium">No results found</p>
                    <p className="text-xs">
                      Try adjusting your filters or search query.
                    </p>
                  </div>
                )}
              </td>
            </tr>
          ) : (
            data.map((item, rIdx) => (
              <tr
                key={extractKey(item, rIdx)}
                className={`hover:bg-secondary-50/40 transition-colors ${rowClassName}`}
              >
                {columns.map((col, cIdx) => (
                  <td
                    key={`cell-${rIdx}-${cIdx}`}
                    className={`py-3.5 px-5 text-secondary-700 font-sans align-middle ${col.className || ""}`}
                  >
                    {col.render(item, rIdx)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
