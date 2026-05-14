import React, { useState, useEffect } from 'react'
import CustomTable from '../../../../components/table';
import { Spinner } from 'react-bootstrap';
import { BudgetDelete, GetProjectBudget } from '../../../../services/agency-dashboard';
import { toast } from 'react-toastify';
import AddBudgetModal from './add-budget';
import moment from 'moment';
import UpdateBudgetModal from './update-budget';
import DeleteModal from '../../../../components/common-modal/delete-modal';
import TablePagination from '../../../../components/table/table-pagination';
import { ServiceIcons } from '../../../../components/icons/icons';
import getSymbolFromCurrency from 'currency-symbol-map';
import { errorToast, formatMoney, getPagination, isArrayValid, LoadingMessage, navigateApiCall } from '../../../../helper';
import { GetTeamsServices } from '../../../../services/teams';
import { useNavigate } from 'react-router-dom';
import AvatarImg from "../../../../assets/images/default-avatar.png";
import ToolTipCustom from '../../../../components/tooltip';
import SearchableModal from '../../../Teams/components/project-user-modal';
import RenewalStatusColumn from './renewal-action';
import { TeamsDelete } from '../../../../services/common';

const ProjectBudget = ({ updateItem, setStatusUpdate }) => {
  const navigate = useNavigate();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [budgetUpdate, setBudgetUpdate] = useState(false);
  const [addModalshow, setAddModalShow] = useState(false);
  const [updateModalshow, setUpdateModalShow] = useState(false);
  const [budgetItems, setBudgetItems] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [servicesList, setServicesList] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [selectServices, setSelectServices] = useState("");

  const handleShowDelete = (item) => {
    setBudgetItems(item);
    setShowDelete(true);
    setBudgetUpdate(false);
  };
  const handleCloseDelete = () => {
    setShowDelete(false);
    setBudgetItems('');
  }

  const handleAddClose = () => {
    setAddModalShow(false);
    setSelectServices();
  }
  const handleAddShow = () => {
    setAddModalShow(true);
    setBudgetUpdate(false);
  }

  const handleUpdateClose = () => {
    setUpdateModalShow(false);
    setBudgetItems('');
  }
  const handleUpdateShow = (item) => {
    setUpdateModalShow(true);
    setBudgetUpdate(false);
    setBudgetItems(item);
  }

  const fetchProjectBudget = async () => {
    setBudgets([]);
    try {
      setLoading(true);
      const { data, status } = await GetProjectBudget(updateItem?.id);
      if (status === 200) {
        setBudgets(data?.data);
        if (budgetUpdate) {
          navigateApiCall(navigate, { checkprojecttable: 1 });
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  }

  useEffect(() => {
    fetchProjectBudget();
    if (budgetUpdate) {
      setStatusUpdate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [budgetUpdate]);

  const handleBudgetUserDelete = async () => {
    try {
      setLoadingDelete(true);
      const { data, status } = await BudgetDelete(budgetItems?.id);
      if (status === 200) {
        setBudgets(prev => prev?.filter(item => item?.id !== budgetItems?.id));
        setShowDelete(false);
        setBudgetItems('');
        toast.success(data?.message);
      }
      setLoadingDelete(false);
    } catch (error) {
      setLoadingDelete(false);
    }
  };

  useEffect(() => {
    fetchTeamsServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTeamsServices = async () => {
    try {
      setLoadingServices(true);
      const { data, status } = await GetTeamsServices();
      if (status === 200) {
        const dataList = isArrayValid(data?.data)?.map(option => ({
          value: option?.toLowerCase(),
          label: option?.replaceAll("_", " ")
        }));
        setServicesList(dataList);
      }
      setLoadingServices(false);
    } catch (error) {
      setLoadingServices(false);
      errorToast(error);
    }
  };

  const [selectedItem, setSelectedItem] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [searchUserValue, setSearchUserValue] = useState("");
  const [selectTeams, setSelectTeams] = useState([]);
  const [teamsLoading, setTeamsLoading] = useState(false);

  const handleShowUser = (item) => {
    setSelectedItem(item?.project_teams);
    setShowUserModal(true);
  };

  const handleCloseUser = () => {
    setSelectedItem([]);
    setSelectTeams([]);
    setShowUserModal(false);
  }

  const columns = [
    {
      dataField: 'service',
      text: 'Services',
      headerStyle: { width: 150, minWidth: 150 },
      formatter: (_, item) => {
        return <span className='text-uppercase'>{item?.service?.replaceAll('_', ' ')}</span>
      },
    },
    {
      dataField: 'team',
      text: 'Team',
      headerStyle: { width: 150, minWidth: 150 },
      formatter: (_, item) => {
        return <>
          <div className="assign-member-list">
            {item?.project_teams?.length > 0 ? <>
              {isArrayValid(item?.project_teams)?.slice(0, 5)?.map((el, i) => {
                return (
                  <ToolTipCustom values={<div className="text-capitalize">{el?.name ?? ''}</div>} icons={<img key={i} src={el?.team_profile_url ?? AvatarImg} alt="" />} />
                );
              })}
              <span className="text-primary read-more-list custom-tooltip" onClick={() => handleShowUser(item)}>
                <i className="ri-information-line font-size-16"></i>
                <span className="hover-tooltip">Team List</span>
              </span>
            </> : '-'}
          </div>
        </>
      },
    },
    {
      dataField: 'manager',
      text: 'Project Manager',
      headerStyle: { width: 150, minWidth: 150 },
      formatter: (_, item) => {
        const manager = item?.manager;
        if (!manager) return '-';

        const profileUrl = manager?.profile_url || AvatarImg;
        const fullName = `${manager?.first_name ?? ''} ${manager?.last_name ?? ''}`.trim();
        return (
          <span className='text-capitalize gap-1 d-flex align-items-center'>
            <img src={profileUrl} alt="" width="18" className='rounded-3 me-1' />
            {fullName || '-'}
          </span>
        );
      },
    },
    {
      dataField: 'budget',
      text: 'Budget',
      headerStyle: { width: 150, minWidth: 150 },
      formatter: (_, item) => {
        return <>{getSymbolFromCurrency(item?.currency)}{item?.budget ? formatMoney(item?.budget) : 0}</>
      },
    },
    {
      dataField: 'start_date',
      text: 'Start Date',
      headerStyle: { width: 150, minWidth: 150 },
      headerClasses: 'white-space',
      formatter: (_, item) => {
        return <>{moment(item.start_date)?.format('YYYY-MM-DD')}</>
      },
    },
    {
      dataField: 'due_date',
      text: 'Due Date',
      headerStyle: { width: 150, minWidth: 150 },
      headerClasses: 'white-space',
      formatter: (_, item) => {
        return <>{moment(item.due_date)?.format('YYYY-MM-DD')}</>
      },
    },
    // {
    //   text: <>Auto Recurring <ToolTipCustom className="tooltip-icons text-black" values="Monthly/Yearly auto recurring." icons={<><i className="ri-information-line"></i></>} /></>,
    //   headerStyle: { width: 150, minWidth: 150 },
    //   formatter: (_, item) => {
    //     return <>
    //       <RenewalStatusColumn item={item} />
    //     </>
    //   },
    // },
    {
      text: 'Action',
      headerStyle: { width: 150, minWidth: 150 },
      formatter: (_, item) => {
        return <>
          <div className="budget-btn-action">
            <button className='p-1 text-primary' style={{ border: 0 }} onClick={() => handleUpdateShow(item)}>
              <i className="ri-pencil-fill font-size-16"></i>
            </button>
            <button className='text-danger p-1' style={{ border: 0 }} onClick={() => handleShowDelete(item)}>
              <i className="ri-delete-bin-5-fill font-size-16"></i>
            </button>
            <RenewalStatusColumn item={item} handleAddShow={handleAddShow} setSelectServices={setSelectServices} />
          </div>
        </>
      },
    },
  ];

  const tableId = 'budget_list';
  const { pagination } = TablePagination(budgets, tableId, 10);

  const handleSelectTeam = (obj) => {
    if (selectTeams.includes(obj?.id)) {
      setSelectTeams(selectTeams?.filter((el) => el !== obj?.id));
    } else {
      setSelectTeams([...selectTeams, obj?.id]);
    }
  };

  const handleTeamDelete = async () => {
    try {
      if (selectTeams?.length > 0) {
        setTeamsLoading(true);
        const payload = {
          projectId: updateItem?.id,
          teamIds: selectTeams ?? []
        };
        const { data, status } = await TeamsDelete(payload);
        if (status === 200) {
          toast.success(data?.message);
          setSelectedItem([]);
          setSelectTeams([]);
          setShowUserModal(false);
          fetchProjectBudget();
        }
      }
      setTeamsLoading(false);
    } catch (error) {
      setTeamsLoading(false);
      errorToast(error);
    }
  };
  return (
    <>
      <div className='tab-content-block'>
        <div className='tab-title project-user-wrap'>
          <span>Services and Billing</span>
          <div className='project-btn-wrap'>
            <button className="btn-service" onClick={handleAddShow}>
              <ServiceIcons /> <span>Add Service</span>
            </button>
          </div>
        </div>
        <div className='tab-body'>
          <div className="project-user-wrap">
            <CustomTable
              bootstrap4
              keyField="id"
              data={budgets || []}
              columns={columns}
              pagination={getPagination(budgets, pagination)}
              noDataIndication={loading ? <LoadingMessage /> : 'No results found'}
            />
            {/* <div className='project-btn-wrap user-modal-footer'>
              <button className="btn-service" onClick={handleAddShow}>
                <ServiceIcons />
                <span>Add Service</span>
              </button>
            </div> */}
          </div>
        </div>
      </div>
      <AddBudgetModal
        show={addModalshow}
        onHide={handleAddClose}
        updateItem={updateItem}
        setBudgetUpdate={setBudgetUpdate}
        servicesList={servicesList}
        setServicesList={setServicesList}
        loadingServices={loadingServices}
        renewServices={selectServices}
      />
      {updateModalshow && <UpdateBudgetModal
        show={updateModalshow}
        onHide={handleUpdateClose}
        updateItem={budgetItems}
        setBudgetUpdate={setBudgetUpdate}
        servicesList={servicesList}
        setServicesList={setServicesList}
        loadingServices={loadingServices}
      />
      }
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='Service'
        btnComponent={<button type="button" onClick={handleBudgetUserDelete} disabled={loadingDelete} className="btn btn-danger btn-sm">
          Yes, delete it! {loadingDelete && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <SearchableModal
        backdropClassName="backdrop-overly"
        className="total-user-modal"
        show={showUserModal}
        onHide={handleCloseUser}
        title="Project Team"
        searchValue={searchUserValue}
        setSearchValue={setSearchUserValue}
        selectedItem={selectedItem}
        allLabel="All Users"
        searchKeys={["name"]}
        renderItem={(item) => (
          <div className={`project-item ${selectTeams?.includes(item?.id) ? 'is-active' : ''}`} onClick={() => handleSelectTeam(item)}>
            <img src={item?.team_profile_url || AvatarImg} alt={item?.name} />
            <div className="name-email">
              <p>{item?.name}</p>
            </div>
            <span className='icon-check'><i className="ri-check-line"></i></span>
          </div>
        )}
        renderFooter={
          <>
            <button className='btn btn-secondary btn-sm min-100' onClick={handleCloseUser}>Cancel</button>
            <button className='btn btn-primary btn-sm min-100' onClick={handleTeamDelete} disabled={teamsLoading || selectTeams?.length === 0}>Delete Team {teamsLoading && <Spinner className="ms-2" size='sm' />}</button>
          </>
        }
      />
    </>
  )
}

export default ProjectBudget
