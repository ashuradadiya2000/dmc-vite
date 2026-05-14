import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { isArrayValid } from '../../../../../helper';
import DefaultImg from '../../../../../assets/images/crm/lead-avatar.png'
import MultiLineModal from './multi-line-modal';
import { Modal } from 'react-bootstrap';
import AutoNumberModal from './auto-number-modal';
import CurrencyModal from './currency-modal';
import { FieldList, FieldsDragItem, newFieldsData } from '../../common-data';
import LookupModal from './lookup-modal';
import MultiPickModal from './multi-pick-modal';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';
import RightSection from './rightsection';

const CrmEditPageLayout = () => {
  const { id } = useParams();
  const location = useLocation();
  const [multiLineModal, setMultiLineModal] = useState(false);
  const [autoNumberModal, setAutoNumberModal] = useState(false);
  const [currencyModal, setCurrencyModal] = useState(false);
  const [lookupModal, setLookupModal] = useState(false);
  const [multiPickModal, setMultiPickModal] = useState(false);
  const [selectPickList, setSelectPickList] = useState("");
  const [fieldItemList, setFieldItemList] = useState(FieldList);

  useEffect(() => {
    const { pathname } = location;
    if (pathname === `/project/${id}/edit-page-layout`) {
      document.body.classList.remove('crm-modal-open');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [window.location.pathname]);

  // MultiLine Modal
  const handleMultiLineClose = () => {
    setMultiLineModal(false);
  }
  const handleMultiLineShow = () => {
    setMultiLineModal(true);
  }

  // AutoNumber Modal
  const handleAutoNumberClose = () => {
    setAutoNumberModal(false);
  }
  const handleAutoNumberShow = () => {
    setAutoNumberModal(true);
  }

  // Currency Modal
  const handleCurrencyClose = () => {
    setCurrencyModal(false);
  }
  const handleCurrencyShow = () => {
    setCurrencyModal(true);
  }

  // Lookup Modal
  const handleLookupClose = () => {
    setLookupModal(false);
  }
  const handleLookupShow = () => {
    setLookupModal(true);
  }

  // MultiPick Modal
  const handleMultiPickClose = () => {
    setMultiPickModal(false);
    setSelectPickList("");
  }
  const handleMultiPickShow = () => {
    setMultiPickModal(true);
  }

  const handleAddSection = (item) => {
    const data = {
      value: item?.value,
      label: item?.label,
      defaultName: item?.label
    };
    setFieldItemList((prev) => [...prev, data]);
  };

  return (
    <>
      <ul className="breadcrumb">
        <li><Link to={window.location.href}>Lead Preview</Link></li>
        <li><Link to={window.location.href}><strong style={{ color: "#000000" }}>Page Layout</strong></Link></li>
      </ul>
      <div className='row'>
        <DndProvider backend={HTML5Backend}>
          <div className='col-md-5 col-xl-4'>
            <div className='left-fields-block fields-section'>
              {isArrayValid(newFieldsData)?.map((ele) => {
                return (
                  <>
                    <h5>{ele?.titletext}</h5>
                    <div className='fields-item-list'>
                      {isArrayValid(ele?.items)?.map((el, idx) => {
                        const isLast = idx === ele?.items?.length - 1;
                        const isOdd = ele?.items?.length % 2 !== 0;
                        return (
                          <div
                            key={el?.idx}
                            style={isLast && isOdd ? { gridColumn: "1 / -1" } : {}}
                            onClick={() => {
                              if (el?.value === "multi_line") {
                                handleMultiLineShow();
                              } else if (el?.value === "auto_number") {
                                handleAutoNumberShow();
                              } else if (el?.value === "currency") {
                                handleCurrencyShow();
                              } else if (el?.value === "lookup") {
                                handleLookupShow();
                              } else if (el?.value === "pick_list" || el?.value === "multi_select") {
                                handleMultiPickShow();
                                setSelectPickList(el?.value);
                              }
                            }}
                          >
                            <FieldsDragItem item={el} parent_key={el?.value} index={idx} handleOnClick={() => handleAddSection(el)} />
                          </div>
                        );
                      })}
                    </div>
                  </>
                );
              })}
            </div>
          </div>
          <div className='col-md-7 col-xl-8'>
            <div className='right-fields-block fields-section'>
              <div className='card-fields'>
                <h5>Lead Information</h5>
                <div className='fields-user-image mb-3'>
                  <div className='fields-drag-item'>
                    <img src={DefaultImg} alt="" />
                    <div className="form-switch custom-switch">
                      <input
                        className="form-check-input lg-custom-switch"
                        type="checkbox"
                        role="switch"
                        id="reminder"
                      // checked={values?.reminder}
                      // onChange={(e) => setFieldValue("reminder", e.target.checked)}
                      />
                    </div>
                  </div>
                </div>
                <RightSection fieldItemList={fieldItemList} setFieldItemList={setFieldItemList} />
              </div>
            </div>
          </div>
        </DndProvider>
      </div>
      <Modal backdrop="static" keyboard={false} className="edit-page-layout-modal" size={'md'} show={multiLineModal} onHide={handleMultiLineClose} centered>
        <>
          <MultiLineModal handleMultiLineClose={handleMultiLineClose} />
        </>
      </Modal>
      <Modal backdrop="static" keyboard={false} className="edit-page-layout-modal" size={'md'} show={autoNumberModal} onHide={handleAutoNumberClose} centered>
        <>
          <AutoNumberModal handleAutoNumberClose={handleAutoNumberClose} />
        </>
      </Modal>

      <Modal backdrop="static" keyboard={false} className="edit-page-layout-modal" size={'md'} show={currencyModal} onHide={handleCurrencyClose} centered>
        <>
          <CurrencyModal handleCurrencyClose={handleCurrencyClose} />
        </>
      </Modal>
      <Modal backdrop="static" keyboard={false} className="edit-page-layout-modal" size={'md'} show={lookupModal} onHide={handleLookupClose} centered>
        <>
          <LookupModal handleLookupClose={handleLookupClose} />
        </>
      </Modal>
      <Modal backdrop="static" keyboard={false} className="edit-page-layout-modal" size={'md'} show={multiPickModal} onHide={handleMultiPickClose} centered>
        <>
          <MultiPickModal handleMultiPickClose={handleMultiPickClose} selectPickList={selectPickList} />
        </>
      </Modal>
    </>
  )
}

export default CrmEditPageLayout