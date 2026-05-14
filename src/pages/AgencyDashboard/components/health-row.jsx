import React, { useState } from "react";
import { AgHealthStatus } from "../../../services/agency-dashboard";
import { errorToast } from "../../../helper";
import SearchSelect from "../../../components/select";

const HealthRow = ({ item }) => {
  const [selectValue, setSelectValue] = useState(item?.health);

  const optionsData = [
    { label: 'On Track', value: 'on_track', color: "#409261", bgColor: "#E9FFEF" },
    { label: 'At Risk', value: 'at_risk', color: "#F00404", bgColor: "#FFE1E1" },
    { label: 'None', value: 'none', color: "#7d7d7d", bgColor: "#7d7d7d33" },
  ]
  const selectedValue = optionsData?.find(el => el.value === selectValue);

  const handleHealthStatus = async (value) => {
    try {
      const formData = new FormData();
      formData.append("healthStatus", value);
      const { data, status } = await AgHealthStatus(item?.id, formData);
      if (status === 200) {
        // toast.success(data?.message);
      }
    } catch (error) {
      errorToast(error);
    }
  };
  return (
    <>
      <div className="health-status-dropdown" style={{ '--bg-color': `${selectedValue?.bgColor ?? "#eeeeee"}`, '--color': selectedValue?.color }}>
        <SearchSelect
          options={optionsData || []}
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value}
          menuPlacement="auto"
          menuPortalTarget={document.body}
          onChange={(opt) => {
            setSelectValue(opt?.value);
            handleHealthStatus(opt?.value);
          }}
          value={selectedValue ?? ''}
          placeholder="Select"
          maxMenuHeight={135}
          isSearchable={false}
          optionPadding="4px 12px"
          optionFontSize="12px"
        // isLoading={loading}
        />
      </div>
    </>
  );
};

export default HealthRow;
