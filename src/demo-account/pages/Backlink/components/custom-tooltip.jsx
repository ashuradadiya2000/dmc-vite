import React from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import { HomePagesIcons, OtherPagesIcons } from '../../../../components/icons/icons'

const CustomTooltip = ({ homeCount, pagesCount, homeDec, pagesDec }) => {
  return (
    <>
      <OverlayTrigger
        key="tooltip"
        overlay={
          <Tooltip className="custom-tooltip backlink-tooltip" id="tooltip">
            <div className='backlink-tooltip-wrapper'>
              <div className='card-item'>
                <div className='left-content'>
                  <h3>{homeCount}</h3>
                  <span>{homeDec}</span>
                </div>
                <div className='card-icons' style={{ '--bg-color': '#DBE5FC' }}>
                  <HomePagesIcons />
                </div>
              </div>
              <div className='card-item'>
                <div className='left-content'>
                  <h3>{pagesCount}</h3>
                  <span>{pagesDec}</span>
                </div>
                <div className='card-icons' style={{ '--bg-color': '#DBE5FC' }}>
                  <OtherPagesIcons />
                </div>
              </div>
            </div>
          </Tooltip>
        }
      >
        <img src={require('../../../../assets/images/info-icon.png')} alt="" width={16} className='ms-1' />
      </OverlayTrigger>
    </>
  )
}

export default CustomTooltip
