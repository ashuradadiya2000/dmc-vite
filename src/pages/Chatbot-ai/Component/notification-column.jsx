import React, { useState } from "react";
import { toast } from "react-toastify";
import { UserNotification } from "../../../services/wp-subscription";
import { errorToast } from "../../../helper";

const NotificationColumn = ({ item }) => {
  const [isActive, setIsActive] = useState(Boolean(item?.is_notification));
  const [isActiveLoading, setIsActiveLoading] = useState(false);

  const handleActive = async (id) => {
    setIsActiveLoading(true);
    try {
      const { data, status } = await UserNotification(id);
      if (status === 200) {
        toast.success(data?.message);
        setIsActive(Boolean(data?.data));
      }
    } catch (error) {
      errorToast(error?.response?.data?.message || error.message);
    } finally {
      setIsActiveLoading(false);
    }
  };

  return (
    <div className="form-switch custom-switch">
      <input
        className="form-check-input"
        type="checkbox"
        role="switch"
        id={`notifications-${item?.id}`}
        name="notification"
        checked={isActive}
        onChange={() => handleActive(item?.id)}
        disabled={isActiveLoading}
      />
    </div>
  );
};

export default NotificationColumn;
