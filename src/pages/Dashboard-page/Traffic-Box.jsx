import React from 'react'

const TrafficConversionsBox = () => {
  return (
    <>
      <h6 className='dashboard-title-text'>TRAFFIC ACQUISITION <button className='btn btn-primary btn-sm'>Go to Analytics & Traffic</button></h6>
      <div className="row mb-4 g-3">
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#2d023d` }}>
            <span>Organic</span>
            <h5>199</h5>
          </div>
        </div>
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#892ba3` }}>
            <span>Paid</span>
            <h5>45</h5>
          </div>
        </div>
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#e2c8eb` }}>
            <span>Direct</span>
            <h5>10</h5>
          </div>
        </div>
      </div>
      <h6 className='dashboard-title-text'>CONVERSIONS <button className='btn btn-primary btn-sm'>Click here for more deatils</button></h6>
      <div className="row g-3">
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#2d023d` }}>
            <span>Organic</span>
            <h5>199</h5>
          </div>
        </div>
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#892ba3` }}>
            <span>Paid</span>
            <h5>45</h5>
          </div>
        </div>
        <div className="col-sm-6 col-md-4">
          <div className="card-box" style={{ "--bgcolor": `#e2c8eb` }}>
            <span>Direct</span>
            <h5>10</h5>
          </div>
        </div>
      </div>
    </>
  )
}

export default TrafficConversionsBox