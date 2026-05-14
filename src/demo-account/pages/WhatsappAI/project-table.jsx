import React, { useEffect, useState } from 'react'
import PageTopheader from '../../../components/connection-card/top-header'
import { DMCLogo, WhatsappIcons } from '../../../components/icons/icons';
import CustomTable from '../../../components/table';
import { Modal, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { isArrayValid } from '../../../helper';
import DeleteModal from '../../../components/common-modal/delete-modal';
import { projectWpList } from './data';
import PhoneInputBox from '../../../components/phone-number';

const ProjectTable = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [wpProjectList, setWpProjectList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState({
    numberList: [{ phone_code: null, phone: null }],
    errors: null,
  });
  const [showDelete, setShowDelete] = useState(false);
  const [projectItem, setProjectItem] = useState('');
  const [updateshow, setUpdateShow] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [showTopMessage, setShowTopMessage] = useState(false);
  const [messageLimit, setMessageLimit] = useState('');
  const [userLimit, setUserLimit] = useState(5);
  const [wpMessageLimit, setWpMessageLimit] = useState('');

  const handleCloseTopMessage = () => {
    setShowTopMessage(false);
    setProjectItem('');
    setMessageLimit('');
  }
  const handleShowTopMessage = (item) => {
    setProjectItem(item);
    setShowTopMessage(true);
  }

  const parsePhoneString = (phoneStr) => {
    const cleanedStr = phoneStr.replace(/^,|,$/g, '');
    const phoneEntries = cleanedStr.split(',');
    const numberList = phoneEntries.map(entry => {
      const [phone_code, phone] = entry.split('-');
      const formattedPhone = `+${phone_code} ${phone}`;
      return {
        phone_code: phone_code,
        phone: formattedPhone
      };
    });
    return numberList;
  };

  const handleClose = () => {
    setShow(false);
    setPhoneNumber({
      numberList: [{ phone_code: null, phone: null }],
      errors: null,
    });
  };

  const handleUpdateClose = () => {
    setPhoneNumber({
      numberList: [{ phone_code: null, phone: null }],
    });
    setUpdateShow(false);
  };

  const handleUpdateShow = (item) => {
    setProjectItem(item);
    const phoneNumber = parsePhoneString(item?.numbers);
    setPhoneNumber({
      numberList: phoneNumber,
      errors: null,
    });
    setUpdateShow(true);
  }

  const handleShowDelete = (item) => {
    setProjectItem(item);
    setShowDelete(true);
  };

  useEffect(() => {
    const arrList = isArrayValid(projectWpList)?.map(item => ({
      project_name: item?.project?.title,
      ...item
    }));
    setWpProjectList(arrList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePhoneChange = (value, data, event, formattedValue, index) => {
    const updatedContacts = [...phoneNumber.numberList];
    updatedContacts[index] = {
      phone_code: data?.dialCode,
      phone: formattedValue,
    };
    setPhoneNumber({ ...phoneNumber, numberList: updatedContacts });
  };

  const appendNumberOption = () => {
    if (phoneNumber.numberList.length < userLimit) {
      setPhoneNumber({
        ...phoneNumber,
        numberList: [...phoneNumber.numberList, { phone_code: '', phone: '' }],
      });
    }
  };

  const handleDeleteButton = (index) => {
    const values = [...phoneNumber.numberList];
    values.splice(index, 1);
    setPhoneNumber({ ...phoneNumber, numberList: values });
  };

  const handleChangeFields = (e) => {
    setMessageLimit({ ...messageLimit, [e.target.name]: e.target.value })
  }

  const columns = [
    {
      id: 1,
      text: 'Sr. no.',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      headerStyle: () => {
        return { width: 30, minWidth: 30 };
      },
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      id: 2,
      dataField: 'project_name',
      text: 'Project Name',
      formatter: (_, item) => {
        return (
          <div className='plan-name'>
            {item?.project_name ? item?.project_name : '-'}
          </div>
        )
      },
    },
    {
      id: 3,
      dataField: 'assign_message',
      text: <><button className='message-refresh-btn' disabled={loading}><i className="ri-refresh-line"></i></button> assign message</>,
      formatter: (_, item) => {
        return (
          <div className='assign-message'>
            <span>{item?.available_message ? item?.available_message : 0}/{item?.assign_message ? item?.assign_message : 0}</span>
            <button className='text-primary p-1 ms-1' onClick={() => handleShowTopMessage(item)} disabled={item?.numbers === null} style={{ border: 0 }}><i className="ri-add-circle-fill"></i></button>
          </div>
        )
      },
    },
    {
      id: 4,
      dataField: 'numbers',
      text: 'Numbers',
      classes: 'pe-4',
      headerClasses: 'pe-4',
      formatter: (_, item) => {
        const statusSuccess = item?.google_analytics == 1 || item?.google_ads_insights == 1 || item?.google_search_console == 1 || item?.instagram_insight == 1 || item?.meta_ads_insights == 1 || item?.meta_page_insights == 1
        const output = item?.numbers && item?.numbers?.replace(/^,|,$/g, '')?.split(',')?.map(phone => `+${phone?.replace('-', ' ')}`)?.join(', ');
        return (
          <div className='wp-number-block'>
            <div className='form-group'>
              <span>{output ?? '-'}</span>
            </div>
            <button className="text-primary p-1 ms-auto" style={{ border: 0 }} disabled={item?.numbers === null} onClick={() => handleUpdateShow(item)}><i className="ri-pencil-fill"></i></button>
          </div>
        )
      },
    },
    {
      id: 6,
      dataField: '',
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <button className='text-danger p-1' disabled={item?.numbers} onClick={() => handleShowDelete(item)} style={{ border: 0 }}>
            <i className="ri-delete-bin-5-fill font-size-16"></i>
          </button>
        );
      },
    },
  ];

  useEffect(() => {
    setWpMessageLimit({
      "name": "Free Trial",
      "totalMsg": 200,
      "totalReachedMsg": 150
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const domainName = window.location.hostname;
  return (
    <>
      <div className='chatbot-wrapper'>
        <PageTopheader
          pageUrlName="chatbot"
          bgColor="53.9deg, #FFC9F4 3.53%, #BAE5FF 85.29%"
          pageName={<><h5><DMCLogo /><strong>DM</strong>Captain</h5>
            <div className='wp-barcode-scaner dropdown'>
              <button className="scaner-btn" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                {domainName === 'online.dmcockpit.com' ? <img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /> : <img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" />}
              </button>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                <div className='bar-code-block'>
                  <span>No message? Scan me now</span>
                  {domainName === 'online.dmcockpit.com' ? <a href='https://wa.me/919321707454?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /></a> : <a href='https://wa.me/917021128864?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" /></a>}
                </div>
              </ul>
            </div>
          </>
          }
        />
      </div>

      <div className='title-list-block flex-wrap'>
        <div className='message-limit-wrapper ms-auto'>Message Limit : <strong>{wpMessageLimit ? wpMessageLimit?.totalReachedMsg + '/' + wpMessageLimit?.totalMsg : 0}</strong></div>
        <button className='btn btn-primary btn-sm' onClick={() => { navigate(`/demo/chatbot`); localStorage.setItem("project_message_over", true) }}>Top Up Messages</button>
        <button className='btn btn-primary btn-sm' onClick={() => navigate(`/demo/chatbot-project-modal`)}>Add Project</button>
      </div>

      <div className="gtable mb-3 wpproject-block">
        <CustomTable
          bootstrap4
          keyField="id"
          data={wpProjectList || []}
          columns={columns?.sort((a, b) => a.id - b.id)}
          loading={loading}
        />
      </div>

      <Modal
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
          <div className='user-limit-block'>User Limit : <strong>{userLimit ?? ''}</strong></div>
          <div className='phonenumber-block'>
            {isArrayValid(phoneNumber?.numberList)?.map((item, index) => (
              <div className='mb-3 form-group' key={index}>
                <div className="inner-input-block">
                  <WhatsappIcons />
                  <PhoneInputBox
                    value={item.phone}
                    onChange={(value, data, event, formattedValue) =>
                      handlePhoneChange(value, data, event, formattedValue, index)
                    }
                  />
                  {/* phoneNumber?.numberList?.length < 4 */}
                  {phoneNumber?.numberList?.length - 1 === index && phoneNumber?.numberList?.length < userLimit && (
                    <span className="add-btn" onClick={appendNumberOption}>
                      <i className="ri-add-circle-line"></i>
                    </span>
                  )}
                  {phoneNumber?.numberList?.length > 1 && (
                    <span className="delete-btn" onClick={() => handleDeleteButton(index)}>
                      <i className="ri-delete-bin-5-line"></i>
                    </span>
                  )}
                </div>
                {phoneNumber?.errors && phoneNumber.errors[index] && (
                  <small className="text-danger ms-4">{phoneNumber.errors[index]?.phone}</small>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className='modal-footer'>
          <button className='btn btn-sm btn-primary'>
            Submit
          </button>
        </div>
      </Modal>

      <Modal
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
          <div className='user-limit-block'>User Limit : <strong>{userLimit ?? ''}</strong></div>
          <div className='phonenumber-block'>
            {isArrayValid(phoneNumber?.numberList)?.map((item, index) => (
              <div className='mb-3 form-group' key={index}>
                <div className="inner-input-block">
                  <WhatsappIcons />
                  <PhoneInputBox
                    value={item?.phone ?? ''}
                    onChange={(value, data, event, formattedValue) =>
                      handlePhoneChange(value, data, event, formattedValue, index)
                    }
                  />
                  {phoneNumber?.numberList?.length - 1 === index && phoneNumber?.numberList?.length < userLimit && (
                    <span className="add-btn" onClick={appendNumberOption}>
                      <i className="ri-add-circle-line"></i>
                    </span>
                  )}
                  {phoneNumber?.numberList?.length > 1 && (
                    <span className="delete-btn" onClick={() => handleDeleteButton(index)}>
                      <i className="ri-delete-bin-5-line"></i>
                    </span>
                  )}
                </div>
                {phoneNumber?.errors && phoneNumber.errors[index] && (
                  <small className="text-danger ms-4">{phoneNumber.errors[index]?.phone}</small>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className='modal-footer'>
          <button className='btn btn-sm btn-primary'>
            Update
          </button>
        </div>
      </Modal>

      <DeleteModal
        size={'md'}
        show={showDelete}
        wpPage={true}
        onHide={handleCloseDelete}
        contentText={projectItem?.project_name}
        btnComponent={<button type="button" className="btn btn-danger btn-sm">
          Yes, delete it!
        </button>}
      />
      <Modal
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
        </div>
        <div className='modal-footer'>
          <button className='btn btn-sm btn-primary'> Submit </button>
        </div>
      </Modal>
    </>
  )
}

export default ProjectTable
