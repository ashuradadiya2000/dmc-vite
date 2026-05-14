import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from "react-redux";
import { getAllCountryList } from '../../services/common';
import { companyStore } from '../../services/company';
import SearchSelect from '../../components/select';
import { Spinner } from 'react-bootstrap';
import ReactCountryFlag from 'react-country-flag';
import { errorToast, isValidDomainUrl } from '../../helper';
import AvatarImg from '../../assets/images/default-avatar.png';
import PhoneInputBox from '../../components/phone-number';

export default function AddCompany({ setIsUpdated, setShowAdd, setIsProcessing, isProcessing }) {
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [address, setAddress] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [logoUrl, setLogoUrl] = useState();
  const [contact, setContact] = useState({});
  const [companyNameError, setCompanyNameError] = useState('');
  const [imageError, setImageError] = useState('');
  const [contactEmailError, setContactEmailError] = useState('');
  const [contactNumberError, setContactNumberError] = useState('');
  const [countryError, setCountryError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [websiteUrlError, setWebsiteUrlError] = useState('');
  const { token } = useSelector((state) => state.user);

  function isValid() {
    let isValid = true
    if (companyName === "") {
      isValid = false
      setCompanyNameError("Please fill this required field !")
    } else {
      setCompanyNameError("")
    }

    if (logoUrl === undefined || logoUrl === null || logoUrl === '') {
      isValid = false
      setImageError("Please upload a file smaller than 5 MB")
    } else {
      setImageError("")
    }
    if (contactEmail === "") {
      isValid = false
      setContactEmailError(" Please fill this required field !")
    } else {
      setContactEmailError("")
    }

    if (contact === "" || !contact?.phone || !contact?.country_code) {
      isValid = false
      setContactNumberError(" Please fill this required field !")
    } else {
      setContactNumberError("")
    }

    if (selectedCountry === null) {
      isValid = false
      setCountryError("Please fill this required field !")
    } else {
      setCountryError("")
    }

    if (address === "") {
      isValid = false
      setAddressError(" Please fill this required field !")
    } else {
      setAddressError("")
    }

    // if (websiteUrl === "") {
    //   isValid = false
    //   setWebsiteUrlError("Please fill this required field !")
    // } else {
    //   setWebsiteUrlError("");
    // }

    if (!websiteUrl) {
      isValid = false;
      setWebsiteUrlError("Please fill this required field!");
    } else if (!isValidDomainUrl(websiteUrl)) {
      isValid = false;
      setWebsiteUrlError("Please enter a valid url (e.g., https://example.com)");
    } else {
      setWebsiteUrlError("");
    }
    return isValid
  }

  const handleAddCompany = async (event) => {
    event.preventDefault();
    try {
      setIsProcessing(true);
      if (isValid()) {
        const formData = new FormData();
        if (logoUrl && logoUrl[0]) {
          formData.append('logo', logoUrl[0])
        }
        formData.append('name', companyName)
        formData.append('email', contactEmail.toLowerCase().trim())
        formData.append('country_id', selectedCountry.id)
        formData.append('address', address)
        formData.append('url', websiteUrl.replace(/\/+$/, ''))
        formData.append('country_code', contact.country_code)
        formData.append('phone', contact.phone)
        const { data, status } = await companyStore(formData);
        if (status === 200) {
          setIsUpdated((state) => !state);
          toast.success(data?.message);
          setShowAdd(false);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      errorToast(error);
      
    }
  }
  const getAllCountries = async () => {
    try {
      const { data, status } = await getAllCountryList()
      if (status === 200) {
        setCountry(data?.data?.countries)
      }
    } catch (error) {
      errorToast(error);
    }
  };
  useEffect(() => {
    getAllCountries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const handleFileRemove = () => {
    setLogoUrl('');
    document.getElementById('logo-input').value = '';
  };
  return (
    <>
      <div className="modal-body">
        <form onSubmit={handleAddCompany}>
          <div className="row">
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label">Company Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" placeholder="Company/Partner Name" value={companyName ?? ''} onChange={(e) => setCompanyName(e.target.value)} />
                <small className="text-danger">{companyNameError}</small>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label">Company Email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" name="email" placeholder="test@test.com" value={contactEmail ?? ''} onChange={(e) => setContactEmail(e.target.value)} />
                <small className="text-danger">{contactEmailError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label">Contact Number <span className="text-danger">*</span></label>
                <PhoneInputBox
                  value={contact?.phone ?? ''}
                  onChange={(value, data, event, formattedValue) => {
                    setContact({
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
                <label className="form-label">Countries <span className="text-danger">*</span></label>
                <SearchSelect
                  options={country || []}
                  getOptionLabel={(opt) => opt.name}
                  getOptionValue={(opt) => opt.name}
                  onChange={(obj) => {
                    setSelectedCountry(obj);
                  }}
                  placeholder="Select Country..."
                  formatOptionLabel={country => (
                    <div className="project-item">
                      <ReactCountryFlag countryCode={country?.country_code} svg title={country?.country_code}
                        style={{
                          width: "16px",
                          height: "16px",
                        }}
                      />
                      <span>{country?.name}</span>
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
                <label className="form-label">Address <span className="text-danger">*</span></label>
                <input type="text" className="form-control"
                  placeholder="Address" value={address ?? ''} name="address" onChange={(e) => setAddress(e.target.value)} />
                <small className="text-danger">{addressError}</small>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label">Website Url <span className="text-danger">*</span></label>
                <input type="text" className="form-control"
                  placeholder="Enter a URL (e.g., https://example.com)" value={websiteUrl ?? ''} name="url" onChange={(e) => setWebsiteUrl(e.target.value)} />
                <small className="text-danger">{websiteUrlError}</small>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mb-3">
                <label className="form-label w-100">Logo <span className="text-danger">*</span></label>
                {/* <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setLogoUrl(e.target.files)}
                /> */}
                <div className="attachment-input company-logo-block">
                  <div className="attachment-icon">
                    <img
                      className="profile-user-img"
                      src={logoUrl && logoUrl?.length ? URL.createObjectURL(logoUrl[0]) : logoUrl ? logoUrl : AvatarImg}
                    />
                  </div>
                  {logoUrl?.length > 0 ?
                    <button className='form-label' onClick={handleFileRemove}><i className="ri-close-fill"></i></button>
                    : <label htmlFor="logo-input" className={`form-label mb-0`}>
                      <i className="ri-pencil-fill"></i>
                    </label>}
                  <input
                    className="form-control"
                    id="logo-input"
                    type="file"
                    name="attachment"
                    accept="image/*"
                    onChange={(e) => setLogoUrl(e.target.files)}
                    hidden
                  />
                </div>
                {/* <small>Upload a company logo. Maximum upload size is 5 MB</small><br/> */}
                <small className="text-danger">{imageError}</small>
              </div>
            </div>
            <div className='col-lg-12 text-end'>
              <button className='btn btn-primary btn-sm' disabled={isProcessing} type="submit" >
                Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
