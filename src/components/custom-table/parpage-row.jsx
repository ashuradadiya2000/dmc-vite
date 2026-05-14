import React from 'react'

const TableParpageSelect = ({ value, onChange, option, className = '', disabled }) => {
  return (
    <div className='show-pagination-block'>
      <select className={"form-control form-select " + (className)} onChange={onChange} value={value} disabled={disabled}>
        {option && option.length > 0 && option?.map((ele, i) => {
          return (
            <option key={i} value={ele}>{ele}</option>
          )
        })}
      </select>
    </div>
  )
}

export default TableParpageSelect