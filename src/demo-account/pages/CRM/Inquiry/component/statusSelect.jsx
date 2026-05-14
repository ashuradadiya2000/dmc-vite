
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Dropdown, Spinner } from "react-bootstrap";
import { isArrayValid } from "../../../../../helper";

const StatusTypeSelector = ({ selected}) => {
  const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const selectedLabel = statusList?.find(option => option.value === selected);
  const [updateLoading, setUpdateLoading] = useState(false);


  return (
    <>
      <Dropdown className="status-type-dropdown" style={{ '--bg-color': `${selectedLabel?.colour}33`, '--color': selectedLabel?.colour }} autoClose="outside">
        <Dropdown.Toggle className='btn-sm'>
          {selectedLabel && selectedLabel?.label}{updateLoading ? <Spinner className="ms-2" size='sm' /> : <i className="ri-arrow-down-s-fill"></i>}
        </Dropdown.Toggle>
        <Dropdown.Menu className='analytics-dropdown-menu'>
          {statusList?.length > 0 ? (
            isArrayValid(statusList)?.map((item, i) => {
              return (
                <li
                  key={item?.value}
                  className="dropdown-item"
                  style={{ color: item?.colour, padding: "8px", cursor: "pointer", '--bg-color': `${item?.colour}33`, }}
                >
                  {item?.label}
                </li>
              );
            })
          ) : (
            <li className="dropdown-item" style={{ padding: "8px" }}>No options available</li>
          )}
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
};

export default StatusTypeSelector;
