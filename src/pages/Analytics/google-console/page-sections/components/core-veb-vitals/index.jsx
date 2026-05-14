import React, { useState } from 'react'
import PieChartComponent from './pie-chart-common'
import { BlockingTimeIcons, ClsIcons, LargestIcons } from '../../../../../../components/icons/icons';
import { Nav, Tab } from 'react-bootstrap';
import { isArrayValid } from '../../../../../../helper';
import AllTableData from './all-table';

const CoreWebVitalsTab = () => {
  const [activeVitalsTab, setActiveVitalsTab] = useState('all');

  const Largestdata = [
    { name: 'Good', value: 6000 },
    { name: 'Need Improvement', value: 4700 },
    { name: 'Poor', value: 3000 },
  ];
  const largestColors = ['#94CFC1', '#FFE6D1', '#E0D7C5'];

  const Firstdata = [
    { name: 'Good', value: 7400 },
    { name: 'Need Improvement', value: 4200 },
    { name: 'Poor', value: 4800 },
  ];
  const Firstcolors = ['#FFEE93', '#FFC09F', '#A0CED9'];


  const BlockingData = [
    { name: 'Good', value: 2500 },
    { name: 'Need Improvement', value: 2000 },
    { name: 'Poor', value: 4500 },
  ];
  const BlockingColors = ['#5784BB', '#B6D8F3', '#F4CFE0'];

  const ClsData = [
    { name: 'Good', value: 6500 },
    { name: 'Need Improvement', value: 3500 },
    { name: 'Poor', value: 1200 },
  ];
  const ClsColors = ['#FFCAB0', '#FEA1AB', '#A7A3BE'];

  const tabItems = [
    { key: 'all', label: 'All' },
    { key: 'fcp', label: 'FCP' },
    { key: 'lcp', label: 'LCP' },
    { key: 'tbt', label: 'TBT' },
    { key: 'cls', label: 'CLS' },
  ];
  return (
    <div className='core-web-block'>
      <div className='row g-3 mb-4'>
        <div className='col-xl-6'>
          <PieChartComponent
            icons={<LargestIcons />}
            title="Largest Concertful Paint"
            tooltipText="Largest Concertful Paint"
            data={Largestdata}
            colors={largestColors}
          />
        </div>
        <div className='col-xl-6'>
          <PieChartComponent
            icons={<LargestIcons />}
            title="First Concertful Paint"
            tooltipText="First Concertful Paint"
            data={Firstdata}
            colors={Firstcolors}
          />
        </div>
        <div className='col-xl-6'>
          <PieChartComponent
            icons={<BlockingTimeIcons />}
            title="Total blocking time"
            tooltipText="Total blocking time"
            data={BlockingData}
            colors={BlockingColors}
          />
        </div>
        <div className='col-xl-6'>
          <PieChartComponent
            icons={<ClsIcons />}
            title="CLS"
            tooltipText="CLS"
            data={ClsData}
            colors={ClsColors}
          />
        </div>
      </div>
      <Tab.Container defaultActiveKey='all' activeKey={activeVitalsTab} onSelect={(key) => setActiveVitalsTab(key)}>
        <div className='link-tab-block'>
          <Nav variant="pills" className='link-tab-list'>
            {isArrayValid(tabItems)?.map((item, index) => (
              <Nav.Item key={index}>
                <Nav.Link eventKey={item?.key}>{item?.label}</Nav.Link>
              </Nav.Item>
            ))}
          </Nav>
        </div>
        <Tab.Content>
          <Tab.Pane eventKey="all"><AllTableData/></Tab.Pane>
          <Tab.Pane eventKey="fcp"><AllTableData name="FCP"/></Tab.Pane>
          <Tab.Pane eventKey="lcp"><AllTableData name="LCP"/></Tab.Pane>
          <Tab.Pane eventKey="tbt"><AllTableData name="TBT"/></Tab.Pane>
          <Tab.Pane eventKey="cls"><AllTableData name="CLS"/></Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </div>
  )
}

export default CoreWebVitalsTab
