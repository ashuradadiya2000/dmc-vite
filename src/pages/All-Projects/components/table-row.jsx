import React from 'react'
import { formatCash, renderRateChange } from '../../../helper'

const TableRow = ({ reporting, item, currentUsers, previousUsers, totalUser }) => {
  return (
    <>
      {reporting == 'true' ? <>
        {item?.is_ga4 == 0 || item?.project_con_token?.ga_property_id == null ? '-' : <>
          {currentUsers == null ? <div className='plane-image'><img src={require('../../../assets/images/plane-takeoff-color.gif')} alt="" /></div> : currentUsers ? formatCash(currentUsers) : 0}
          {renderRateChange(currentUsers, previousUsers, totalUser)}
        </>}
      </> : '-'}
    </>
  )
}

export default TableRow
