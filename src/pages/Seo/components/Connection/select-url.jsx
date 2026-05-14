import React, { useState } from 'react'
import { Nav, Tab } from 'react-bootstrap';
import AutoImportTable from './auto-import-table';
import GscTable from './gsc-table';
import ManualUrl from './manual-url';

const SelectUrl = ({ setStep }) => {
  const [activeTab, setActiveTab] = useState('auto_import');

  return (
    <>
      <div className='step-cards-block'>
        <div className='card-header'>
          <h6>Select URLs to Check</h6>
        </div>
        <div className='card-body'>
          <div className='urls-check-block'>
            <Tab.Container activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
              <Nav variant="pills">
                <Nav.Item>
                  <Nav.Link eventKey="auto_import"><span>Auto Import</span></Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="manual"><span>Manual</span></Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="gsc"><span>Gsc</span></Nav.Link>
                </Nav.Item>
              </Nav>
              <Tab.Content>
                <Tab.Pane eventKey="auto_import">
                  <AutoImportTable />
                </Tab.Pane>
                <Tab.Pane eventKey="manual">
                  <ManualUrl />
                </Tab.Pane>
                <Tab.Pane eventKey="gsc">
                  <GscTable setStep={setStep} />
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </div>
        </div>
      </div>
    </>
  )
}

export default SelectUrl
