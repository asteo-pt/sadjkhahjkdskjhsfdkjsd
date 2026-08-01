export function Pagination({ page = 1, total = 1 }: { page?: number; total?: number }) { return <nav aria-label="페이지 이동" className="mt-6 text-sm">{page} / {total}</nav>; }
