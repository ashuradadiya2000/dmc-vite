import React from 'react';
import { Pagination } from 'react-bootstrap';

const CustomPaginationItem = ({ label, active, onClick }) => (
  <Pagination.Item active={active} onClick={onClick}>
    <span dangerouslySetInnerHTML={{ __html: label }}></span>
  </Pagination.Item>
);

const LinkedinPagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  const renderPaginationItems = () => {
    const items = [];
    
    if (currentPage !== 1) {
      items.push(
        <CustomPaginationItem
          label="&laquo;"
          active={false}
          onClick={() => onPageChange(1)}
          key="first"
        />
      );

      items.push(
        <CustomPaginationItem
          label="&lsaquo;"
          active={false}
          onClick={() => onPageChange(currentPage - 1)}
          key="prev"
        />
      );
    }

    if (currentPage > 2) {
      items.push(
        <CustomPaginationItem
          label="1"
          active={false}
          onClick={() => onPageChange(1)}
          key="1"
        />
      );
      
      if (currentPage > 3) {
        items.push(<Pagination.Ellipsis key="ellipsis-start" />);
      }
    }

    pageNumbers.forEach((number) => {
      if (
        number >= currentPage - 1 && 
        number <= currentPage + 1
      ) {
        items.push(
          <CustomPaginationItem
            label={number.toString()}
            active={number === currentPage}
            onClick={() => onPageChange(number)}
            key={number}
          />
        );
      }
    });

    if (currentPage < totalPages - 1) {
      if (currentPage < totalPages - 2) {
        items.push(<Pagination.Ellipsis key="ellipsis-end" />);
      }

      items.push(
        <CustomPaginationItem
          label={totalPages.toString()}
          active={false}
          onClick={() => onPageChange(totalPages)}
          key={totalPages}
        />
      );
    }

    if (currentPage !== totalPages) {
      items.push(
        <CustomPaginationItem
          label="&rsaquo;"
          active={false}
          onClick={() => onPageChange(currentPage + 1)}
          key="next"
        />
      );

      items.push(
        <CustomPaginationItem
          label="&raquo;"
          active={false}
          onClick={() => onPageChange(totalPages)}
          key="last"
        />
      );
    }

    return items;
  };

  return <Pagination className='m-0'>{renderPaginationItems()}</Pagination>;
};

export default LinkedinPagination;


