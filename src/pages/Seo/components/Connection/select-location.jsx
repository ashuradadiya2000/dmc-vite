import React from 'react'
import SearchSelect from '../../../../components/select'

const SelectLocation = ({ setStep }) => {
  const handleChangeStep = () => {
    setStep('select_urls')
  }
  return (
    <>
      <div className='step-cards-block'>
        <div className='card-header'>
          <h6>Select Target Location</h6>
        </div>
        <div className='card-body'>
          <div className='target-location-block'>
            <h6>Select target location</h6>
            <div className='sort-dec'>
              <p>To start collecting ideas, select your target location.</p>
              <p>Google Search targeting:</p>
            </div>
            <SearchSelect
              // options={matrixData || []}
              getOptionLabel={(opt) => opt.label}
              getOptionValue={(opt) => opt.value}
              // onChange={onChange}
              // value={value ?? ''}
              placeholder="Select location"
              className="select-location-dropdown"
              maxMenuHeight={185}
            />
            <button className='btn btn-primary' onClick={handleChangeStep}>Continue</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default SelectLocation
