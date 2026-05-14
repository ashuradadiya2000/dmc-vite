import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import PhoneInput from 'react-phone-input-2';
import SearchSelect from '../../../components/select';
import { Spinner } from 'react-bootstrap';
import { companyData } from './data';
import PhoneInputBox from '../../../components/phone-number';

export default function UpdateCompany() {
  const [companyNameUpdate, setCompanyNameUpdate] = useState('');
  const [contactEmailUpdate, setContactEmailUpdate] = useState('');
  const [contactUpdate, setContactUpdate] = useState({
    country_code: '',
    phone: ''
  });
  const [addressUpdate, setAddressUpdate] = useState('');
  const [websiteUrlUpdate, setWebsiteUrlUpdate] = useState('');
  const [logoUrlUpdate, setLogoUrlUpdate] = useState();
  const [companyNameError, setCompanyNameError] = useState('');
  const [contactEmailError, setContactEmailError] = useState('');
  const [contactNumberError, setContactNumberError] = useState('');
  const [countryError, setCountryError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [websiteUrlError, setWebsiteUrlError] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isUpdating, setUpdating] = useState(false);

  useEffect(() => {
    const dataList = companyData && companyData[0]
    setSelectedCountry(dataList?.country)
    setCompanyNameUpdate(dataList?.name);
    setContactEmailUpdate(dataList?.email);
    setAddressUpdate(dataList?.address);
    setWebsiteUrlUpdate(dataList?.url);
    setContactUpdate({
      country_code: dataList?.country_code,
      phone: dataList?.phone
    })
  }, [companyData]);

  function isValid() {
    let isValid = true;
    if (companyNameUpdate === "") {
      isValid = false;
      setCompanyNameError("Please fill this required field!");
    } else {
      setCompanyNameError("");
    }
    if (contactEmailUpdate === "") {
      isValid = false;
      setContactEmailError("Please fill this required field!");
    } else {
      setContactEmailError("");
    }
    if (!contactUpdate.phone) {
      isValid = false;
      setContactNumberError("Please fill this required field!");
    } else {
      setContactNumberError("");
    }
    if (!selectedCountry) {
      isValid = false;
      setCountryError("Please fill this required field!");
    } else {
      setCountryError("");
    }
    if (addressUpdate === "") {
      isValid = false;
      setAddressError("Please fill this required field!");
    } else {
      setAddressError("");
    }
    if (websiteUrlUpdate === "") {
      isValid = false;
      setWebsiteUrlError("Please fill this required field!");
    } else {
      setWebsiteUrlError("");
    }
    return isValid;
  }
  const handleUpdateCompany = async (event) => {
    event.preventDefault();
    try {
      setUpdating(true);
      if (isValid()) {
      }
      setUpdating(false);
    } catch (error) {
      setUpdating(false);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="modal-body">
      <form onSubmit={handleUpdateCompany}>
        <div className="row">
          {/* Company Name */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Company Name</label>
              <input type="text" className="form-control"
                placeholder="Company/Partner Name" value={companyNameUpdate}
                onChange={(e) => setCompanyNameUpdate(e.target.value)} />
              <small className="text-danger">{companyNameError}</small>
            </div>
          </div>
          {/* Logo Upload */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Logo</label>
              <input type="file" className="form-control"
                onChange={(e) => setLogoUrlUpdate(e.target.files)} />
            </div>
          </div>
          {/* Company Email */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Company Email</label>
              <input type="email" className="form-control"
                placeholder="arthur@digitalmarketing.com" value={contactEmailUpdate}
                onChange={(e) => setContactEmailUpdate(e.target.value)} />
              <small className="text-danger">{contactEmailError}</small>
            </div>
          </div>
          {/* Contact Number */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <PhoneInputBox
                value={contactUpdate.phone}
                onChange={(value, data, event, formattedValue) => {
                  setContactUpdate({
                    country_code: data?.countryCode,
                    phone: formattedValue
                  });
                }}
              />
              <small className="text-danger">{contactNumberError}</small>
            </div>
          </div>
          {/* Country Selection */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Country</label>
              <SearchSelect
                options={companyData.map(comp => comp.country)} // use static country data
                getOptionLabel={(opt) => opt.name}
                getOptionValue={(opt) => opt.name}
                onChange={(obj) => setSelectedCountry(obj)}
                placeholder="Select Country..."
                value={selectedCountry}
                maxMenuHeight={180}
              />
              <small className="text-danger">{countryError}</small>
            </div>
          </div>
          {/* Address */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input type="text" className="form-control"
                placeholder="Address" value={addressUpdate}
                onChange={(e) => setAddressUpdate(e.target.value)} />
              <small className="text-danger">{addressError}</small>
            </div>
          </div>
          {/* Website URL */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label className="form-label">Website URL</label>
              <input type="url" className="form-control"
                placeholder="https://partner.com" value={websiteUrlUpdate}
                onChange={(e) => setWebsiteUrlUpdate(e.target.value)} />
              <small className="text-danger">{websiteUrlError}</small>
            </div>
          </div>
          <div className='col-lg-12 text-end'>
            <button className='btn btn-primary btn-sm' disabled={isUpdating} >
              Submit {isUpdating && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
