// components/common/result-pagination.tsx
import React, { useMemo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

type Props = {
  page: number;
  limit: number;
  totalResults: number;
  onPageChange: (page: number) => void;
};

const ResultPagination = ({
  page,
  limit,
  totalResults,
  onPageChange,
}: Props) => {
  const totalPages = Math.ceil(totalResults / limit);

  const visiblePages = useMemo(() => {
    const windowSize = 4;
    const half = Math.floor(windowSize / 2);

    let start = Math.max(1, page - half);
    const end = Math.min(totalPages, start + windowSize - 1);

    if (end - start < windowSize - 1) {
      start = Math.max(1, end - windowSize + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [page, totalPages]);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem
          className={cn(page === 1 && "pointer-events-none opacity-50")}
          onClick={() => page !== 1 && onPageChange(page - 1)}
        >
          <PaginationPrevious href="#" />
        </PaginationItem>

        {visiblePages[0] > 1 && (
          <>
            <PaginationItem onClick={() => onPageChange(1)}>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          </>
        )}

        {visiblePages.map((p) => (
          <PaginationItem key={p} onClick={() => onPageChange(p)}>
            <PaginationLink
              href="#"
              className={cn(
                p === page &&
                  "text-primary border-b-2 border-primary rounded-none"
              )}
            >
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}

        {visiblePages[visiblePages.length - 1] < totalPages && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem onClick={() => onPageChange(totalPages)}>
              <PaginationLink href="#">{totalPages}</PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem
          className={cn(
            page === totalPages && "pointer-events-none opacity-50"
          )}
          onClick={() => page !== totalPages && onPageChange(page + 1)}
        >
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default ResultPagination;
