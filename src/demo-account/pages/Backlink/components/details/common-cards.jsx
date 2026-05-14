import React from 'react'
import { formatCash } from '../../../../../helper'
import CustomProgressBar from '../../../../../components/custom-progressbar'
import { PlaneGreenIcons, PlaneRedIcons } from '../../../../../components/icons/icons'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import moment from 'moment'
import CustomTooltip from '../../../../../pages/Backlink/components/custom-tooltip'

export const BacklinksDetailsCard = ({ icon: Icon, title, count, subTitle, tooltipData, upDownCount, compareItem}) => {
  const upDownData = <sup className={count - upDownCount >= 0 ? 'text-green' : 'text-red'}>{count - upDownCount >= 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />}{count - upDownCount}</sup>

  const progressValue = ((count - upDownCount) / upDownCount) * 100
  const progressCount = progressValue >= 0 ? progressValue : (progressValue * -1);
  
  return (
    <>
      <div className='card-item'>
        <div className='card-image'>
          <Icon />
        </div>
        <div className='card-content'>
          <div className='card-header-block'>
            <span>{title}</span>
            <div className='title-header'>
              <h5>{formatCash(count)}
                <OverlayTrigger
                  key="tooltip"
                  overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{moment(compareItem?.date)?.format("DD MMM YYYY")}</Tooltip>}
                >
                  <span>{upDownCount ? upDownData : ''}</span>
                </OverlayTrigger></h5>
              {tooltipData && <sub>
                {/* <span>{subTitle}</span> */}
                <CustomTooltip
                  homeCount={tooltipData?.homeCount}
                  homeDec={tooltipData?.homeDec}
                  pagesCount={tooltipData?.pagesCount}
                  pagesDec={tooltipData?.pagesDec}
                />
              </sub>
              }
            </div>
          </div>
          <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
            <span>{progressValue?.toFixed(2)}%</span>
            <div className="progress">
              <CustomProgressBar progress={progressCount} hoverTooltip={false} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export const ToxicDetailsCard = ({ title, count, upDownCount, CountColor, color, perceValue }) => {
  return (
    <>
      <div className='card-item' style={{ '--count-color': CountColor, '--color': color }}>
        <div className='card-content'>
          <span>{title}</span>
          <div className='title-header'>
            <h5>{formatCash(count)}
              {/* <sup>{upDownCount}</sup> */}
            </h5>
          </div>
        </div>
        {/* <div className='percentage-value'>
          {perceValue}
        </div> */}
      </div>
    </>
  )
}