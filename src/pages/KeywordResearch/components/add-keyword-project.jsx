import { useState } from 'react'
import SearchSelect from '../../../components/select';
import { ProjectGroups, AddKeywords, getCountriesList } from '../../../services/keyword-ranking';
import { toast } from 'react-toastify';
import { Modal, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { errorToast, getFaviconUrl, isArrayValid, SearchEngineList } from '../../../helper';
import SelectOrCreateGroupKeyword from './SelectOrCreateGroupKeyword';
import { LimitCard } from '../../../components/icons/icons';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';

const AddProjectKeyword = ({ setShow, show, project, selectkeywords, setSelectkeywords }) => {
  const navigate = useNavigate();
  const [selectedProjectCountry, setSelectedProjectCountry] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [countryList, setCountryList] = useState([]);
  const [alreadyExistKeyword, setAlreadyExistKeyword] = useState([]);
  const [newKeywords, setNewKeywords] = useState([]);
  const [showDuplicatesKeyword, setDuplicatesKeyword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [groupItem, setGroupItem] = useState(null);
  const [regionError, setRegionError] = useState('');
  const [projectError, setProjectError] = useState('');
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [newGroup, setNewGroup] = useState({
    group_name: 'General',
  });

  const handleClose = () => {
    setRegionError('');
    setShow(false);
    setCountryList(null)
    setSelectedProject(null)
    setSelectedProjectCountry(null);
    setNewGroup({ group_name: 'General' })
    if (selectkeywords?.length > 0) {
      document.querySelector('.selection-cell-header').click();
    }
  };
  const handleConnectClose = () => {
    setExitLimit(false);
    handleClose();
    setShow(false);
  }

  const getProjectCountries = async (obj) => {
    try {
      const { data, status } = await getCountriesList(obj);
      if (status === 200) {
        setCountryList(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const getProjectGroups = async (id) => {
    try {
      const { data, status } = await ProjectGroups(id);
      if (status === 200) {
        setGroupItem(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleCloseDuplicates = () => {
    setSelectkeywords('');
    setDuplicatesKeyword(false);
  };

  const handleSelectProject = (obj) => {
    getProjectCountries(obj?.id);
    getProjectGroups(obj?.id)
    setSelectedProject(obj);
    setCountryList(null);
    setGroupItem(null);
    setSelectedProjectCountry(null);
  };

  const handleSubmit = async () => {
    try {
      if (!selectedProject) {
        setProjectError('Please select project!');
        return;
      }
      if (!selectedProjectCountry) {
        setRegionError('Pls Setup your Keyword Ranking to add this Keywords');
        return;
      }
      if (selectkeywords?.length > 0) {
        document?.querySelector('.selection-cell-header').click();
      }
      if (selectkeywords && Array.isArray(selectkeywords) && selectkeywords?.length > 0) {
        setLoading(true);
        var tempArr = [];
        for (const obj of selectedProjectCountry) {
          tempArr.push({
            country_id: obj?.country_id,
            country_code: obj?.countryCode,
            location_id: obj?.location_id,
            location_name: obj?.region,
            engine: obj?.search_engine,
            lat_long: obj?.lat_long,
          });
        }
        let payload = {
          url: selectedProject?.url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, ''),
          countries: tempArr ?? 0,
          keywords: selectkeywords ?? [],
          suggestions_keywords: [],
        };
        if (newGroup?.group_name) {
          payload['group_name'] = newGroup?.group_name;
        }
        const { status, data } = await AddKeywords(selectedProject?.id, payload);
        if (status === 200) {
          if (data?.status === false) {
            toast.error(data?.message);
            setAlreadyExistKeyword(data?.data);
            let arr1 = selectkeywords;
            let arr2 = data?.data?.map((item) => item?.keyword);
            for (var i = arr1?.length - 1; i >= 0; i--) {
              for (var j = 0; j < arr2?.length; j++) {
                if (arr1[i] && arr1[i] === arr2[j]) {
                  arr1.splice(i, 1);
                }
              }
            }
            setNewKeywords(arr1);
            setDuplicatesKeyword(true);
          } else {
            toast.success(data?.message ?? 'Keyword created successfully!');
            setNewGroup({ group_name: 'General' });
            setSelectedProject(null);
            setSelectedProjectCountry(null);
            setShow(false);
          }
          setRegionError('');
        }
        // navigate(`/project/${selectedProject?.id}/detail/${btoa(selectedProject?.table_name)}`);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error?.response?.data?.overLimit) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  const handleRemoveDuplicate = async () => {
    try {
      if (newKeywords?.length > 0) {
        var tempArr = [];
        for (const obj of selectedProjectCountry) {
          tempArr.push({
            country_id: obj?.country_id,
            country_code: obj?.countryCode,
            location_id: obj?.location_id,
            location_name: obj?.region,
            engine: obj?.search_engine,
            lat_long: obj?.lat_long,
          });
        }
        let payload = {
          url: selectedProject?.url?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, ''),
          countries: tempArr ?? 0,
          keywords: newKeywords,
          group_name: "General",
          suggestions_keywords: [],
        };
        const { status, data } = await AddKeywords(selectedProject?.id, payload);
        if (status === 200) {
          toast.success(data?.message);
          handleCloseDuplicates();
          handleClose();
          setSelectkeywords('');
        }
      } else {
        handleCloseDuplicates();
        handleClose();
        setSelectkeywords('');
      }
    } catch (error) {

      if (error?.response?.data?.overLimit) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  const selectKeywordList = String(selectkeywords).replaceAll(',', '\n');

  return (
    <>
      <Modal show={show} onHide={handleClose} size={'xl'} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title">Add Project Keyword</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className="modal-body">
          <div className='row'>
            <div className='col-md-8'>
              <textarea
                id="keyword"
                className="form-control"
                name="keyword"
                rows="10"
                value={selectKeywordList}
                readonly
              ></textarea>
            </div>
            <div className='col-md-4'>
              <div className="form-group mb-3">
                <label className="form-label">Select Project <span className="text-danger">*</span></label>
                <SearchSelect
                  options={project || []}
                  getOptionLabel={(opt) => opt.title}
                  getOptionValue={(opt) => opt.title}
                  onChange={(obj) => {
                    handleSelectProject(obj)
                  }}
                  formatOptionLabel={project => (
                    <div className="project-item">
                      <img src={getFaviconUrl(project?.url)} alt="" title={project?.url} width={16} />
                      <span>{project?.title}</span>
                    </div>
                  )}
                  placeholder="Select Project"
                  value={selectedProject ?? ''}
                />
                {projectError ? <small className="text-danger">{projectError}</small> : ''}
              </div>
              <div className="form-group mb-3">
                <label className="form-label">Select Region <span className="text-danger">*</span></label>
                <SearchSelect
                  isMulti
                  closeMenuOnSelect={false}
                  options={countryList || []}
                  onChange={(obj) => {
                    setSelectedProjectCountry(obj);
                    setLoading(false);
                  }}
                  getOptionLabel={(opt) => opt.region}
                  getOptionValue={(opt) => opt.uniqueId}
                  placeholder="Select Region"
                  value={selectedProjectCountry ?? ''}
                  isDisabled={!selectedProject}
                  formatOptionLabel={(option) => <SearchEngineList data={option} />}
                />
                {regionError ? <small className="text-danger">{regionError}</small> : ''}
              </div>
              <div className="add-keyword-group form-group">
                <SelectOrCreateGroupKeyword
                  groupItem={groupItem}
                  addtogroup={selectKeywordList}
                  newGroup={newGroup}
                  setNewGroup={setNewGroup}
                  setGroupItem={setGroupItem}
                  selectedProject={selectedProject}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='modal-footer keyword-modal-action'>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleClose}>Close</button>
          <button className='btn btn-primary btn-sm' type="button" onClick={handleSubmit} disabled={loading}>
            Submit {loading && <Spinner className="ms-2" size='sm' />}
          </button>
          {userInfo?.parent_id ?
            <ConnectAdminModal
              show={exitLimit}
              onHide={handleConnectClose}
            /> :
            exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
          }
        </div>
      </Modal>
      <Modal
        scrollable={true}
        backdropClassName="backdrop-overly"
        className="duplicates-keyword-modal"
        show={showDuplicatesKeyword && show}
        onHide={handleCloseDuplicates}
        size={'lg'}
        centered
      >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">
              Keyword list contains duplicates
            </h5>
            <button type="button" className="btn-close" onClick={handleCloseDuplicates}></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <p> Duplicates found: <strong>{alreadyExistKeyword?.length}</strong>{' '} </p>
              <ul>
                {isArrayValid(alreadyExistKeyword)?.map((el, i) => {
                  return <li key={i}>{el.keyword}</li>;
                })}
              </ul>
              <p>Remove duplicates from the keyword list?</p>
            </div>
          </div>
          <div className='modal-footer'>
            <button
              type="submit"
              onClick={handleRemoveDuplicate}
              className="btn btn-danger btn-md"
            >
              Yes, Remove Duplicates
            </button>
          </div>
        </>
      </Modal>
    </>
  )
}

export default AddProjectKeyword
