import React, { useEffect, useState } from 'react'
import { WhatsappIcons, LimitCard, ScanIcon } from '../../../components/icons/icons';
import CustomTable from '../../../components/table';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { errorToast, getPagination, isArrayValid } from '../../../helper';
import { toast } from 'react-toastify';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { AddUserNumber, AiUserDeleteNumber, AiUserProjectList, updateUserNumber, WpTopUpMessage, WpUserLimit } from '../../../services/wp-subscription';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../../SubscriptionPlanList/ConnectAdmin-modal';
import PhoneInput from 'react-phone-input-2';
import crossIcon from "../../../assets/images/cut-icon.png";
import NotificationColumn from './notification-column';
import ToolTipCustom from '../../../components/tooltip';
import TablePagination from '../../../components/table/table-pagination';

const WpConnectModal = ({ selectedProject, handleCloseModal, showModal, setWpUserNumberList }) => {
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [wpProjectList, setWpProjectList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState({
    numberList: [{ phone_code: null, phone: null, is_notification: false }],
    errors: null,
  });
  const [phoneNumberUpdate, setPhoneNumberUpdate] = useState({
    numberList: { phone_code: null, phone: null },
    errors: null,
  });
  const [showDelete, setShowDelete] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [numberLoading, setNumberLoading] = useState(false);
  const [numberError, setNumberError] = useState('');
  const [projectItem, setProjectItem] = useState('');
  const [updateshow, setUpdateShow] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [showTopMessage, setShowTopMessage] = useState(false);
  const [showTopLoading, setShowTopLoading] = useState(false);
  const [messageLimit, setMessageLimit] = useState('');
  const [userLimit, setUserLimit] = useState('');
  const [exitLimit, setExitLimit] = useState(false);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const { userPermissions } = useSelector((state) => state?.user);
  const handleConnectClose = () => {
    setExitLimit(false);
    setShow(false);
    setUpdateShow(false);
  }
  const [checkNotification, setCheckNotification] = useState(false);
  const [duplicateNumberError, setDuplicateNumberError] = useState([]);

  useEffect(() => {
    if (showModal) {
      fetchWpUserLimit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showModal]);

  const handleAddNumberModalShow = () => {
    setShow(true);
    setNumberError('');
  }

  const handleCloseTopMessage = () => {
    setShowTopMessage(false);
    setProjectItem('');
    setMessageLimit('');
    setNumberError('');
  }

  const handleClose = () => {
    setShow(false);
    setPhoneNumber({
      numberList: [{ phone_code: null, phone: null, is_notification: false }],
      errors: null,
    });
  };

  const handleUpdateClose = () => {
    setPhoneNumber({
      numberList: [{ phone_code: null, phone: null }],
    });
    setUpdateShow(false);
  };

  const parsePhoneString = (data) => {
    const parts = data?.numbers?.split(/\s+/); // Split by ANY spaces (single or multiple)
    const phone_code = parts[0]; // First part is phone_code
    const phone = parts.slice(1).join(''); // Join the rest as the phone number

    return {
      id: data?.id,
      phone_code: phone_code,
      phone: phone_code + ' ' + phone // Concatenate for final phone format
    };
  };

  const handleUpdateShow = (item) => {
    setNumberError('');
    setProjectItem(item);
    setCheckNotification(item?.is_notification === 1 ? true : false)
    const phoneNumbers = parsePhoneString(item);
    setPhoneNumberUpdate({
      numberList: phoneNumbers,
      errors: null,
    });
    setUpdateShow(true);
  }

  const handleShowDelete = (item) => {
    setProjectItem(item);
    setShowDelete(true);
  };
  useEffect(() => {
    if (selectedProject?.id) {
      fetchProjectList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  const fetchProjectList = async () => {
    setWpProjectList([]);
    try {
      setLoading(true);
      const { data, status } = await AiUserProjectList(selectedProject?.id);
      if (status === 200) {
        if (data?.data?.length == 0) {
          setWpUserNumberList(true);
          localStorage.setItem('chatbot_project_limit', true);
        } else {
          setWpUserNumberList(false);
          localStorage.removeItem('chatbot_project_limit');
        }
        setWpProjectList(data?.data)
      }
      setLoading(false);
    } catch (error) {

      setLoading(false);
      if (error?.response?.data?.hasLimitOver === true || error?.response?.data?.limit_over === true) {
        navigate('/chatbot');
        localStorage.setItem('project_message_over', error?.response?.data?.hasLimitOver || error?.response?.data?.limit_over);
      }
      errorToast(error);
    }
  };

  const handleDeleteProject = async () => {
    try {
      setDeleteLoading(true);
      const { data, status } = await AiUserDeleteNumber(projectItem?.id);
      if (status === 200) {
        toast.success(data?.message);
        setShowDelete(false);
        await fetchProjectList();
        setProjectItem('');
      }
      setDeleteLoading(false);
    } catch (error) {
      setDeleteLoading(false);

      errorToast(error);
    }
  }

  const handleAddNumber = async () => {
    try {
      let error = {};
      if (Array.isArray(phoneNumber?.numberList)) {
        phoneNumber.numberList.forEach((ele, index) => {
          if (!ele?.phone || ele?.phone?.trim() === "" || ele?.phone === "+ " || ele?.phone === "+" || ele?.phone?.length <= ele?.phone_code?.length + 1) {
            error[index] = { phone: 'Please fill this required field!' };
          }
        });
      }
      setPhoneNumber({ ...phoneNumber, errors: error });
      if (Object.keys(error).length === 0 && phoneNumber?.numberList?.length > 0) {
        const phoneList = isArrayValid(phoneNumber?.numberList)?.map(item => ({
          number: item?.phone?.replace(/[\+\-]/g, ''),
          is_notification: item?.is_notification
        }));
        setNumberLoading(true);
        let payload = {
          users: phoneList,
        };
        const { data, status } = await AddUserNumber(selectedProject?.id, payload);
        if (status === 200) {
          toast.success(data?.message);
          setShow(false);
          setUpdateShow(false);
          await fetchProjectList();
          setProjectItem('');
          setPhoneNumber({
            numberList: [{ phone_code: null, phone: null, is_notification: false }],
            errors: null,
          });
        }
      }
      setNumberLoading(false);
    } catch (error) {
      setNumberLoading(false);
      if (error?.response?.data?.hasLimitOver === true) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else if (error?.response?.data?.number_taken?.length) {
        setDuplicateNumberError(error?.response?.data?.number_taken);
        setNumberError(error?.response?.data?.message);
      } else if (error?.response?.data?.message?.toLowerCase()?.includes("user already exists")) {
        toast.error("User Already Exists");
      } else {
        errorToast(error);
      }
    }
  }

  const handleUpdateNumber = async () => {
    try {
      let error = {};
      if (phoneNumberUpdate?.numberList?.phone?.trim() === "" || phoneNumberUpdate?.numberList?.phone === "+" || phoneNumberUpdate?.numberList?.phone?.length <= (phoneNumberUpdate?.numberList?.phone_code?.length + 1)) {
        error.phone = "Please fill this required field!";
      }
      setPhoneNumberUpdate({ ...phoneNumberUpdate, errors: error });
      if (Object.keys(error).length === 0) {
        const phoneList = phoneNumberUpdate?.numberList?.phone?.replace(/[\+\-]/g, '')
        setNumberLoading(true);
        let payload = {
          number: phoneList,
          is_notification: checkNotification ?? projectItem?.is_notification == 1 ? true : false
        };
        const { data, status } = await updateUserNumber(projectItem?.id, payload);
        if (status === 200) {
          toast.success(data?.message);
          setShow(false);
          setUpdateShow(false);
          await fetchProjectList();
          setProjectItem('');
          setPhoneNumberUpdate({
            numberList: { phone_code: null, phone: null },
            errors: null,
          });
        }
      }
      setNumberLoading(false);
    } catch (error) {
      setNumberLoading(false);

      if (error?.response?.data?.hasLimitOver === true) {
        navigate('/chatbot');
        localStorage.setItem('project_message_over', error?.response?.data?.hasLimitOver);
      }
      errorToast(error);
    }
  }

  const handlePhoneChange = (value, data, event, formattedValue, index) => {
    setPhoneNumber(prev => ({
      ...prev,
      numberList: prev?.numberList?.map((item, i) =>
        i === index
          ? {
            ...item,
            phone_code: data?.dialCode,
            phone: formattedValue,
            is_notification: item?.is_notification ?? false
          }
          : item
      )
    }));
  };

  const handleChangeInput = (index) => {
    setPhoneNumber(prev => ({
      ...prev,
      numberList: prev?.numberList?.map((item, i) =>
        i === index ? { ...item, is_notification: !item.is_notification } : item
      )
    }));
  };

  const handlePhoneUpdateChange = (value, data, event, formattedValue) => {
    setPhoneNumberUpdate({
      ...phoneNumberUpdate,
      numberList: {
        ...phoneNumberUpdate?.numberList,
        phone_code: data?.dialCode,
        phone: formattedValue,
      },
    });
  };

  const appendNumberOption = () => {
    if (phoneNumber.numberList.length < userLimit) {
      setPhoneNumber({
        ...phoneNumber,
        numberList: [...phoneNumber.numberList, { phone_code: null, phone: null, is_notification: false }],
      });
      setNumberError('');
    }
  };

  const handleDeleteButton = (index) => {
    const values = [...phoneNumber.numberList];
    if (values?.length === 1) {
      setNumberError("You cannot leave the field without a number. Please add or replace the existing number.");
    } else {
      values.splice(index, 1);
      setPhoneNumber({ ...phoneNumber, numberList: values });
    }
  };

  const TopUpMessage = async () => {
    try {
      let error = {};
      if (!messageLimit?.topUpMessage || messageLimit?.topUpMessage == 0) {
        error.topUpMessage = 'Please enter your message limit of 0 up.';
      }
      setMessageLimit({ ...messageLimit, errors: error });
      if (Object.keys(error)?.length == 0) {
        setShowTopLoading(true);
        const formData = new FormData();
        formData.append('topUpMessage', parseInt(messageLimit?.topUpMessage));
        formData.append('projectId', projectItem?.project_id);
        var { data, status } = await WpTopUpMessage(formData);
        if (status === 200) {
          setShowTopMessage(false);
          setMessageLimit('');
          toast.success(data?.message);
          await fetchProjectList();
        }
      }
      setShowTopLoading(false);
    } catch (error) {
      setShowTopLoading(false);

      if (error?.response?.data?.hasLimitOver === true) {
        localStorage.setItem('project_message_over', error?.response?.data?.hasLimitOver);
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

  const handleChangeFields = (e) => {
    setMessageLimit({ ...messageLimit, [e.target.name]: e.target.value })
  }

  const columns = [
    {
      dataField: 'numbers',
      text: 'Number',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        const output = item?.numbers && item?.numbers?.replace(/^,|,$/g, '')?.split(',')?.map(phone => `+${phone?.replace('-', ' ')}`)?.join(', ');
        return (
          <div className='wp-number-block'>
            <div className='form-group'>
              <span>{output ? output : '-'}</span>
            </div>

          </div>
        )
      },
    },
    {
      dataField: '',
      text: <>Schedule <ToolTipCustom values="Stay updated! You will receive a daily message on WhatsApp with updates." /></>,
      formatter: (_, item) => {
        return (
          <>
            <NotificationColumn item={item} />
          </>
        );
      },
    },
    {
      dataField: '',
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <>
            <button className="text-primary p-1 me-2" style={{ border: 0 }} disabled={item?.numbers === null || !userPermissions?.includes('wp_ai_chatbot')} onClick={() => handleUpdateShow(item)}>
              <i className="ri-pencil-fill font-size-14"></i>
            </button>
            <button className='text-danger p-1' disabled={!userPermissions?.includes('wp_ai_chatbot')} onClick={() => handleShowDelete(item)} style={{ border: 0 }}>
              <i className="ri-delete-bin-5-fill font-size-14"></i>
            </button>
          </>
        );
      },
    },
  ];

  const fetchWpUserLimit = async () => {
    try {
      const { data, status } = await WpUserLimit();
      if (status === 200) {
        setUserLimit(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const domainName = window.location.hostname;

  const tableId = 'wp-ai-list';
  const { pagination } = TablePagination(wpProjectList, tableId, 10);
  return (
    <>
      <div className="modal-header">
        <h5 className="modal-title">Connect WhatsApp for {selectedProject?.title ? selectedProject?.title : ''} </h5>
        <div className='wp-barcode-scaner dropdown'>
          <button className='btn btn-sm btn-primary-outline with-icon' type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false"><ScanIcon />Scan</button>
          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <div className='bar-code-block'>
              <span>No message? Scan me now</span>
              {domainName === 'online.dmcockpit.com' ? <a href='https://wa.me/919321707454?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /></a> : <a href='https://wa.me/917021128864?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" /></a>}
            </div>
          </ul>
        </div>
        {wpProjectList?.length === userLimit ?
          <OverlayTrigger
            key="tooltip"
            overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{userLimit} Limit reached! Upgrade now to keep flying high! </Tooltip>}
          >
            <button type="button" className="btn btn-sm btn-primary">Add Number</button>
          </OverlayTrigger>
          :
          <button type="button" className="btn btn-sm btn-primary" onClick={handleAddNumberModalShow}>Add Number</button>
        }
        <button type="button" className="btn-close" onClick={handleCloseModal}>
          <img src={crossIcon} alt='' />
        </button>
      </div>
      <div className='modal-body'>
        <div className="gtable">
          <CustomTable
            bootstrap4
            keyField="id"
            data={wpProjectList || []}
            pagination={getPagination(wpProjectList, pagination)}
            columns={columns?.sort((a, b) => a.id - b.id)}
            loading={loading}
          />
        </div>
      </div>
      <Modal
        backdropClassName="backdrop-overly"
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        centered
      >
        <div className="modal-header ghead">
          <h5 className="modal-title">Add Number</h5>
          <button type="button" className="btn-close" onClick={handleClose}></button>
        </div>
        <div className="modal-body">
          <div className='user-limit-block'>User Limit : <strong>{wpProjectList?.length > 0 ? <>{wpProjectList?.length} / </> : ''}{userLimit ? userLimit : 0}</strong></div>
          <div className='phonenumber-block'>
            <table className='table'>
              <thead>
                <tr>
                  <th>Number</th>
                  <th>Notifications</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {isArrayValid(phoneNumber?.numberList)?.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <div className='form-group' key={index}>
                        <div className="inner-input-block">
                          <WhatsappIcons />
                          <PhoneInput
                            enableSearch={true}
                            searchPlaceholder="Search"
                            searchNotFound="No results found"
                            placeholder='Enter Number'
                            country={ipLocationInfo?.country_code?.toLowerCase()}
                            value={item?.phone}
                            onChange={(value, data, event, formattedValue) =>
                              handlePhoneChange(value, data, event, formattedValue, index)
                            }
                          />
                        </div>
                        {phoneNumber?.errors && phoneNumber.errors[index] && (
                          <small className="text-danger ms-4">{phoneNumber.errors[index]?.phone}</small>
                        )}
                      </div>
                    </td>
                    <td className='text-center'>
                      <div className="form-switch custom-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id={`notifications-${index}`}
                          name="notification"
                          checked={item?.is_notification || false}
                          onChange={() => handleChangeInput(index)}
                        />
                      </div>
                    </td>
                    <td className='text-center'>
                      <div className="inner-input-block justify-content-center">
                        {phoneNumber?.numberList?.length - 1 === index && phoneNumber?.numberList?.length < userLimit ? (
                          <span className="add-btn" onClick={appendNumberOption}>
                            <i className="ri-add-circle-line"></i>
                          </span>
                        ) : userLimit === 1 && <span className={`add-btn ${userLimit === 1 ? 'disabled' : ''}`}>
                          <i className="ri-add-circle-line"></i>
                        </span>}
                        {phoneNumber?.numberList?.length > 1 && (
                          <span className="delete-btn" onClick={() => handleDeleteButton(index)}>
                            <i className="ri-delete-bin-5-line"></i>
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {numberError && <div className="text-danger mt-2 d-block">{duplicateNumberError?.map(el => el)} {numberError}</div>}
          </div>
        </div>
        <div className='modal-footer'>
          <button className='btn btn-sm btn-primary' disabled={numberLoading} onClick={handleAddNumber}>
            Submit {numberLoading && <Spinner className="ms-2" size='sm' />}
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
        backdropClassName="backdrop-overly"
        show={updateshow}
        onHide={handleUpdateClose}
        backdrop="static"
        keyboard={false}
        centered
      >
        <div className="modal-header ghead">
          <h5 className="modal-title">update Number</h5>
          <button type="button" className="btn-close" onClick={handleUpdateClose}></button>
        </div>
        <div className="modal-body">
          {/* <div className='user-limit-block'>User Limit : <strong>{userLimit ?? ''}</strong></div> */}
          <div className='phonenumber-block'>
            <table className='table'>
              <thead>
                <tr>
                  <th>Number</th>
                  <th>Notifications</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className='form-group'>
                      <div className="inner-input-block">
                        <WhatsappIcons />
                        <PhoneInput
                          enableSearch={true}
                          searchPlaceholder="Search"
                          searchNotFound="No results found"
                          className="update-tel-input"
                          placeholder='Enter Number'
                          country={ipLocationInfo?.country_code?.toLowerCase()}
                          value={phoneNumberUpdate?.numberList?.phone ?? ''}
                          onChange={(value, data, event, formattedValue) =>
                            handlePhoneUpdateChange(value, data, event, formattedValue)
                          }
                        />
                      </div>
                      {phoneNumberUpdate?.errors && (
                        phoneNumberUpdate?.errors?.phone && <small className="text-danger ms-4">{phoneNumberUpdate?.errors?.phone}</small>
                      )}
                    </div>
                  </td>
                  <td className='text-center'>
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id={`notifications-update`}
                        name="notification"
                        checked={checkNotification}
                        onChange={(e) => setCheckNotification(e.target.checked)}
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className='modal-footer'>
          <button className='btn btn-sm btn-primary' disabled={numberLoading} onClick={handleUpdateNumber}>
            Update {numberLoading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </Modal>

      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        wpPage={true}
        onHide={handleCloseDelete}
        contentText={projectItem?.numbers}
        btnComponent={<button type="button" onClick={handleDeleteProject} disabled={deleteLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {deleteLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <Modal
        backdropClassName="backdrop-overly"
        show={showTopMessage}
        onHide={handleCloseTopMessage}
        backdrop="static"
        keyboard={false}
        centered
      >
        <div className="modal-header ghead">
          <h5 className="modal-title">Top Up Message</h5>
          <button type="button" className="btn-close" onClick={handleCloseTopMessage}></button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label" htmlFor="name"> Assign message Limit <span className="text-danger">*</span> </label>
            <input
              type="text"
              className="form-control"
              id="topUpMessage"
              placeholder="Assign message Limit"
              value={messageLimit?.topUpMessage?.replace(/[^0-9]/g, '') ?? ""}
              onChange={handleChangeFields}
              name="topUpMessage"
            />
            {messageLimit?.errors && (
              <small className="text-danger">{messageLimit?.errors?.topUpMessage}</small>
            )}
          </div>
          <div className='topup-message-action'>
            <button className='btn btn-sm btn-primary' disabled={showTopLoading} onClick={TopUpMessage}>
              Submit {showTopLoading && <Spinner className="ms-2" size='sm' />}
            </button>
            {userInfo?.parent_id ?
              <ConnectAdminModal
                show={exitLimit}
                onHide={handleConnectClose}
              /> :
              exitLimit ? <LimitCard onClose={setExitLimit} /> : ''
            }
          </div>
        </div>
      </Modal>
    </>
  )
}

export default WpConnectModal
