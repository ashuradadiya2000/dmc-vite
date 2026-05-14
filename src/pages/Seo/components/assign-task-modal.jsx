import React, { useState } from 'react'
import SearchSelect from '../../../components/select'
import DatePicker from 'react-multi-date-picker';

const AssignTaskModal = ({ handleAssignClose }) => {
  const [list, setList] = useState(null);

  const taskdata = [
    { value: 'title tag', label: "Title Tag" },
    { value: 'Meta Tag Optimization', label: "Meta Tag Optimization" },
    { value: 'Meta Discription', label: "Meta Discription" },
    { value: 'Site Content', label: "Site Content" },
    { value: 'Internal Linking', label: "Internal Linking" },
    { value: 'Image Optimization', label: "Image Optimization" },
  ]
  return (
    <div className="modal-body">
      <form>
        <div className="form-group mb-3">
          <label className="form-label">Select on-page factors to edit</label>
          <SearchSelect
            options={taskdata || []}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.value}
            value={list}
            placeholder="Select task"
            onChange={(val) => {
              setList(val)
            }}
            formatOptionLabel={(chartdata) => (
              <div className="item-name">
                {chartdata?.label}
              </div>
            )}
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">Select the condidate for task</label>
          <SearchSelect
            options={taskdata || []}
            getOptionLabel={(opt) => opt.label}
            getOptionValue={(opt) => opt.value}
            // value={list}
            placeholder="Select condidate task"
            // onChange={(val)=>{
            //   setList(val)
            // }}
            formatOptionLabel={(chartdata) => (
              <div className="item-name">
                {chartdata?.label}
              </div>
            )}
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">Select Deadiline</label>
          <div className='daterangepicker-block coupon-datepicker'>
            <DatePicker
              // name="redeem_by"
              minDate={new Date()}
              // value={values?.redeem_by}
              placeholder='Select date'
            // onChange={date =>{setFieldValue('redeem_by', date.format("YYYY-MM-DD")) }}
            />
          </div>
        </div>
      </form>
      <div className="action-btn text-end">
        <button className="btn btn-secondary btn-sm me-2" type="submit" onClick={handleAssignClose}>Close</button>
        <button className="btn btn-primary btn-sm" type="submit">Send to Trello</button>
      </div>
    </div>
  )
}

export default AssignTaskModal
