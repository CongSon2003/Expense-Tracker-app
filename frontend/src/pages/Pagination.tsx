import { cn } from "@/assets/dummyStyles";

const RANGE = 2;

export default function AutoPagination({
  page,
  pageSize,
  onPageChange,
}: {
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  let dotAfter = false;
  let dotBefore = false;

  const renderDotBefore = (index: number) => {
    if (!dotBefore) {
      dotBefore = true;
      return (
        <span key={index} className="px-2 text-gray-400">
          ...
        </span>
      );
    }
    return null;
  };

  const renderDotAfter = (index: number) => {
    if (!dotAfter) {
      // eslint-disable-next-line react-hooks/immutability
      dotAfter = true;
      return (
        <span key={index} className="px-2 text-gray-400">
          ...
        </span>
      );
    }
    return null;
  };

  const renderPagination = () => {
    return Array(pageSize)
      .fill(0)
      .map((_, index) => {
        const pageNumber = index + 1;

        if (
          pageNumber < pageSize - RANGE + 1 &&
          page <= RANGE * 2 + 1 &&
          pageNumber > page + RANGE
        ) {
          return renderDotAfter(index);
        } else if (page > RANGE * 2 + 1 && page < pageSize - RANGE * 2) {
          if (pageNumber > RANGE && pageNumber < page - RANGE) {
            return renderDotBefore(index);
          } else if (
            pageNumber < pageSize - RANGE + 1 &&
            pageNumber > page + RANGE
          ) {
            return renderDotAfter(index);
          }
        } else if (
          pageNumber > RANGE &&
          page >= pageSize - RANGE * 2 &&
          pageNumber < page - RANGE
        ) {
          return renderDotBefore(index);
        }

        return (
          <button
            key={index}
            onClick={() => onPageChange(pageNumber)}
            className={cn(
              "px-3 py-1 rounded-md text-sm transition",
              pageNumber === page
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100 border",
            )}
          >
            {pageNumber}
          </button>
        );
      });
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {/* Previous */}
      <button
        onClick={() => page > 1 && onPageChange(page - 1)}
        disabled={page === 1}
        className={cn(
          "px-3 py-1 rounded-md border text-sm",
          page === 1 ? "cursor-not-allowed text-gray-400" : "hover:bg-gray-100",
        )}
      >
        ←
      </button>

      {/* Pages */}
      <div className="flex items-center gap-1">{renderPagination()}</div>

      {/* Next */}
      <button
        onClick={() => page < pageSize && onPageChange(page + 1)}
        disabled={page >= pageSize}
        className={cn(
          "px-3 py-1 rounded-md border text-sm",
          page >= pageSize
            ? "cursor-not-allowed text-gray-400"
            : "hover:bg-gray-100",
        )}
      >
        →
      </button>
    </div>
  );
}
