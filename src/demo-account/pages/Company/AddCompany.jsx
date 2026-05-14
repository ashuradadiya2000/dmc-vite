import React, { useState, useEffect } from 'react';
import SearchSelect from '../../../components/select';
import { Spinner } from 'react-bootstrap';
import ReactCountryFlag from 'react-country-flag';
import { countryDataList } from '../ProfileManagements/data';
import PhoneInputBox from '../../../components/phone-number';

export default function AddCompany({ isProcessing }) {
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
   const handleAddCompany = (event) => {
      event.preventDefault();
      if (isProcessing) return;
      return;
   };

   useEffect(() => {
      setCountry(countryDataList);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [countryDataList])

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
                        <label className="form-label">Logo <span className="text-danger">*</span></label>
                        <input
                           type="file"
                           className="form-control"
                           accept="image/*"
                           onChange={(e) => setLogoUrl(e.target.files)}
                        />
                        {/* <small>Upload a company logo. Maximum upload size is 5 MB</small><br/> */}
                        <small className="text-danger">{imageError}</small>
                     </div>
                  </div>
                  <div className="col-lg-6">
                     <div className="mb-3">
                        <label className="form-label">Company Email <span className="text-danger">*</span></label>
                        <input type="email" className="form-control" placeholder="test@test.com" value={contactEmail ?? ''} onChange={(e) => setContactEmail(e.target.value)} />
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
                        <label className="form-label">Countrys <span className="text-danger">*</span></label>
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
                           placeholder="Address" value={address ?? ''} onChange={(e) => setAddress(e.target.value)} />
                        <small className="text-danger">{addressError}</small>
                     </div>
                  </div>

                  <div className="col-lg-6">
                     <div className="mb-3">
                        <label className="form-label">Website Url <span className="text-danger">*</span></label>
                        <input type="url" className="form-control"
                           placeholder="companydomain.com" value={websiteUrl ?? ''} onChange={(e) => setWebsiteUrl(e.target.value)} />
                        <small className="text-danger">{websiteUrlError}</small>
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
