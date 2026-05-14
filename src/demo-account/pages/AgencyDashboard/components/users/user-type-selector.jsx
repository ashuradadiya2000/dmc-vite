import React from "react";
import SearchSelect from "../../../../../components/select";

const UserTypeSelector = ({ row, handleUserTypeChange }) => {
  const userTypes = [
    { value: "Admin", label: "Admin" },
    { value: "Accounts", label: "Accounts" },
    { value: "Manager", label: "Manager" },
    { value: "User", label: "User" },
  ];

  const handleChange = (selectedOption) => {
    handleUserTypeChange(row.id, selectedOption.value);
  };

  return (
    <div style={{ width: "120px" }}>
      <SearchSelect
        value={userTypes.find((type) => type.value === row.userType)}
        options={userTypes}
        onChange={handleChange}
        isSearchable={false} 
      />
    </div>
  );
};

export default UserTypeSelector;
