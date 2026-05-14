import { useState } from 'react'
import TopCountryList from '../../country-table'
import TopDevicesList from '../../devices-table'
import DatesList from '../../dates-table'
import TopQueriesList from '../../query-table'
import { Tab, Tabs } from 'react-bootstrap'
import TopLandingList from '../../landing-table'
import { getCountryInfo, isArrayValid, ReactSelectDropdownIndicator } from '../../../../../../helper'
import SearchSelect from '../../../../../../components/select'
import { deviceData, performanceTabs } from '../../../common-data'
import CountryChart from './country-chart'
import DeviceChart from './device-chart'

const PerformanceMonitoringTab = ({ data, loading }) => {
  const [activeTab, setActiveTab] = useState('24_hours');
  const [selectDevice, setSelectDevice] = useState('');

  const countryData = isArrayValid(data?.topCountries)?.map((item) => ({
    ...item,
    ...getCountryInfo(item?.dimensionType),
  }));
  return (
    <div className='performance-list-tabs'>
      <div className='link-tab-block time-tab-block'>
        <ul className='link-tab-list'>
          {isArrayValid(performanceTabs)?.map(item => (
            <li key={item?.key} className={activeTab === item?.key ? 'active' : ''} onClick={() => setActiveTab(item?.key)}>
              {item?.label}
            </li>
          ))}
        </ul>
        <div className="search-type-dropdown">
          <SearchSelect
            options={deviceData || []}
            getOptionLabel={(opt) => `Search type:` + opt.label}
            getOptionValue={(opt) => opt.value}
            value={selectDevice}
            placeholder="Select Device"
            onChange={(el) => setSelectDevice(el)}
            formatOptionLabel={(option, { context }) =>
              context === "menu" ? (
                <div className="item-name">{option?.label}</div>
              ) : (
                <div className="selected-item">Search type: {option?.label}</div>
              )
            }
            maxMenuHeight={185}
            className="device-dropdown-menu"
            components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
          />
        </div>
        <button className='btn filter-btn'><i className="ri-filter-2-fill"></i>Add filter</button>
      </div>
      <Tabs defaultActiveKey="queries">
        <Tab eventKey="queries" title="Queries">
          <TopQueriesList
            data={data?.topQueries}
            loading={loading}
          />
        </Tab>
        <Tab eventKey="pages" title="Pages">
          <TopLandingList
            data={data?.topPages}
            loading={loading}
          />
        </Tab>
        <Tab eventKey="country" title="Countries">
          <TopCountryList
            data={countryData}
            loading={loading}
          />
        </Tab>
        <Tab eventKey="devices" title="Devices">
          <TopDevicesList
            data={data?.deviceData}
            loading={loading}
          />
        </Tab>
        <Tab eventKey="dates" title="Date">
          <DatesList
            data={data?.dateMetrics?.currentGSCData}
            loading={loading}
          />
        </Tab>
      </Tabs>

      <div className='row'>
        <div className='col-md-6'>
          <CountryChart
            data={countryData}
            loading={loading}
          />
        </div>
        <div className='col-md-6'>
          <DeviceChart
            data={data?.deviceData}
            loading={loading}
          />
        </div>
      </div>
    </div>
  )
}

export default PerformanceMonitoringTab
