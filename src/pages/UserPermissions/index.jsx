import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import MainPermissionsTable from './main-table';
import { GetPermissionsList } from '../../services/user-management';
import { errorToast } from '../../helper';

const UserPermissionsAccess = () => {
  const [permissionData, setPermissionData] = useState([]);
  const [permissionLoading, setPermissionLoading] = useState(false);

  useEffect(() => {
    fetchPermissionsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const fetchPermissionsList = async () => {
    try {
      setPermissionLoading(true);
      const { data, status } = await GetPermissionsList();
      if (status === 200) {
        const currentList = data?.data && Object.entries(data?.data)?.map(([accessName, values]) => {
          const parentPostion = values?.length > 0 ? values[0] : []
          const accessData = values?.filter(el => el?.name && !el.name.startsWith("view_"));
          return {
            accessName,
            accessData: accessData?.sort((a, b) => a.name_position - b.name_position),
            default_postion: parentPostion?.parent_name_position
          };
        });

        setPermissionData(currentList);
      }
      setPermissionLoading(false);
    } catch (error) {
      setPermissionLoading(false);
      errorToast(error);
    }
  };

  return (
    <div className='permissions-access-block'>
      <div className="breadcrumb">
        <li><Link to="/">Dashboard</Link></li>
        <li>User Permissions</li>
      </div>
      <div className='card mb-0'>
        <div className='card-body gtable'>
          <h4 className="g-title col-form-label m-0 p-0 mb-4">User Permissions</h4>
          <div className="features-item-list">
            <div className="border-spacing">
              <MainPermissionsTable
                data={permissionData}
                loadingData={permissionLoading}
                permissionData={permissionData}
                fetchPermissionsList={fetchPermissionsList}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPermissionsAccess
