import React, { useState } from 'react';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { useSelector } from 'react-redux';
import TablePagination from '../../../components/table/table-pagination';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { CommonSearchBar, getFaviconUrl, getPagination, isArrayValid } from '../../../helper';
import UpdateTeamsModal from './update-teams';
import AddTeamsModal from './add-teams';
import { DeleteTeamsList } from '../../../services/teams';
import AvatarImg from '../../../assets/images/default-avatar.png';
import SearchableModal from './project-user-modal';

const ListTable = ({ data, FetchTeamsList, loading }) => {
  const [addModalShow, setAddModalShow] = useState(false);
  const handleAddShow = () => setAddModalShow(true);
  const [updateShow, setUpdateShow] = useState(false);
  const handleUpdateClose = () => setUpdateShow(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [itemId, setItemId] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [searchValue, setSearchValue] = useState("");
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState([]);
  const [searchProjectValue, setSearchProjectValue] = useState("");
  const [showProjectModal, setShowProjectModal] = useState(false);
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const handleShowUser = (item) => {
    const arrList = isArrayValid(item?.team_members)?.map(item => ({
      full_name: `${item?.user?.first_name} ${item?.user?.last_name}`,
      ...item
    })) || [];
    setSelectedItem(arrList);
    setShowUserModal(true);
  }
  const handleCloseUser = () => {
    setSelectedItem([]);
    setShowUserModal(false);
  }

  const handleShowProject = (item) => {
    const projectsList = projectDataList?.filter(project =>
      item?.team_projects.some(update => update.project_id === project.id)
    );
    setSelectedItem(projectsList);
    setShowProjectModal(true);
  }

  const handleCloseProject = () => {
    setSelectedItem([]);
    setShowProjectModal(false);
  }

  const handleShowDelete = (item) => {
    setItemId(item);
    setShowDelete(true);
  };
  const handleUpdateShow = (id) => {
    setItemId(id);
    setUpdateShow(true);
  };

  const handleAddClose = () => {
    setAddModalShow(false);
  };

  const handleDeleteUser = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await DeleteTeamsList(itemId?.id);
      if (status === 200) {
        setShowDelete(false);
        FetchTeamsList();
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);

    }
  };

  const columns = [
    {
      dataField: 'number_key',
      text: 'NO.',
      classes: "ps-3",
      headerClasses: "ps-3",
      headerStyle: { width: 30, minWidth: 30 },
      formatter: (_, item) => {
        return item?.number_key
      },
    },
    {
      dataField: 'name',
      text: 'Name',
      formatter: (_, item) => {
        return (
          <span className='url-img-block team-profile-img' style={{ lineHeight: 1 }}>
            <div className="url-img">
              <img src={item?.team_profile_url ?? AvatarImg} title={item?.name} alt={item?.name} />
            </div>
            <span>{item?.name ? item?.name : '-'}</span>
          </span>
        )
      },
    },
    {
      dataField: 'service',
      text: 'Service',
      formatter: (_, item) => {
        return <span className='text-capitalize'>{item?.service ? item?.service?.replaceAll("_", " ") : '-'}</span>
      },
    },
    {
      dataField: 'team_members',
      text: 'User Total',
      formatter: (_, item) => {
        return <div className='user-project-block'>
          ({item?.team_members?.length > 0 ? item?.team_members?.length : 0})
          <button className="p-1 text-primary custom-tooltip" onClick={() => handleShowUser(item)}>
            <i className="ri-information-line font-size-16"></i>
            <span className="hover-tooltip">User list</span>
          </button>
        </div>
      },
    },
    {
      dataField: 'team_projects',
      text: 'User Project',
      formatter: (_, item) => {
        return <div className='user-project-block'>
          ({item?.team_projects?.length > 0 ? item?.team_projects?.length : 0})
          <button className="p-1 text-primary custom-tooltip" onClick={() => handleShowProject(item)}>
            <i className="ri-information-line font-size-16"></i>
            <span className="hover-tooltip">Project list</span>
          </button>
        </div>
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <div className='text-nowrap project-btn'>
            <button className="me-2 p-1 text-primary" disabled={userInfo?.is_active == 0 || userInfo?.is_active == 3} style={{ border: 0 }} onClick={() => handleUpdateShow(item?.id)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className="text-danger p-1" disabled={userInfo?.is_active == 0 || userInfo?.is_active == 3} style={{ border: 0 }} onClick={() => handleShowDelete(item)} >
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
          </div>
        );
      },
    },
  ];

  const tableId = 'teams_management_table';
  const { pagination } = TablePagination(data, tableId, 50);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={data || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block team-management-block'>
                <h5 className="g-title">Teams</h5>
                <CommonSearchBar searchProps={props.searchProps} />
                <div className='action-btn'>
                  <button type="button" className="btn btn-primary btn-sm ms-auto" disabled={userInfo?.is_active == 0 || userInfo?.is_active == 3} onClick={handleAddShow}>
                    <i className="ri-add-line align-middle me-2"></i> Add Teams
                  </button>
                </div>
              </div>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(data, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>

      <Modal className="add-user-modal" show={addModalShow} onHide={handleAddClose} centered fullscreen fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Add Teams</h4>
                <div className='close-icon' onClick={handleAddClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <AddTeamsModal setAddModalShow={setAddModalShow} FetchTeamsList={FetchTeamsList} />
            </div>
          </div>
        </div>
      </Modal>

      <Modal className="add-user-modal" show={updateShow} onHide={handleUpdateClose} centered fullscreen fade="false">
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-12 col-xl-10 col-xxl-8 justify-content-center mx-auto'>
              <div className='modal-title'>
                <h4>Update Team</h4>
                <div className='close-icon' onClick={handleUpdateClose}>
                  <button type="button" className="btn-close"></button>
                  <span>ESC</span>
                </div>
              </div>
              <UpdateTeamsModal setUpdateShow={setUpdateShow} FetchTeamsList={FetchTeamsList} itemId={itemId} />
            </div>
          </div>
        </div>
      </Modal>

      <SearchableModal
        className="total-project-modal"
        show={showProjectModal}
        onHide={handleCloseProject}
        title="Total Project"
        searchValue={searchProjectValue}
        setSearchValue={setSearchProjectValue}
        selectedItem={selectedItem}
        allLabel="All Project"
        searchKeys={["title", "url"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={getFaviconUrl(item?.url)} title={item?.url} width={16} alt={item?.url} />
            <p>
              {item?.title}
              <span className="project-subtext">{item?.url ? `(${item?.url})` : ''}</span>
            </p>
          </div>
        )}
      />
      <SearchableModal
        className="total-user-modal"
        show={showUserModal}
        onHide={handleCloseUser}
        title="Total User"
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        selectedItem={selectedItem}
        allLabel="All Users"
        searchKeys={["full_name", "user.email"]}
        renderItem={(item) => (
          <div className="project-item">
            <img src={item?.profile_url || AvatarImg} alt={item?.full_name || "User"} />
            <div className="name-email">
              <p>{item?.full_name}</p>
              <strong className="ms-2">({item?.user?.email})</strong>
            </div>
          </div>
        )}
      />

      <DeleteModal
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText={<strong>{itemId?.name}</strong>}
        btnComponent={<button type="button" onClick={handleDeleteUser} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  );
};

export default ListTable;
