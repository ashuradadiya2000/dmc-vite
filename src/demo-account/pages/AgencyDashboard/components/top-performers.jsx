import React, { useState } from 'react'
import { CrownIcons, RocketIcons, TopPerformersIcons } from '../../../../components/icons/icons'
import SearchSelect from '../../../../components/select';
import { keywordTopPositions } from '../../../../pages/AgencyDashboard/components/project-chart/dropdown-menu';
import { getFaviconUrl } from '../../../../helper';

const TopPerformers = () => {
  const [selectPositions, setSelectPositions] = useState({ label: "Top 1", value: 'top_one' });

  const PerformerTooltip = ({ url, count, description, trophy }) => {
    return (
      <div className='performers-tooltip'>
        <div className='card-item'>
          <span>{url}</span>
          <h6>{count}</h6>
          <p>{description}</p>
        </div>
        <img src={require(`../../../../assets/images/agency-icons/${trophy}.png`)} alt={`${trophy}`} />
      </div>
    );
  };
  return (
    <div className='top-performers-block'>
      <div className='title-list-block flex-wrap'>
        <h5 className='mb-0'><TopPerformersIcons />Top Performers</h5>
      </div>
      <div className='card card-body pb-0'>
        <div className='title-list-block flex-wrap'>
          <h6 className='performers-label'><img src={require("../../../../assets/images/happy.webp")} alt="" /> Metamorphosis Performance is Cruising at Altitude!</h6>
          <SearchSelect
            options={keywordTopPositions || ""}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.value}
            onChange={(obj) => {
              setSelectPositions(obj);
            }}
            value={selectPositions ?? ''}
            placeholder="Select Positions"
            className="chart-dropdown-range ms-auto"
          />
        </div>
        <div className="performers-chart-block">
          <div className='performers-card'>
            <div className="card-items rocket-3">
              <PerformerTooltip
                url="www.demo3.com"
                count="30"
                description="Keywords ranked on top"
                trophy="bronze-trophy"
              />
              <div className='rocket-img'>
                <RocketIcons image={getFaviconUrl("https://www.demo.com")} />
                <img src={require('../../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
              </div>
            </div>
            <img src={require('../../../../assets/images/agency-icons/rocket-box3.png')} alt="" className="rocket-box" />
          </div>
          <div className='performers-card'>
            <div className="card-items rocket-1">
              <PerformerTooltip
                url="www.demp1.com"
                count="80"
                description="Keywords ranked on top"
                trophy="gold-trophy"
              />
              <div className='rocket-img'>
                <div className='crown-img'>
                  <CrownIcons />
                </div>
                <RocketIcons image={getFaviconUrl("https://www.demo.com")} />
                <img src={require('../../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
              </div>
            </div>
            <img src={require('../../../../assets/images/agency-icons/rocket-box1.png')} alt="" className="rocket-box" />
          </div>
          <div className='performers-card'>
            <div className="card-items rocket-2">
              <PerformerTooltip
                url="www.demo2.com"
                count="50"
                description="Keywords ranked on top"
                trophy="silver-trophy"
              />
              <div className='rocket-img'>
                <RocketIcons image={getFaviconUrl("https://www.demo.com")} />
                <img src={require('../../../../assets/images/agency-icons/smoke-fire.webp')} alt="" className='fire-img' />
              </div>
            </div>
            <img src={require('../../../../assets/images/agency-icons/rocket-box2.png')} alt="" className="rocket-box" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopPerformers
