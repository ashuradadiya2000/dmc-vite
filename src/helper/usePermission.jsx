import { useMemo } from 'react';

const usePermission = (permissions) => {
  const hasPermissions = (requiredPermissions) =>
    Array.isArray(requiredPermissions)
      ? requiredPermissions.some((permission) => permissions?.includes(permission))
      : permissions?.includes(requiredPermissions);

  return useMemo(() => ({ hasPermissions }), [permissions]);
};

export default usePermission;
