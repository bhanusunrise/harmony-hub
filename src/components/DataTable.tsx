import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ReactNode } from "react";
import Loader from "@/components/Loader";

export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  className?: string;

  /*
    Enables sorting for this column.
    If true, header becomes clickable.
  */
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;

  /*
    Sorting controls (controlled from parent)
  */
  onSort?: (column: string) => void;
  sortBy?: string;
  sortDir?: "asc" | "desc";
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  onRowClick,
  onSort,
  sortBy,
  sortDir,
}: DataTableProps<T>) {
  const isLoading = data.length === 0;

  /*
    Render sort indicator for active column
  */
  const renderSortIndicator = (colKey: string) => {
    if (sortBy !== colKey) return null;

    return (
      <span className="ml-1 text-xs">
        {sortDir === "asc" ? "▲" : "▼"}
      </span>
    );
  };

  return (
    <div
      className="rounded-lg border bg-card shadow-card overflow-hidden animate-reveal-up"
      style={{ animationDelay: "100ms" }}
    >
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            {columns.map((col) => {
              const isSortable = col.sortable && onSort;

              return (
                <TableHead
                  key={col.key}
                  className={`${col.className} ${
                    isSortable ? "cursor-pointer select-none" : ""
                  }`}
                  onClick={() => {
                    if (isSortable) {
                      onSort(col.key);
                    }
                  }}
                >
                  <div className="flex items-center">
                    {col.header}
                    {col.sortable && renderSortIndicator(col.key)}
                  </div>
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-10">
                <div className="flex items-center justify-center w-full">
                  <Loader />
                </div>
              </TableCell>
            </TableRow>
          ) : (
            data.map((item, i) => (
              <TableRow
                key={i}
                className={onRowClick ? "cursor-pointer" : ""}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <TableCell key={col.key} className={col.className}>
                    {col.render ? col.render(item) : item[col.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}