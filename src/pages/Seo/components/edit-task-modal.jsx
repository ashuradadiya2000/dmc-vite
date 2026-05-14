import React from 'react'
import DatePicker from 'react-multi-date-picker'

const EditTaskModal = () => {

  return (
    <div className="modal-body">
      <form>
        <div className="form-group mb-3">
          <label className="form-label">Url</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter url"
            // value={addToken?.developer_token ?? ''}
            // onChange={handleChangeFields}
            name="url"
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">Old Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Old title"
            // value={addToken?.developer_token ?? ''}
            // onChange={handleChangeFields}
            name="old_title"
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">New Title</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter New title"
            // value={addToken?.developer_token ?? ''}
            // onChange={handleChangeFields}
            name="new_title"
          />
        </div>
        <div className="form-group mb-3">
          <label className="form-label">Update Date</label>
          {/* <input
            type="date"
            className="form-control"
            placeholder="Enter select date"
            // value={addToken?.developer_token ?? ''}
            // onChange={handleChangeFields}
            name="date"
          /> */}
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
        <button className="btn btn-primary btn-sm min-w-100" type="submit">Submit</button>
      </div>
    </div>
  )
}

export default EditTaskModal
