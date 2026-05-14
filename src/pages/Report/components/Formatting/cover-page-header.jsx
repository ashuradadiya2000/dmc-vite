import React, { useEffect, useRef, useState } from 'react'
import { useClickOutside } from '../../../../helper';
import EditPageLogo from './edit-logo';

const CoverPageHeader = ({ setPageHeader, pageHeader, setReportData, reportData }) => {
  const dropdownRef = useRef(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  useClickOutside(dropdownRef, () => setShowUpdateModal(false), showUpdateModal);

  const [headerSettings, setHeaderSettings] = useState({
    title: pageHeader?.title ?? 'DM Cockpit',
    textColor: pageHeader?.textColor ?? '#ffffff',
    bgColor: pageHeader?.bgColor ?? '#2d023d',
    logo: null,
  });

  const handleUpdateClose = () => {
    setShowUpdateModal(false);
  }

  const handleUpdateShow = () => {
    setShowUpdateModal(true);
    setReportData(prev => ({
      ...prev,
      header: {
        title: pageHeader?.title ?? 'DM Cockpit',
        textColor: pageHeader?.textColor ?? '#ffffff',
        bgColor: pageHeader?.bgColor ?? '#2d023d',
        logo: reportData?.header?.logo ?? null,
      },
    }));
  };

  const handleChangeFields = (key, value, parent = null) => {
    setHeaderSettings(prevSettings => ({
      ...prevSettings,
      [key]: value,
    }));

    const finalValue = value?.trim() !== '' ? value : headerSettings[key];
    if (parent) {
      setReportData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [key]: finalValue,
        },
      }));
    }
  };
  useEffect(() => {
    if (!reportData?.header) {
      setReportData(prev => ({
        ...prev,
        header: {
          title: 'DM Cockpit',
          textColor: '#ffffff',
          bgColor: '#2d023d',
          logo: reportData?.header?.logo ?? null,
        },
      }));
    }
  }, [reportData]);

  const handleSubmit = () => {
    if (reportData?.header?.title) {
      setPageHeader(headerSettings);
      setShowUpdateModal(false);
    }
  };

  return (
    <div className='cover-page-header'>
      <div className='cover-header' style={{ backgroundColor: pageHeader?.bgColor, color: pageHeader?.textColor }}>
        <EditPageLogo
          setActiveCoverSections={setPageHeader}
          pageHeader={pageHeader}
          setReportData={setReportData}
          reportData={reportData}
          index={0}
          pageHeaderImage={true}
        />
        <div className='page-header-title'>
          <div className='section-remove-wrapper'>
            <div className='inner-block'>
              <span className='section-bar-title'>Page header</span>
              <i className="ri-pencil-fill font-size-16" onClick={handleUpdateShow}></i>
            </div>
          </div>
          <h5 className="editable-title">
            {pageHeader?.title ?? ''}
          </h5>
        </div>
      </div>
      {showUpdateModal && (
        <div className='page-header-dropdown' ref={dropdownRef}>
          <div className='form-group mb-3'>
            <label className="form-label">Text</label>
            <input
              type="text"
              className="form-control"
              value={reportData?.header?.title ?? ''}
              onChange={(e) => handleChangeFields('title', e.target.value, 'header')}
            />
          </div>
          <div className='form-group-list'>
            <div className='settings-subtitle'>Page header text color</div>
            <input
              type="color"
              className="form-control"
              value={reportData?.header?.textColor ?? ''}
              onChange={(e) => handleChangeFields('textColor', e.target.value, 'header')}
            />
          </div>
          <div className='form-group-list'>
            <div className='settings-subtitle'>Page header background color</div>
            <input
              type="color"
              className="form-control"
              value={reportData?.header?.bgColor ?? ''}
              onChange={(e) => handleChangeFields('bgColor', e.target.value, 'header')}
            />
          </div>
          <div className='action-buttons'>
            <button className='btn btn-sm btn-primary min-100' onClick={handleSubmit}>Apply</button>
            <button className='btn btn-sm btn-secondary min-100' onClick={handleUpdateClose}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CoverPageHeader
