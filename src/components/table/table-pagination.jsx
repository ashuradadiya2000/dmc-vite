import { useEffect, useState } from 'react';
import paginationFactory from 'react-bootstrap-table2-paginator';

const TablePagination = (initialData, tableId, pageNo) => {
  const [data, setData] = useState(initialData);
  const [parPage, setParPage] = useState(pageNo);
  const [showpage, setShowpage] = useState(() => {
    const storedPage = localStorage.getItem(`page_${tableId}`);
    return storedPage ? Number(storedPage) : pageNo;
  });

  useEffect(() => {
    if (initialData?.length > 10) {
      localStorage.setItem(`page_${tableId}`, showpage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showpage, tableId]);

  const pagination = paginationFactory({
    sizePerPage: showpage,
    sizePerPageList: [
      { text: '10', value: 10 },
      { text: '20', value: 20 },
      { text: '50', value: 50 },
      { text: '100', value: 100 },
      { text: 'Show All', value: initialData?.length },
    ],
    onSizePerPageChange: function (page) {
      setShowpage(page);
    },
  });

  return { data, setData, pagination, showpage, setShowpage, parPage, setParPage };
};

export default TablePagination;
