import { Splide, SplideSlide } from '@splidejs/react-splide';
import React, { useEffect, useState } from 'react'
import { getFaviconUrl } from '../../../../helper';

const ProjectSliderCard = () => {
  const [tempData, setTeamData] = useState([]);

  const teamProjectData = [{
    name: 'Peter Davis',
    role: 'SEO Project Manager',
    projectCount: 15,
    incomeCount: 15000
  },
  {
    name: 'Peter Davis',
    role: 'SEO Project Manager',
    projectCount: 20,
    incomeCount: 20000
  },
  {
    name: 'Peter Davis',
    role: 'Design Head',
    projectCount: 18,
    incomeCount: 25000
  }]

  useEffect(() => {
    setTeamData(teamProjectData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className='card card-body p-0'>
        <Splide options={{ gap: '1rem', perPage: 1, type: 'loop', autoplay: true, arrows: false, arrowPath: 'M23.478 21.5568H10.9243V18.4428H23.478L18.6633 13.3157L20.7311 11.1138L29.0757 19.9998L20.7311 28.8858L18.6633 26.6838L23.478 21.5568V21.5568Z', }} >
          <SplideSlide>
            <div className='banner-slide'>
              <div className="project-logo">
                <img src={getFaviconUrl("https://alinesme.com")} alt="" />
                <h6>Project Insight</h6>
              </div>
              <img src={require('../../../../assets/images/angry-banner-01.png')} alt="" className="slider-img" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='banner-slide'>
              <div className="project-logo">
                <img src={getFaviconUrl("https://alinesme.com")} alt="" />
                <h6>Project Insight</h6>
              </div>
              <img src={require('../../../../assets/images/angry-banner-01.png')} alt="" className="slider-img" />
            </div>
          </SplideSlide>
        </Splide>
      </div>
    </>
  )
}

export default ProjectSliderCard
