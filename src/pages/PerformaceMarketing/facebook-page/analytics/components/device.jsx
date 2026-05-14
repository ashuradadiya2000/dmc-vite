import React, { useState } from 'react'
import DemoData from './data';
import SearchSelect from '../../../../../components/select';
import { isArrayValid } from '../../../../../helper';
import { ProgressBar, Tab, Tabs } from 'react-bootstrap';

const DeviceData = () => {
  const currentList = DemoData?.device && Object.entries(DemoData?.device)?.map(([name, values]) => {
    return {
      name,
      items: values
    };
  });

  const statusList = currentList?.[0]?.items && Object.keys(currentList[0]?.items)?.map(key => ({
    value: key,
    label: key?.replaceAll('_', ' ')
  }));

  const defaultSelectValue = statusList && statusList?.[0] || { label: '', value: '' };
  const [selectValue1, setSelectValue1] = useState(defaultSelectValue);
  const defaultSelectValue1 = statusList && statusList?.[0] || { label: '', value: '' };
  const [selectValue2, setSelectValue2] = useState(defaultSelectValue1);

  const calculatePercentage = (currentValue, totalValue) => {
    return (currentValue * 100) / totalValue;
  }
  return (
    <div className='meta-progressbar-block'>
      <Tabs defaultActiveKey={currentList && currentList[0]?.name} className='meta-tabs' >
        {isArrayValid(currentList)?.map((el, index) => {
          const value1 = calculatePercentage(el?.items[selectValue1?.value], DemoData?.network_sum[selectValue1?.value])?.toFixed
            (2);
          const value2 = calculatePercentage(el?.items[selectValue2?.value], DemoData?.network_sum[selectValue2?.value])?.toFixed
            (2);
          return (
            <Tab eventKey={el?.name} key={index} title={el?.name?.replaceAll('_', ' ')}>
              <div className='percentage-block'>
                <div className='select-network-dropdown text-capitalize'>
                  <SearchSelect
                    options={statusList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue1}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue1(val)
                    }}
                    formatOptionLabel={statusList => (
                      <div className="item-name">
                        {statusList?.label}
                      </div>
                    )}
                  />
                </div>
                <h5 className='per-value'>{value1 ? value1 : '0'}%</h5>
              </div>
              <div className='progressbar-chart mb-2'>
                <ProgressBar now={parseFloat(value1)} className={`devices-list ${value1 >= 100 && 'round'}`} />
              </div>
              <div className='percentage-block'>
                <div className='select-network-dropdown text-capitalize'>
                  <SearchSelect
                    options={statusList || []}
                    getOptionLabel={(opt) => opt.label}
                    getOptionValue={(opt) => opt.value}
                    value={selectValue2}
                    placeholder="Select Status"
                    onChange={(val) => {
                      setSelectValue2(val)
                    }}
                    formatOptionLabel={statusList => (
                      <div className="item-name">
                        {statusList?.label}
                      </div>
                    )}
                  />
                </div>
                <h5 className='per-value'>{value2 ? value2 : '0'}%</h5>
              </div>
              <div className='progressbar-chart'>
                <ProgressBar now={parseFloat(value2)} className={`devices-list ${value2 >= 100 && 'round'}`} />
              </div>
            </Tab>
          )
        })}
      </Tabs>
    </div>
  )
}

export default DeviceData