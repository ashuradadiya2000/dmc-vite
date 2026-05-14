import React, { useState } from "react";
import { toast } from "react-toastify";
import { SelectMenuAutoPlacement } from "../../../../../../helper";

const ValidationStatus = ({ selected, fetchInquiryList, rowId }) => {
  const statusList = [
    { label: 'Started', value: 'started', colour: '#232FAE' },
    { label: 'Not Started', value: 'not_started', colour: '#6C6C6C' },
    { label: 'Passed', value: 'passed', colour: '#0C9D39' },
  ]
  // const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const selectedLabel = statusList?.find(option => option.value === selected);
  const [updateLoading, setUpdateLoading] = useState(false);

  // const handleUpdateInquery = async (option) => {
  //   try {
  //     setUpdateLoading(true);
  //     const obj = {
  //       status: option.value
  //     };
  //     const { data, status } = await UpdateInquiryStatus(rowId, obj);
  //     if (status === 200) {
  //       await fetchInquiryList();
  //       toast.success(data?.message);
  //     }
  //     setUpdateLoading(false);
  //   } catch (error) {
  //     setUpdateLoading(false);
  //   }
  // };

  return (
    <div className="status-type-dropdown" style={{ '--bg-color': `${selectedLabel?.colour}33`, '--color': selectedLabel?.colour }}>
      <SelectMenuAutoPlacement
        options={statusList || []}
        // onChange={(obj) => {
        //   if (hasPermissions(['inquiry'])) {
        //     handleUpdateInquery(obj);
        //   }
        // }}
        value={selectedLabel ?? ''}
        loading={updateLoading}
      />
    </div>
  );
};

export default ValidationStatus;
