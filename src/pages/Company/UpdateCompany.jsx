import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from "react-redux";
import { getAllCountryList } from '../../services/common';
import { featchCompanyId, updateCompany } from '../../services/company';
import SearchSelect from '../../components/select';
import { Spinner } from 'react-bootstrap';
import ReactCountryFlag from 'react-country-flag';
import { errorToast, isValidDomainUrl } from '../../helper';
import AvatarImg from '../../assets/images/default-avatar.png';
import PhoneInputBox from '../../components/phone-number';

export default function UpdateCompany({ companyId, setIsUpdated, setShowUpdate }) {
  const [companyNameUpdate, setCompanyNameUpdate] = useState('');
  const [contactEmailUpdate, setContactEmailUpdate] = useState('');
  const [contactUpdate, setContactUpdate] = useState({
    country_code: '',
    phone: ''
  });
  const [addressUpdate, setAddressUpdate] = useState('');
  const [websiteUrlUpdate, setWebsiteUrlUpdate] = useState('');
  const [logoUrlUpdate, setLogoUrlUpdate] = useState('');
  const [companyNameError, setCompanyNameError] = useState('');
  const [contactEmailError, setContactEmailError] = useState('');
  const [contactNumberError, setContactNumberError] = useState('');
  const [countryError, setCountryError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [websiteUrlError, setWebsiteUrlError] = useState('');
  const [countrys, setCountrys] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isUpdating, setUpdating] = useState(false);
  const { token } = useSelector((state) => state.user);
  const [updateData, setUpdateData] = useState('');

  useEffect(() => {
    if (companyId === null || companyId === '' || companyId === undefined) return;
    fetchCompanyById();
    // eslint-disable-next-line react-hooks/exhaustive-deps        
  }, [companyId, token])

  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList()
      if (status === 200) {
        setCountrys(data?.data?.countries)
      }
    } catch (error) {
      errorToast(error);
    }
  };
  useEffect(() => {
    getAllCountries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])


  const fetchCompanyById = async () => {
    const { data, status } = await featchCompanyId(companyId);
    if (status === 200) {
      setSelectedCountry(data?.data?.country)
      setCompanyNameUpdate(data?.data?.name);
      setContactEmailUpdate(data?.data?.email);
      setAddressUpdate(data?.data?.address);
      setWebsiteUrlUpdate(data?.data?.url);
      setUpdateData(data?.data);
      setContactUpdate({
        country_code: data?.data?.country_code,
        phone: data?.data?.phone
      })
    }
  }

  function isValid() {
    let isValid = true
    if (companyNameUpdate === "") {
      isValid = false
      setCompanyNameError("Please fill this required field !")
    } else {
      setCompanyNameError("")
    }
    if (contactEmailUpdate === "") {
      isValid = false
      setContactEmailError(" Please fill this required field !")
    } else {
      setContactEmailError("")
    }

    if (contactUpdate === "" || contactUpdate.phone == null) {
      isValid = false
      setContactNumberError(" Please fill this required field !")
    } else {
      setContactNumberError("")
    }

    if (selectedCountry === "") {
      isValid = false
      setCountryError(" Please fill this required field !")
    } else {
      setCountryError("")
    }

    if (addressUpdate === "") {
      isValid = false
      setAddressError(" Please fill this required field !")
    } else {
      setAddressError("")
    }
    // if (websiteUrlUpdate === "") {
    //   isValid = false
    //   setWebsiteUrlError(" Please fill this required field !")
    // } else {
    //   setWebsiteUrlError("")
    // }
    if (!websiteUrlUpdate) {
      isValid = false;
      setWebsiteUrlError("Please fill this required field!");
    } else if (!isValidDomainUrl(websiteUrlUpdate)) {
      isValid = false;
      setWebsiteUrlError("Please enter a valid url (e.g., https://example.com)");
    } else {
      setWebsiteUrlError("");
    }
    return isValid
  }

  const handleUpdateCompany = async (event) => {
    event.preventDefault();
    try {
      setUpdating(true);
      if (isValid()) {
        const formData = new FormData();
        formData.append('name', companyNameUpdate)
        if (logoUrlUpdate && logoUrlUpdate[0]) {
          formData.append('logo', logoUrlUpdate[0])
        }
        formData.append('email', contactEmailUpdate.toLowerCase().trim())
        formData.append('country_code', contactUpdate.country_code)
        formData.append('phone', contactUpdate.phone)
        const countryId = countrys?.find((el) => (el?.id == selectedCountry?.id || el?.name === selectedCountry?.name))
        if (countryId?.id) {
          formData.append('country_id', countryId?.id)
        }
        formData.append('address', addressUpdate)
        formData.append('url', websiteUrlUpdate.replace(/\/+$/, ''))
        const { data, status } = await updateCompany(companyId, formData);
        if (status === 200) {
          setIsUpdated((state) => !state);
          toast.success(data?.message);
          setShowUpdate(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setUpdating(false);
    } catch (error) {
      setUpdating(false);
      errorToast(error);
    }
  }
  const handleFileRemove = () => {
    setLogoUrlUpdate('');
    document.getElementById('file-input').value = '';
  };
  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleUpdateCompany}>
          <div className="row">
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Company Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" id="basicpill-cstno-input"
                  placeholder="Company/Partner Name" value={companyNameUpdate} onChange={(e) => setCompanyNameUpdate(e.target.value)} />
                <small className="text-danger">{companyNameError}</small>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Company Email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" id="basicpill-cstno-input"
                  placeholder="arthur@digitalmarketing.com" value={contactEmailUpdate} onChange={(e) => setContactEmailUpdate(e.target.value)} />
                <small className="text-danger">{contactEmailError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Contact Number <span className="text-danger">*</span></label>
                <PhoneInputBox
                  value={contactUpdate?.phone}
                  onChange={(value, data, event, formattedValue) => {
                    setContactUpdate({
                      country_code: data?.countryCode,
                      phone: formattedValue
                    })
                  }}
                />
                <small className="text-danger">{contactNumberError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Countries <span className="text-danger">*</span></label>
                <SearchSelect
                  options={countrys || []}
                  getOptionLabel={(opt) => opt?.name}
                  getOptionValue={(opt) => opt?.name}
                  onChange={(obj) => {
                    setSelectedCountry(obj);
                  }}
                  placeholder="Select Country..."
                  formatOptionLabel={countrys => (
                    <div className="project-item">
                      <ReactCountryFlag countryCode={countrys?.country_code} svg title={countrys?.country_code}
                        style={{
                          width: "16px",
                          height: "16px",
                        }}
                      />
                      <span>{countrys?.name}</span>
                    </div>
                  )}
                  value={selectedCountry ?? ''}
                  maxMenuHeight={180}
                />
                <small className="text-danger">{countryError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Address <span className="text-danger">*</span></label>
                <input type="text" className="form-control" id="basicpill-cstno-input"
                  placeholder="Address" value={addressUpdate} onChange={(e) => setAddressUpdate(e.target.value)} />
                <small className="text-danger">{addressError}</small>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label" htmlFor="basicpill-cstno-input">Website Url <span className="text-danger">*</span></label>
                <input type="text" className="form-control" id="basicpill-cstno-input"
                  placeholder="Enter a URL (e.g., https://example.com)" value={websiteUrlUpdate} name="url" onChange={(e) => setWebsiteUrlUpdate(e.target.value)} />
                <small className="text-danger">{websiteUrlError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label w-100" htmlFor="basicpill-cstno-input">Logo</label>
                {/* <input type="file" className="form-control" id="basicpill-cstno-input" onChange={(e) => setLogoUrlUpdate(e.target.files)} /> */}
                <div className="attachment-input company-logo-block">
                  <div className="attachment-icon">
                    <img
                      className="profile-user-img"
                      src={logoUrlUpdate && logoUrlUpdate?.length ? URL.createObjectURL(logoUrlUpdate[0]) : updateData?.logo_url ? updateData?.logo_url : AvatarImg}
                    />
                  </div>
                  {logoUrlUpdate?.length > 0 ?
                    <button className='form-label' onClick={handleFileRemove}><i className="ri-close-fill"></i></button>
                    : <label htmlFor="file-input" className={`form-label mb-0`}>
                      <i className="ri-pencil-fill"></i>
                    </label>}
                  <input
                    className="form-control"
                    id="file-input"
                    type="file"
                    name="attachment"
                    accept=".jpeg, .png, .jpg, .svg, .pdf, .csv, .xlsx, .xls"
                    onChange={(e) => setLogoUrlUpdate(e.target.files)}
                    hidden
                  />
                </div>
                {/* <small>Upload a company logo. Maximum upload size is 5 MB</small><br/> */}
              </div>
            </div>
            <div className='col-lg-12 text-end'>
              <button className='btn btn-primary btn-sm' disabled={isUpdating} type="submit">
                Submit {isUpdating && <Spinner className="ms-2" size='sm' />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
