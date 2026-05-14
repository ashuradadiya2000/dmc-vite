import React, { useState } from "react";
import { useSelector } from "react-redux";
import usePermission from "../../../../helper/usePermission";
import { Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { UpdateInquiryStatus } from "../../../../services/crm";
import { errorToast, SelectMenuAutoPlacement } from "../../../../helper";

const StatusTypeSelector = ({ selected, fetchInquiryList, rowId }) => {
  const { statusList } = useSelector((state) => state?.inquiryStatusList);
  const { userPermissions } = useSelector((state) => state?.user);
  const { hasPermissions } = usePermission(userPermissions);
  const selectedLabel = statusList?.find(option => option.value === selected);
  const [updateLoading, setUpdateLoading] = useState(false);

  const handleUpdateInquery = async (option) => {
    try {
      setUpdateLoading(true);
      const obj = {
        status: option.value
      };
      const { data, status } = await UpdateInquiryStatus(rowId, obj);
      if (status === 200) {
        await fetchInquiryList();
        toast.success(data?.message);
      }
      setUpdateLoading(false);
    } catch (error) {
      setUpdateLoading(false);
      errorToast(error);
    }
  };


  return (
    <>
      <div className="status-type-dropdown" style={{ '--bg-color': `${selectedLabel?.colour}33`, '--color': selectedLabel?.colour }}>
        <SelectMenuAutoPlacement
          options={statusList || []}
          onChange={(obj) => {
            if (hasPermissions(['inquiry'])) {
              handleUpdateInquery(obj);
            }
          }}
          value={selectedLabel ?? ''}
          loading={updateLoading}
        />
      </div>
    </>
  );
};

export default StatusTypeSelector;
