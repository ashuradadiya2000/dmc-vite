import React from 'react'
import { ApplePayIcons, GPayIcons, SettingsIcons, VisaIcons } from '../../../components/icons'

const PaymentMethod = () => {
  return (
    <>
      <div className='services-transaction-table payment-method-block'>
        <div className='card-header'>PAYMENT METHOD</div>
        <div className='card-body'>
          <div className="table-block">
            <div className='card-list'>
              <div className='card-img-content'>
                <div className='card-img'>
                  <VisaIcons />
                </div>
                <div className='card-dec'>
                  <h6>Credit or Debit Card (SP)</h6>
                  <span>Visa **** **** **** 8454 Exp 9/26</span>
                </div>
              </div>
              <div className='card-action'>
                <button className='btn btn-sm btn-primary'>Primary</button>
                <SettingsIcons />
              </div>
            </div>
            <div className='card-list'>
              <div className='card-img-content'>
                <div className='card-img'>
                  <ApplePayIcons />
                </div>
                <div className='card-dec'>
                  <h6>Credit or Debit Card (SP)</h6>
                  <span>Visa **** **** **** 8454 Exp 9/26</span>
                </div>
              </div>
              <div className='card-action'>
                <button className='btn btn-sm btn-primary'>Secondary</button>
                <SettingsIcons />
              </div>
            </div>
            <div className='card-list'>
              <div className='card-img-content'>
                <div className='card-img'>
                  <GPayIcons />
                </div>
                <div className='card-dec'>
                  <h6>Credit or Debit Card (SP)</h6>
                  <span>Visa **** **** **** 8454 Exp 9/26</span>
                </div>
              </div>
              <div className='card-action'>
                <button className='btn btn-sm btn-primary'>Secondary</button>
                <SettingsIcons />
              </div>
            </div>
            <div className='card-details-content text-end'>
              <button className='view-btn btn'><i className="ri-add-fill"></i></button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentMethod
