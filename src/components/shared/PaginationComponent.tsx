import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
type PaginationComponentProps = {
  totalRows: number;
  pageIndex: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export function PaginationComponent({
  totalRows,
  pageIndex = 0,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
}: PaginationComponentProps) {
  const totalPages = totalRows ? Math.ceil(totalRows / pageSize) : 1;

  const visiblePages = 3;
  const startPage = Math.max(
    1,
    Math.min(
      pageIndex - Math.floor(visiblePages / 2),
      totalPages - visiblePages
    )
  );
  const pageNumbers = Array.from(
    { length: Math.min(visiblePages, totalPages) },
    (_, i) => startPage + i
  );

  return (
    <>
      <div className="flex items-center justify-between p-4 flex-wrap gap-2">
        {/* Row info */}
        <div className="text-muted-foreground text-sm">
          Showing {pageIndex} of {totalRows} pages
        </div>

        {/* Pagination */}
        <div className="flex w-max items-center space-x-1">
          {/* PageSize selector */}
          <div className="flex items-center space-x-2">
            <p className="text-sm w-max text-muted-foreground">
              Anime per page:
            </p>
            <Select
              value={pageSize.toString()}
              onValueChange={(value) => onPageSizeChange?.(parseInt(value))}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 50, 100].map((size) => (
                  <SelectItem key={size} value={size.toString()}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Pagination>
            <PaginationContent>
              {/* Prev */}
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (pageIndex > 1) onPageChange?.(pageIndex - 1);
                  }}
                  className={
                    pageIndex === 1 ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>

              {/* Page Numbers */}
              {pageNumbers.map((num) => (
                <PaginationItem key={num}>
                  <PaginationLink
                    href="#"
                    isActive={num === pageIndex}
                    onClick={(e) => {
                      e.preventDefault();
                      onPageChange?.(num);
                    }}>
                    {num}
                  </PaginationLink>
                </PaginationItem>
              ))}
              {totalPages > pageNumbers[pageNumbers.length - 1] + 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              {/* Next */}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (pageIndex + 1 < totalPages)
                      onPageChange?.(pageIndex + 1);
                  }}
                  className={
                    pageIndex + 1 >= totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </>
  );
}
