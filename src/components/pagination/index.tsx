import {
  Pagination,
  PaginationContent,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

type PaginationProps = {
  page?: number
  limit?: number // Changed from perPage to match API
  totalPages?: number // Changed from totalPage to match API
  setPage?: (page: number) => void
  setLimit?: (limit: number) => void // Changed from setPerPage
}

const PER_PAGE_OPTIONS = [5, 10, 15, 20]

export default function PaginationComponent({
  page = 1,
  limit = 10,
  totalPages = 1,
  setPage,
  setLimit,
}: Readonly<PaginationProps>) {
  // Derive hasNextPage and hasPrevPage from the data
  const hasNextPage = page < totalPages
  const hasPrevPage = page > 1

  return (
    <div className='flex items-center justify-between gap-2'>
      <div>
        <select
          className='rounded-md border border-gray-300 px-2 py-1.5'
          value={limit}
          onChange={(e) => {
            const newLimit = parseInt(e.target.value)
            setLimit?.(newLimit)
            // Reset to page 1 when changing limit to avoid invalid page numbers
            setPage?.(1)
          }}
        >
          {PER_PAGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option} per page
            </option>
          ))}
        </select>
      </div>

      <Pagination>
        <PaginationPrevious
          className={`cursor-pointer ${!hasPrevPage ? 'cursor-not-allowed opacity-50' : ''}`}
          onClick={() => {
            if (!hasPrevPage || !setPage) return
            setPage(page - 1)
          }}
        >
          Previous
        </PaginationPrevious>

        <PaginationContent>
          Page {page} of {totalPages}
        </PaginationContent>

        <PaginationNext
          className={`cursor-pointer ${!hasNextPage ? 'cursor-not-allowed opacity-50' : ''}`}
          onClick={() => {
            if (!hasNextPage || !setPage) return
            setPage(page + 1)
          }}
        >
          Next
        </PaginationNext>
      </Pagination>
    </div>
  )
}
