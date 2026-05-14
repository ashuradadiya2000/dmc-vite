import React, { useEffect, useState } from 'react'
import { isArrayValid } from '../../../helper'
import { BingIcons, GoogleIcons} from '../../../components/icons/icons'
import ReactCountryFlag from 'react-country-flag'
import { Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const CountryCard = ({ countryList }) => {
  const [iconList, setIconList] = useState({});
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  useEffect(() => {
    if (countryList?.length > 0) {
      const engineList = countryList?.map(item => item?.search_engine);
      const googleIcons = (engineList.includes(1) || engineList.includes(2)) && <GoogleIcons width={18} />;
      const bingIcons = (engineList.includes(3) || engineList.includes(4)) && <BingIcons width={18} />;
      setIconList({ googleIcons, bingIcons });
    }
  }, [countryList]);

  return (
    <>
      <div className='card-project-name'>
        <div className='row'>
          <div className='col-md-3'>
            <div className='card-item'>{project_name ? <Link to={project_name} target='_blank' style={{ cursor: "pointer" }} className='custom-tooltip'>
              <i className="ri-link"></i>
              <span className="hover-tooltip">{project_name}</span>
            </Link> : ''} {project_name?.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')}
            </div>
          </div>
          <div className='col-md-7'>
            <div className='country-card-item'>
              {isArrayValid(countryList)?.map((item,index) => {
                return (
                  <div className='country-item' key={index}>
                    <div className="se-flag">
                      <ReactCountryFlag countryCode={item?.countryCode} svg title={item?.countryCode}
                        style={{
                          width: "18px",
                          height: "18px",
                        }}
                      />
                    </div>{item?.region?.split(',').join(', ')}
                  </div>
                )
              })}
            </div>
          </div>
          <div className='col-md-2'>
            <div className='engine-device-radio-btn'>
              {iconList?.googleIcons && <Form.Check
                inline
                label={iconList?.googleIcons}
                name={`device_${1}`}
                id={`device_1_${1}`}
              />}
              {iconList?.bingIcons && <Form.Check
                inline
                label={iconList?.bingIcons}
                name={`device_${2}`}
                id={`device_2_${2}`}
              />}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CountryCard
