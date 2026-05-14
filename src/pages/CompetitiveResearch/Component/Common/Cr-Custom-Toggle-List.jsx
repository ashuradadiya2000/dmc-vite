import  { useEffect, useState } from "react";
import { Form } from "react-bootstrap";

const CrCustomToggleList = ({
  tableId,
  columns,
  onColumnToggle,
  initialHiddenColumns,
  main_dashboard,
  removeDotsColumn = false,
}) => {
  const [toggles, setToggles] = useState(() => {
    const storedToggles = JSON.parse(localStorage.getItem(`${tableId}`)) || {};
    const initialToggles = columns.reduce((acc, column) => {
      acc[column.dataField] = initialHiddenColumns.includes(column.dataField);
      return acc;
    }, {});
    return { ...initialToggles, ...storedToggles };
  });

  useEffect(() => {
    localStorage.setItem(`${tableId}`, JSON.stringify(toggles));
  }, [toggles, tableId]);

  const handleToggle = (dataField) => {
    const newToggles = { ...toggles, [dataField]: !toggles[dataField] };
    setToggles(newToggles);
    onColumnToggle(dataField, newToggles[dataField]);
  };

  const columnsData = main_dashboard
    ? columns.filter(({ dataField }) => dataField !== "dots")
    : columns;

  return (
    <>
      {columnsData?.map((column, index) => (
        <li className={`dropdown-item`} key={column.dataField}>
          <Form.Check
            type="checkbox"
            label={column.text}
            id={`${tableId}-${column.dataField}`}
            checked={!toggles[column.dataField]}
            onChange={() => handleToggle(column.dataField)}
          />
        </li>
      ))}
    </>
  );
};

export default CrCustomToggleList;
