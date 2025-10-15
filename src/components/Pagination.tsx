type Props = {
  page: number; // halaman saat ini (1-based)
  totalPages: number; // total halaman
  onPageChange: (p: number) => void;
};

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="border rounded px-3 py-1 disabled:opacity-50"
      >
        Prev
      </button>
      <span className="text-sm">
        {page} / {totalPages}
      </span>
      <button
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="border rounded px-3 py-1 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
