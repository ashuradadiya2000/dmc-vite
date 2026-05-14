import React, { useState } from 'react'
import { updateReportSectionField } from '../../../../helper';
import { CardTitleUrl, CommonSelectDropdown, CustomizeData, } from '../../data';
import CommonInputData from '../common-input';

const DistributionCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const [dataList, setDataList] = useState(null);
    const [tokenData, setTokenData] = useState([]);
  const [projectToken, setProjectToken] = useState({});

  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };
  const handleSubmit = (ind, showForMatch) => {
    setSelectedKeys(prev =>
      prev?.map((section, i) =>
        i === ind ? { ...section, showClass: showForMatch } : section
      )
    );
  };
  return (
    <>
      {selectedKeys[index]?.showClass === false &&
        <div className='widget-setting-block'>
          <CommonInputData
            label={label}
            index={index}
            regionActive={true}
            reportData={reportData}
            selectedKeys={selectedKeys}
            activeSections={activeSections}
            setActiveSections={setActiveSections}
            handleChangeFields={handleChangeFields}
            setProjectToken={setProjectToken}
          />
          <CommonSelectDropdown
            options={CustomizeData}
            label="Customize data:"
            placeholder="Not selected"
            value={activeSections[index]?.items?.customize_data ?? ''}
            onChange={(value) => handleChangeFields('customize_data', value, index)}
            isMulti
          />
          <div className='widget-settings-btn'>
            <button className='btn btn-primary' onClick={() => handleSubmit(index, true)}>Save</button>
          </div>
        </div>
      }
      {selectedKeys[index]?.showClass === true && <div className='report-preview-block'>
        <CardTitleUrl
          index={index}
          activeSections={activeSections}
        />
        <div className='preview-note-block'>{activeSections[index]?.items?.note ? activeSections[index]?.items?.note : 'Note comes here...'}</div>
      </div>}
    </>
  )
}

export default DistributionCard
