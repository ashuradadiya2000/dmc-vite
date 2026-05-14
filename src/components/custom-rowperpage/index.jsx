import React, { useEffect } from 'react';

const RowPerPageSelect = ({ value, onChange, tableName }) => {

  useEffect(() => {
    const storedValue = localStorage.getItem(`page_${tableName}`);
    if (storedValue && storedValue !== value) {
      onChange(storedValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;
    onChange(selectedValue);
    localStorage.setItem(`page_${tableName}`, selectedValue);
  };

  return (
    <div className='show-pagination-block'>
      <select className="form-control form-select" value={value} onChange={handleSelectChange}>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="50">50</option>
        <option value="100">100</option>
        <option value="0">Show All</option>
      </select>
    </div>
  );
};
export default RowPerPageSelect;

