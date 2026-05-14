import { DOTS, usePagination } from "./common-hook";

const CustomTablePagination = (props) => {
  const { onPageChange, totalCount, siblingCount = 1, currentPage, pageSize, disabled } = props;

  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });


  const onNext = () => {
    if (!disabled) onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    if (!disabled) onPageChange(currentPage - 1);
  };

  const lastPage = paginationRange[paginationRange.length - 1];

  return (
    <div className='custom-table-pagination'>
      <ul className="pagination m-0">
        {/* Previous Button */}
        <li
          className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
          onClick={currentPage > 1 ? onPrevious : null}
        >
          <span className="page-link">
            <i className="ri-arrow-left-s-line"></i>
          </span>
        </li>

        {/* Page Numbers */}
        {paginationRange?.map((pageNumber, i) => (
          pageNumber === DOTS ? (
            <li key={i} className="page-item dots">
              <span className="page-link">
                <i className="ri-more-line"></i>
              </span>
            </li>
          ) : (
            <li
              key={i}
              className={`page-item ${disabled ? 'disabled' : pageNumber === currentPage ? 'active' : ''}`}
              onClick={!disabled ? () => onPageChange(pageNumber) : null}
            >
              <span className="page-link">{pageNumber}</span>
            </li>
          )
        ))}

        {/* Next Button */}
        <li
          className={`page-item ${disabled || currentPage === lastPage || totalCount === 0 ? 'disabled' : ''}`}
          onClick={currentPage < lastPage ? onNext : null}
        >
          <span className="page-link">
            <i className="ri-arrow-right-s-line"></i>
          </span>
        </li>
      </ul>

    </div>
  );
}

export default CustomTablePagination