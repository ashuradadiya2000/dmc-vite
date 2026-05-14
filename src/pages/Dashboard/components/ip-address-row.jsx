import axios from 'axios';
import React, { useState } from 'react'

const IpAddressRow = ({ item }) => {
  const [ipAddress, setIpAddress] = useState("");

  const getIpAddress = async (obj) => {
    try {
      const { data, status } = await axios.get(`https://ipapi.co/${obj}/json/`);
      if (status === 200) {
        setIpAddress(data);
      }
    } catch (error) {
       
      // toast.error(error?.response?.data);
    }
  };
  return (
    <>
      <span className='ip-tooltip-block custom-tooltip'>
        {item?.signup_ip ? <>{item?.signup_ip}<div className="tooltip-icons" onClick={() => getIpAddress(item?.signup_ip)}>i</div></> : '-'}
        {ipAddress ? <div className='ip-tooltip hover-tooltip'>Location : {`${ipAddress?.city}, ${ipAddress?.region}, (${ipAddress?.country_name})`}</div> : ''}
      </span>
    </>
  )
}

export default IpAddressRow
