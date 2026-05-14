import React, { useEffect, useState } from 'react';
import AvatarImg from '../../../../assets/images/default-avatar.png';
import { Col, Row, Spinner } from 'react-bootstrap';
import FormInput from '../../../../components/form-input';
import ChangePassword from './change-password';
import SearchSelect from '../../../../components/select';
import ReactCountryFlag from 'react-country-flag';
import PhoneInput from 'react-phone-input-2';
import { countryDataList, stateDataList, userProfileData } from '../data';
import PhoneInputBox from '../../../../components/phone-number';

const EditProfileDetail = () => {
  const [file, setFile] = useState("");
  const [profileDetails, setProfileDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [selectedState, setSelectedState] = useState([]);
  const [errors, setErrors] = useState({});
  const [contact, setContact] = useState({});
  const [countryData, setCountryData] = useState('');


  useEffect(() => {
    let obj = {
      first_name: userProfileData?.first_name,
      last_name: userProfileData?.last_name,
      email: userProfileData?.email,
      phone: userProfileData?.phone,
      address: userProfileData?.address,
      city: userProfileData?.city,
      pincode: userProfileData?.pincode,
      company_name: userProfileData?.company_name,
      gst: userProfileData?.gst,
      profile_url: userProfileData?.profile_url,
      phone: userProfileData?.phone_code + ' ' + userProfileData?.phone,
      phone_code: userProfileData?.phone_code
    };
    setProfileDetails(obj);
    setContact({
      phone_code: userProfileData?.phone_code,
      phone: userProfileData?.phone
    })
    setCountry(countryDataList);
    const countryObj = countryDataList.find((ele) => ele?.id == userProfileData?.country_id);
    setSelectedCountry(countryObj);
    setStateList(stateDataList);
    let selected = stateDataList?.find((el) => el?.id == userProfileData?.state_id);
    setSelectedState(selected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfileData]);

  const handleSelectCountry = (obj) => {
    setSelectedState(null);
    setSelectedCountry(obj);
  };

  const handleChangeFields = (e) => {
    setProfileDetails({ ...profileDetails, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="card">
        <div className="card-body p-4">
          <div id="edit-profile-form">
            <div className="user-block">
              <Row className="mb-5 g-4">
                <Col md={6}>
                  <div className="profile-img">
                    <div className="upload-image">
                      <div className="upload-icon">
                        <img
                          className="profile-user-img"
                          src={file && file?.length ? URL.createObjectURL(file[0]) : profileDetails?.profile_url ? profileDetails?.profile_url : AvatarImg}
                        />
                      </div>
                      <div className="from-group profile-img-edit">
                        <label htmlFor="image" className="form-label mb-0">
                          <i className="ri-pencil-fill font-size-16"></i>
                        </label>
                        <input
                          type="file"
                          id="image"
                          className="mb-2"
                          hidden
                          accept="image/jpeg, image/png, image/jpg, image/gif, image/svg+xml, image/webp"
                          onChange={(e) => setFile(e.target.files)}
                        />
                      </div>
                    </div>
                    <div className="profile-name">
                      <h5 className="username">
                        {userProfileData?.first_name} {userProfileData?.last_name}
                      </h5>
                      <span>{userProfileData?.roles[0]?.name === 'sub_assign_user' ? 'Admin' : userProfileData?.roles[0]?.name?.replaceAll("_", " ")}</span>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="text-md-end">
                    <div className="from-group mb-4">
                      <label htmlFor="image" className="form-label mb-0 btn btn-primary">
                        <i className="ri-add-line me-2 font-size-18"></i>Upload New Photo
                      </label>
                      <input
                        type="file"
                        id="image"
                        className="mb-2"
                        hidden
                        onChange={(e) => setFile(e.target.files)}
                      />
                    </div>
                    <div className="note-text">
                      Upload a new avatar.
                      <br /> Maximum upload size is 5 MB
                    </div>
                  </div>
                </Col>
              </Row>
              <Row>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="First Name"
                    mandatory="*"
                    type="text"
                    placeholder="First Name"
                    name="first_name"
                    value={profileDetails?.first_name ?? ''}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.first_name)}
                    error={
                      errors &&
                      errors?.first_name && (
                        <small className="text-danger">{errors?.first_name}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="Last Name"
                    mandatory="*"
                    type="text"
                    placeholder="Last Name"
                    name="last_name"
                    value={profileDetails?.last_name ?? ''}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.last_name)}
                    error={
                      errors &&
                      errors?.last_name && (
                        <small className="text-danger">{errors?.last_name}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="Email Address"
                    mandatory="*"
                    type="email"
                    id="email"
                    placeholder="Enter Email"
                    name="email"
                    value={profileDetails?.email ?? ''}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.email)}
                    error={
                      errors &&
                      errors?.email && <small className="text-danger">{errors?.email}</small>
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <div className="mb-3 form-group">
                    <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                    <div className='w-100 position-relative'>
                      <div className='input-group'>
                        <PhoneInputBox
                          value={profileDetails?.phone ?? ''}
                          onChange={(value, data, event, formattedValue) => {
                            setContact({
                              phone_code: data?.dialCode,
                              phone: formattedValue
                            })
                          }}
                        />
                      </div>
                      {errors && (errors?.phone || errors?.phone_code) && (
                        <small className="text-danger">
                          {errors?.phone || errors?.phone_code}
                        </small>
                      )}
                    </div>
                  </div>
                </Col>
                <Col xs={12} xl={6}>
                  <div className="mb-3 form-group">
                    <label className="form-label">Select Country</label>
                    <div className="w-100 position-relative">
                      <SearchSelect
                        options={country || []}
                        getOptionLabel={(opt) => opt.name}
                        getOptionValue={(opt) => opt.name}
                        onChange={(obj) => {
                          handleSelectCountry(obj);
                        }}
                        placeholder="Select Country..."
                        value={selectedCountry ?? ''}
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
                      />
                      {errors &&
                        errors?.country_id && (
                          <small className="text-danger">Country is required</small>
                        )}
                    </div>
                  </div>
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="Address"
                    type="text"
                    placeholder="Enter Address"
                    name="address"
                    value={profileDetails?.address}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.address)}
                    error={
                      errors &&
                      errors?.address && (
                        <small className="text-danger">{errors?.address}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <div className="mb-3 form-group">
                    <label className="form-label">Select state</label>
                    <div className="w-100 position-relative">
                      <SearchSelect
                        options={stateList || []}
                        getOptionLabel={(opt) => opt?.name}
                        getOptionValue={(opt) => opt?.name}
                        onChange={(obj) => {
                          setSelectedState(obj);
                        }}
                        value={selectedState ?? ''}
                        placeholder="Select State"
                      />
                    </div>
                  </div>
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="City"
                    type="text"
                    placeholder="Enter City"
                    name="city"
                    value={profileDetails?.city}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.city)}
                    error={
                      errors &&
                      errors?.city && (
                        <small className="text-danger">{errors?.city}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="pincode"
                    type="text"
                    placeholder="Enter pincode"
                    name="pincode"
                    value={profileDetails?.pincode}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.pincode)}
                    error={
                      errors &&
                      errors?.pincode && (
                        <small className="text-danger">{errors?.pincode}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="company name"
                    type="text"
                    placeholder="Enter company name"
                    name="company_name"
                    value={profileDetails?.company_name}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.company_name)}
                    error={
                      errors &&
                      errors?.company_name && (
                        <small className="text-danger">{errors?.company_name}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} xl={6}>
                  <FormInput
                    label="GST Number"
                    type="text"
                    placeholder="Enter GST Number"
                    name="gst"
                    value={profileDetails?.gst}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.gst)}
                    error={
                      errors &&
                      errors?.gst && (
                        <small className="text-danger">{errors?.gst}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} className="text-end">
                  <button className='btn btn-primary btn-sm' disabled={loading || userProfileData?.is_active == 0 || userProfileData?.is_active == 3} type="submit" >
                    Save Changes {loading && <Spinner animation="border" size='sm' className="ms-2" />}
                  </button>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </div>
      <div className="card mb-0">
        <div className="card-body p-4">
          <ChangePassword />
        </div>
      </div>
    </>
  );
};

export default EditProfileDetail;
