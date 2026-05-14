import React, { useEffect, useState } from 'react';
import { Form } from 'react-bootstrap';
import { isArrayValid } from '../../helper';

const CustomToggleList = ({ tableId, columns = [], onColumnToggle, initialHiddenColumns = [] }) => {
  const [errorText, setErrorText] = useState('');
  const [toggles, setToggles] = useState(() => {
    // Load from localStorage
    const storedToggles = JSON.parse(localStorage.getItem(`${tableId}`)) || {};

    // Default: true = hidden, false = visible
    const initialToggles = columns?.reduce((acc, column) => {
      acc[column.dataField] = initialHiddenColumns?.includes(column?.dataField);
      return acc;
    }, {});

    // Merge stored preferences with defaults
    return { ...initialToggles, ...storedToggles };
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem(`${tableId}`, JSON.stringify(toggles));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggles, tableId]);

  const handleToggle = (dataField) => {
    // Prevent all columns from being hidden
    const visibleCount = Object.values(toggles).filter((hidden) => !hidden).length;
    if (!toggles[dataField] && visibleCount === 1) {
      setErrorText('At least one column must remain visible.');
      return;
    }

    const newToggles = { ...toggles, [dataField]: !toggles[dataField] };
    setToggles(newToggles);
    onColumnToggle(dataField, newToggles[dataField]);
    setErrorText('');
  };

  return (
    <>
      {isArrayValid(columns)?.map((column) => (
        <li className="dropdown-item" key={column?.dataField}>
          <Form.Check
            type="checkbox"
            label={column?.text}
            id={`${tableId}-${column?.dataField}`}
            checked={!toggles[column?.dataField]} // checked = visible
            onChange={() => handleToggle(column?.dataField)}
          />
        </li>
      ))}
      {errorText && <div className='column-toggle-error'>{errorText}</div>}
    </>
  );
};

export default CustomToggleList;
