import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { isArrayValid } from "../../../helper";

const DashboardCustomToggleList = ({ tableId, maindata, onColumnToggle, superAdmin }) => {
  const [toggles, setToggles] = useState(() => {
    const storedToggles = JSON.parse(localStorage.getItem(tableId)) || {};
    const initialToggles =
      maindata?.reduce((acc, column) => {
        acc[column.column_key] = column.is_visible; // true = visible, false = hidden
        return acc;
      }, {}) || {};

    // merge localStorage with DB defaults
    return { ...initialToggles, ...storedToggles };
  });

  useEffect(() => {
    localStorage.setItem(tableId, JSON.stringify(toggles));
  }, [toggles, tableId]);

  const handleToggle = (columnKey) => {
    const newToggles = {
      ...toggles,
      [columnKey]: !toggles[columnKey], // flip visibility
    };
    setToggles(newToggles);
    onColumnToggle(columnKey, newToggles[columnKey]);
  };

  return (
    <>
      {isArrayValid(maindata)?.map((col) => (
        <li className="dropdown-item" key={col.column_key}>
          <Form.Check
            type="checkbox"
            label={col.column_label}
            id={`${tableId}-${col.column_key}`}
            checked={toggles[col.column_key]}  // ✅ true = visible
            onChange={() => handleToggle(col.column_key)}
            disabled={superAdmin === false}
          />
        </li>
      ))}
    </>
  );
};

export default DashboardCustomToggleList;
