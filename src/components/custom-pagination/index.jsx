import React from 'react';
import { Pagination } from 'react-bootstrap';

const CustomPaginationItem = ({ label, active, onClick, disabled }) => (
  <Pagination.Item key={label} active={active} onClick={onClick} disabled={disabled}>
    <span dangerouslySetInnerHTML={{ __html: label }}></span>
  </Pagination.Item>
);

const CustomPagination = ({ data, handleChangePage, all_dashboard, disabled }) => {
  const renderPaginationItems = () => {
    return data?.links && data?.links?.length > 0 && data?.links?.map((ele, i) => {
      if (ele?.label.includes('Previous')) {
        let url = data?.prev_page_url && new URL(data?.prev_page_url) || data?.first_page_url && new URL(data?.first_page_url);
        let params = data?.prev_page_url && new URLSearchParams(url?.search) || data?.first_page_url && new URLSearchParams(url?.search);
        return (
          data?.prev_page_url &&
          <CustomPaginationItem
            key={i}
            label={ele?.label}
            active={ele?.active}
            disabled={all_dashboard ? disabled : ''}
            onClick={() => handleChangePage(params.get('page'))}
          />
        )
      } else if (ele?.label.includes('Next')) {
        let url = data?.next_page_url && new URL(data?.next_page_url) || data?.last_page_url && new URL(data?.last_page_url);
        let params = data?.next_page_url && new URLSearchParams(url?.search) || data?.last_page_url && new URLSearchParams(url?.search);
        return (
          data?.next_page_url &&
          <CustomPaginationItem
            key={i}
            label={ele?.label}
            active={ele?.active}
            disabled={all_dashboard ? disabled : ''}
            onClick={() => handleChangePage(params.get('page'))}
          />
        )
      }
      else {
        return (
          <CustomPaginationItem
            key={i}
            label={ele?.label}
            active={ele?.active}
            disabled={all_dashboard ? disabled : ''}
            onClick={() => handleChangePage(ele?.label)}
          />
        );
      }
    });
  };

  return (
    <Pagination className='m-0'>
      {data?.prev_page_url && (
        <Pagination.First onClick={() => handleChangePage('1')} disabled={all_dashboard ? disabled : ''} />
      )}
      {renderPaginationItems()}
      {data?.next_page_url && (
        <Pagination.Last onClick={() => handleChangePage(data?.last_page)} disabled={all_dashboard ? disabled : ''} />
      )}
    </Pagination>
  );
};

export default CustomPagination