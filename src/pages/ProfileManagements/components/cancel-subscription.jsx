import React from 'react';
import ToggleButtonGroups from '../../../components/ToggleButtonGroup';
import { Form } from 'react-bootstrap';

const CancelSubscription = () => {
  const likelyPosition = [
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '10', value: '10' },
  ];

  return (
    <div className="cancel-subscription-block">
      <h6 className='text-center mb-4'>Dharmesh, we're sorry to see you go! <strong>Are you sure, you want to cancel?</strong></h6>
      <div className='row g-4 mb-4'>
        <div className='col-md-6'>
          <div className="card">
            <div className="card-body">
              <h4>Here's what you lose if you cancel</h4>
              <ul className='ul-list'>
                <li><i className="ri-close-fill"></i>Constant SERP Control</li>
                <li><i className="ri-close-fill"></i>Google Data Studio</li>
                <li><i className="ri-close-fill"></i>Your website health status</li>
                <li><i className="ri-close-fill"></i>Backink profile monitoring</li>
                <li><i className="ri-close-fill"></i>Insights on your competitors activity</li>
                <li><i className="ri-close-fill"></i>Alerts about any modifications on your site</li>
              </ul>
            </div>
          </div>
        </div>
        <div className='col-md-6'>
          <div className="card">
            <div className="card-body">
              <h4>How about $30 off your next bill?</h4>
              <div className='sort-info'>A whole bunch of new SC Ranking tools are coming, and we don't want you to miss them. Grab your discount now and stay tuned-we hope to get your feedback once the new tools go live.</div>
              <button className='btn btn-primary btn-sm'>Accept $30 Discount</button>
            </div>
          </div>
        </div>
      </div>
      <div className="important-content">
        <h6>** Important **</h6>
        <div className='sort-info'>By canceling your enterprise10000 plan, you will lose your account, your data, and all features associated with your plan.</div>
        <button className='btn btn-primary btn-sm'>Nevermind! Take me back to my account.</button>
      </div>
      <div className="card reason-block">
        <div className="card-body">
          <div className='row g-4'>
            <div className='col-md-4'>
              <p>Please share your reason for leaving</p>
            </div>
            <div className='col-md-8'>
              <div className="radio-block">
                <Form.Check label="SE Ranking is slow and buggy" name="group1" type='radio' id="1" />
                <Form.Check label="The data that SE Ranking provides is not reliable" name="group1" type='radio' id="2" />
                <Form.Check label="SE Ranking support wasn't responsive or didn't help" name="group1" type='radio' id="3" />
                <Form.Check label="SE Ranking is too expensive" name="group1" type='radio' id="4" />
                <Form.Check label="SE Ranking does not have the features I need" name="group1" type='radio' id="5" />
                <Form.Check label="Our business is seasonal" name="group1" type='radio' id="6" />
                <Form.Check label="I want to change billing details or redeem a coupon" name="group1" type='radio' id="7" />
                <Form.Check label="SE Ranking is too difficult to use" name="group1" type='radio' id="8" />
                <Form.Check label="The project that I needed SE Ranking for is over" name="group1" type='radio' id="9" />
                <Form.Check label="We have not adopted the product" name="group1" type='radio' id="10" />
                <Form.Check label="We're no longer in business" name="group1" type='radio' id="11" />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className='row g-4'>
            <div className='col-md-4'>
              <p>Which other solution will you use now?</p>
            </div>
            <div className='col-md-8'>
              <div className="form-group">
                <input
                  placeholder="Start typing..."
                  type="text"
                  className="form-control"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className='row g-4'>
            <div className='col-md-4'>
              <p>How likely are you to return?</p>
            </div>
            <div className='col-md-8'>
              <div className="likely-block radio-block">
                {likelyPosition && likelyPosition?.length > 0 && likelyPosition?.map((ele, i) => {
                  return (
                    <>
                      <Form.Check label={ele?.label} name="group1" type='radio' id={`check${i + 1}`} />
                    </>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className='row g-4'>
            <div className='col-md-4'>
              <p>What could we have done better to make you stay?</p>
            </div>
            <div className='col-md-8'>
              <div className="form-group">
                <input
                  placeholder="Start typing..."
                  type="text"
                  className="form-control"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className='action-block'>
            <Form.Check
              type="checkbox"
              id="checkbox-1"
              label="I understand that by proceeding, I will lose access to our account, including all data and records since joining."
            />
            <div className='action-btn'>
              <button className='btn btn-danger btn-sm'>Cancel my account</button>
              <button className='btn btn-primary btn-sm'>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CancelSubscription
