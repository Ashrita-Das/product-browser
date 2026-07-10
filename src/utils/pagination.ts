export function getTotalPages(itemCount: number, pageSize: number) {
  return Math.max(1, Math.ceil(itemCount / pageSize))
}

export function clampPage(requestedPage: number, totalPages: number) {
  if (!Number.isInteger(requestedPage)) return 1
  return Math.min(Math.max(requestedPage, 1), totalPages)
}

export function paginateItems<T>(items: T[], currentPage: number, pageSize: number) {
  const start = (currentPage - 1) * pageSize
  return items.slice(start, start + pageSize)
}
