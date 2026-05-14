import React, { useEffect, useState } from "react";
import { profileDetail, profilePasswordReset, updateProfileDetail, } from "../../../services/profile";
import { authStorage } from "../../../helper/auth";
import { useDispatch, useSelector } from "react-redux";
import { SAVE_USER_INFO } from "../../../redux/constants/actionTypes";
import AvatarImg from "../../../assets/images/default-avatar.png";
import { Col, Row, Spinner } from "react-bootstrap";
import FormInput from "../../../components/form-input";
import { toast } from "react-toastify";
import SearchSelect from "../../../components/select";
import { getAllCountryList } from "../../../services/common";
import { CheckSubscription, errorToast, useToggle } from "../../../helper";
import ReactCountryFlag from "react-country-flag";
import axios from "axios";
import PhoneInput from "react-phone-input-2";
import getSymbolFromCurrency from "currency-symbol-map";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { currentListData } from "../../AgencyDashboard/defultdata";
import timezones from 'timezones-list';
import ImageUploadModal from "./image-upload-modal";

const EditProfileDetailNew = () => {
  const dispatch = useDispatch();
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  const { user, userInfo } = useSelector((state) => state);
  const { token, role } = user;
  const { varified } = CheckSubscription();
  const [file, setFile] = useState("");
  const [agencyFile, setAgencyFile] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  const [fileRemoveLoading, setFileRemoveLoading] = useState(false);
  const [fileError, setFileError] = useState("");
  const [profileDetails, setProfileDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [country, setCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [errors, setErrors] = useState({});
  const [contact, setContact] = useState({});
  const [selectedTimeZone, setSelectedTimeZone] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [passwordResetDetails, setPasswordResetDetails] = useState({
    // currentPassword: null,
    newpassword: null,
    confirmpassword: null,
  });

  const [phoneNumberError, setPhoneNumberError] = useState(null);
  const [newPasswordError, setNewPasswordError] = useState(null);
  const [confirmPasswordError, setconfirmPasswordError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [passwordType, setPasswordType] = useToggle(false);
  const [confirmPasswordType, setConfirmPasswordType] = useToggle(false);
  const [showPopup, setShowPopup] = useState(false);
  const [countryData, setCountryData] = useState("");
  const [imageKey, setImageKey] = useState("");

  const handleOpenImageModal = (key) => {
    setShowPopup(true);
    setImageKey(key);
  };
  const handleCloseImageModal = () => {
    setFileError("");
    setShowPopup(false);
  };

  useEffect(() => {
    if (varified) {
      getUserProfileInfo();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, varified]);

  const getUserProfileInfo = async () => {
    try {
      if (authStorage.authToken) {
        var { data, status } = await profileDetail();
        if (status === 200) {
          let obj = {
            first_name: data?.data?.first_name ?? "",
            last_name: data?.data?.last_name ?? "",
            email: data?.data?.email,
            address: data?.data?.address ?? "",
            city: data?.data?.city ?? "",
            pincode: data?.data?.pincode ?? "",
            company_name: data?.data?.company_name ?? "",
            gst: data?.data?.gst ?? "",
            profile_url: data?.data?.profile_url ?? "",
            ag_image_url: data?.data?.ag_image_url ?? "",
            phone: data?.data?.phone_code + " " + data?.data?.phone,
            phone_code: data?.data?.phone_code ?? "",
          };
          setProfileDetails(obj);
          if (data?.data?.phone_code && data?.data?.phone) {
            setContact({
              phone_code: data?.data?.phone_code?.startsWith("+") ? data?.data?.phone_code : "+" + data?.data?.phone_code,
              phone: data?.data?.phone,
            });
          }
          if (data?.data?.parent_user?.phone_code) {
            setContact({
              phone_code: data?.data?.phone_code?.startsWith("+") ? data?.data?.phone_code : "+" + data?.data?.phone_code,
              phone: data?.data?.parent_user?.phone,
            });
          }
          setSelectedTimeZone(timezones?.find((item) => item?.tzCode === data?.data?.time_zone) ?? null);
          setSelectedCurrency(currentListData?.find((item) => data?.data?.currency === item?.value) ?? null);

          if (data?.data?.is_active === 1) {
            if (role === "client" || role === "manager") {
              getAllCountries(data?.data?.parent_user?.country_id);
            } else {
              getAllCountries(data?.data?.country_id);
            }
          } else {
            if (data?.data?.country) {
              setSelectedCountry(data?.data?.country);
            }
          }
          if (data?.data?.phone_code === null || data?.data?.parent_user?.phone_code === null) {
            await getGeoInfo();
          }
          dispatch({ type: SAVE_USER_INFO, payload: data?.data });
        }
      }
    } catch (error) {

    }
  };

  const getAllCountries = async (id) => {
    try {
      const { data, status } = await getAllCountryList();
      if (status === 200) {
        setCountry(data?.data?.countries);
        const obj = data?.data?.countries.find((ele) => ele?.id == id);
        setSelectedCountry(obj);
      }
    } catch (error) {
      errorToast(error);
    }
  };

  const handleSelectCountry = (obj) => {
    setSelectedCountry(obj);
  };

  const handleChangeFields = (e) => {
    setProfileDetails({ ...profileDetails, [e.target.name]: e.target.value });
  };

  const getGeoInfo = async () => {
    try {
      const { data, status } = await axios.get("https://ipapi.co/json/");
      if (status === 200) {
        setCountryData(data);
      }
    } catch (error) {
    }
  };

  const isValid = () => {
    let valid = true;

    const newPassword = passwordResetDetails["newpassword"];
    const confirmPassword = passwordResetDetails["confirmpassword"];
    const currentPassword = passwordResetDetails["currentPassword"];

    // 🔹 New Password Validation
    if (!newPassword) {
      valid = false;
      setNewPasswordError("Please fill this required field !");
    } else if (newPassword.length < 6) {
      valid = false;
      setNewPasswordError("Minimum 6 characters required.");
    } else if (newPassword.length > 16) {
      valid = false;
      setNewPasswordError("Maximum 16 characters allowed.");
    }
    // If you also want to check against current password
    // else if (newPassword === currentPassword) {
    //   valid = false;
    //   setNewPasswordError("New Password cannot be same as the current password.");
    // }
    else {
      setNewPasswordError(null);
    }

    // 🔹 Confirm Password Validation
    if (!confirmPassword) {
      valid = false;
      setconfirmPasswordError("Please fill this required field !");
    } else if (newPassword !== confirmPassword) {
      valid = false;
      setconfirmPasswordError("Confirmation password does not match.");
    } else {
      setconfirmPasswordError(null);
    }

    return valid;
  };

  const handlePasswordResetSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsProcessing(true);
      const formData = new FormData();
      const { newpassword, confirmpassword } = passwordResetDetails;

      if (newpassword) {
        formData.append("password", newpassword);
      }
      if (confirmpassword) {
        formData.append("password_confirmation", confirmpassword);
      }
      const { status, data } = await profilePasswordReset(formData);
      if (status === 200) {
        // toast.success(data?.message);
        setPasswordResetDetails({ newpassword: null, confirmpassword: null });
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);

      errorToast(error);
    }
  };

  const handleChangePassword = (e) => {
    setPasswordResetDetails({
      ...passwordResetDetails,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async (formData) => {
    try {
      setLoading(true);
      const { data, status } = await updateProfileDetail(formData);
      if (status === 200) {
        toast.success(data?.message);
        getUserProfileInfo();
        setFile(null);
        setAgencyFile(null);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const phoneWithoutCode = contact?.phone?.replace(/^\+\d+\s/, "");
    const phoneValue = phoneWithoutCode?.replace(/\D/g, "");

    let userFields = {
      first_name: profileDetails?.first_name ?? null,
      last_name: profileDetails?.last_name ?? null,
      email: profileDetails?.email ?? null,
      phone: phoneValue ?? profileDetails?.phone ?? "",
      phone_code: contact?.phone_code ?? profileDetails?.phone_code ?? null,
    };

    if (selectedCurrency?.code) {
      userFields["currency"] = selectedCurrency.code;
    }
    if (selectedTimeZone?.tzCode) {
      userFields["time_zone"] = selectedTimeZone.tzCode;
    }

    let fields = {
      address: profileDetails?.address ?? null,
      company_name: profileDetails?.company_name ?? null,
      city: profileDetails?.city ?? null,
      pincode: profileDetails?.pincode ?? null,
      gst: profileDetails?.gst ?? null,
    };

    if (selectedCountry?.id) {
      fields["country_id"] = selectedCountry.id;
    }

    const formdata = { ...userFields, ...fields };

    // Basic validation
    let error = {};
    const errorKeysToCheck = { email: profileDetails?.email ?? null };
    for (const key in errorKeysToCheck) {
      const item = errorKeysToCheck[key];
      if (!item) {
        const name = key.charAt(0).toUpperCase() + key.slice(1);
        error[key] = name.replace("_", " ") + " is required.";
      }
    }
    setErrors(error);
    if (Object.keys(error).length > 0) return;

    // Phone number validation
    const normalizedValue = userFields?.phone_code?.startsWith("+") ? userFields?.phone_code + userFields?.phone : "+" + userFields?.phone_code + userFields?.phone;
    const phoneNumber = parsePhoneNumberFromString(normalizedValue);
    if (!phoneNumber || !phoneNumber.isValid()) {
      setPhoneNumberError("Invalid phone number for selected country.");
      return;
    } else {
      setPhoneNumberError("");
    }

    // Final FormData population
    const excludeKeys = new Set(["address", "company_name", "city", "pincode", "gst", "country_id"]);
    const formData = new FormData();
    for (const key in formdata) {
      if (role === "admin" || role === "sub_admin" || role === "sub_assign_user" || role === "super_admin" || !excludeKeys.has(key)) {
        formData.append(key, formdata[key]);
      }
    }

    // Password logic
    if (passwordResetDetails?.newpassword || passwordResetDetails?.confirmpassword) {
      if (!isValid()) return;
      handlePasswordResetSubmit(e);
    }
    updateProfile(formData);
  };

  useEffect(() => {
    if (!selectedCountry) {
      const obj = country?.find((ele) => ele?.country_code === ipLocationInfo?.country_code);
      setSelectedCountry(obj);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ipLocationInfo, country]);

  return (
    <>
      <form onSubmit={handleFormSubmit} className="new-edit-profile-container">
        <div className="card">
          <div className="card-body p-4">
            <div className="user-block">
              <Row className="mb-4 g-4">
                <Col md={6}>
                  <div className="profile-img">
                    <div className="upload-image">
                      <div className="upload-icon">
                        <img className="profile-user-img" src={file && file?.length ? URL.createObjectURL(file[0]) : profileDetails?.profile_url ? profileDetails?.profile_url : AvatarImg} />
                      </div>
                      <div className="profile-img-edit" onClick={() => handleOpenImageModal("profile_img")}>
                        <i className="ri-pencil-fill font-size-16"></i>
                      </div>
                    </div>
                    <div className="profile-name">
                      <h5 className="username">
                        {userInfo?.userInfo?.first_name}{" "}
                        {userInfo?.userInfo?.last_name}
                      </h5>
                      <span>
                        {userInfo?.userInfo?.roles[0]?.name === "sub_assign_user" ? "Admin" : userInfo?.userInfo?.roles[0]?.name?.replaceAll("_", " ")}
                      </span>
                    </div>
                  </div>
                </Col>
              </Row>
              <h5 className="form-section-heading"> Personal Information </h5>
              <Row className="g-4">
                <Col xs={12} md={6} xl={4}>
                  <FormInput
                    label="First Name"
                    // mandatory="*"
                    type="text"
                    placeholder="First name"
                    name="first_name"
                    value={profileDetails?.first_name ?? ""}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.first_name)}
                    error={errors && errors?.first_name && (<small className="text-danger"> {errors?.first_name} </small>)}
                  />
                </Col>
                <Col xs={12} md={6} xl={4}>
                  <FormInput
                    label="Last Name"
                    // mandatory="*"
                    type="text"
                    placeholder="Last name"
                    name="last_name"
                    value={profileDetails?.last_name ?? ""}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.last_name)}
                    error={errors && errors?.last_name && (<small className="text-danger"> {errors?.last_name} </small>)}
                  />
                </Col>
                <Col xs={12} md={6} xl={4}>
                  <FormInput
                    label="Email"
                    type="email"
                    id="email"
                    placeholder="Enter email"
                    name="email"
                    disabled={true}
                    value={profileDetails?.email ?? ""}
                    onChange={handleChangeFields}
                    isInvalid={Boolean(errors?.email)}
                    error={
                      errors &&
                      errors?.email && (
                        <small className="text-danger">{errors?.email}</small>
                      )
                    }
                  />
                </Col>
                <Col xs={12} md={6} xl={4}>
                  <div className="form-group">
                    <label className="form-label">
                      Phone Number
                    </label>
                    <div className="w-100 position-relative">
                      <div className="input-group">
                        <PhoneInput
                          enableSearch={true}
                          searchPlaceholder="Search"
                          searchNotFound="No results found"
                          placeholder="Enter number"
                          country={countryData?.country_code?.toLowerCase()}
                          value={profileDetails?.phone ?? ""}
                          onChange={(value, data, event, formattedValue) => {
                            setContact({
                              phone_code: '+' + data?.dialCode,
                              phone: formattedValue,
                            });
                            setPhoneNumberError(null);
                          }}
                        />
                      </div>
                      {phoneNumberError && (
                        <small className="text-danger">
                          {phoneNumberError}
                        </small>
                      )}
                    </div>
                  </div>
                </Col>
                <Col xs={12} md={6} xl={4}>
                  <div className="form-group">
                    <label className="form-label">Timezone</label>
                    <SearchSelect
                      options={timezones || []}
                      getOptionLabel={(opt) => opt?.name}
                      getOptionValue={(opt) => opt?.name}
                      onChange={(item) => {
                        setSelectedTimeZone(item);
                      }}
                      placeholder="Select timezones"
                      value={selectedTimeZone ?? ""}
                      formatOptionLabel={(options) => (
                        <div className="project-item">
                          <span>{options?.label}</span>
                        </div>
                      )}
                      maxMenuHeight={200}
                    />
                  </div>
                </Col>
                <Col xs={12} md={6} xl={4}>
                  <div className="form-group">
                    <label className="form-label">Currency</label>
                    <SearchSelect
                      options={currentListData || []}
                      getOptionLabel={(opt) => opt.name}
                      getOptionValue={(opt) => opt.value}
                      value={selectedCurrency ?? ""}
                      placeholder="Select currency"
                      onChange={(val) => {
                        setSelectedCurrency(val);
                      }}
                      formatOptionLabel={(currentListData) => (
                        <div className="d-flex gap-2">
                          <span className="icons">
                            (
                            {currentListData?.code === "ZMK"
                              ? "ZK"
                              : getSymbolFromCurrency(currentListData?.code)}
                            )
                          </span>
                          <span className="text-capitalize">
                            {currentListData?.name}
                          </span>
                        </div>
                      )}
                      maxMenuHeight={200}
                    />
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
        {/* Billing Information */}
        {(role === "admin" || role === 'sub_admin' || role === "sub_assign_user" || role === "super_admin") && (
          <div className="card">
            <div className="card-body p-4">
              <div className="user-block">
                <h5 className="form-section-heading"> Agency Billing Information </h5>
                <Row className="g-4">
                  <Col lg={3}>
                    <div className="form-group">
                      <label className="form-label">Agency Logo</label>
                      <div className="upload-image">
                        <div className="upload-icon">
                          <img className="profile-user-img" src={agencyFile && agencyFile?.length ? URL.createObjectURL(agencyFile[0]) : profileDetails?.ag_image_url ? profileDetails?.ag_image_url : AvatarImg} />
                        </div>
                        <div className="profile-img-edit" onClick={() => handleOpenImageModal("agency_logo")}>
                          <i className="ri-pencil-fill font-size-16"></i>
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col lg={9}>
                    <Row className="g-4">
                      <Col md={6}>
                        <FormInput
                          // mandatory="*"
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
                              <small className="text-danger">
                                {errors?.company_name}
                              </small>
                            )
                          }
                          disabled={role === "client" || role === "manager"}
                        />
                      </Col>
                      <Col md={6}>
                        <FormInput
                          label="Company Address"
                          // mandatory="*"
                          type="text"
                          placeholder="Enter company address"
                          name="address"
                          value={profileDetails?.address}
                          onChange={handleChangeFields}
                          isInvalid={Boolean(errors?.address)}
                          error={
                            errors &&
                            errors?.address && (
                              <small className="text-danger">
                                {errors?.address}
                              </small>
                            )
                          }
                          disabled={role === "client" || role === "manager"}
                        />
                      </Col>
                      <Col md={6}>
                        <div className="form-group">
                          <label className="form-label">
                            Country
                            {/* <span className="text-danger">*</span> */}
                          </label>
                          <div className="w-100 position-relative">
                            <SearchSelect
                              options={country || []}
                              getOptionLabel={(opt) => opt.name}
                              getOptionValue={(opt) => opt.name}
                              onChange={(obj) => {
                                handleSelectCountry(obj);
                              }}
                              placeholder="Select country..."
                              value={selectedCountry ?? ""}
                              formatOptionLabel={(country) => (
                                <div className="project-item">
                                  <ReactCountryFlag
                                    countryCode={country?.country_code}
                                    svg
                                    title={country?.country_code}
                                    style={{
                                      width: "16px",
                                      height: "16px",
                                    }}
                                  />
                                  <span>{country?.name}</span>
                                </div>
                              )}
                              isDisabled={role === "client" || role === "manager"}
                            />
                            {errors && errors?.country_id && (
                              <small className="text-danger">
                                Country is required
                              </small>
                            )}
                          </div>
                        </div>
                      </Col>
                      <Col md={6}>
                        <FormInput
                          // mandatory="*"
                          label="GST/VAT Number"
                          type="text"
                          placeholder="Enter GST/VAT number"
                          name="gst"
                          value={profileDetails?.gst ?? ""}
                          onChange={handleChangeFields}
                          isInvalid={Boolean(errors?.gst)}
                          error={
                            errors &&
                            errors?.gst && (
                              <small className="text-danger">{errors?.gst}</small>
                            )
                          }
                          disabled={role === "client" || role === "manager"}
                          autoComplete={"off"}
                        />
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        )}
        {/*Change Your Password  */}
        <div className="card mb-0">
          <div className="card-body p-4">
            <div className="password-account-block user-block">
              <form id="change-password-form" className="change-password-block" autoComplete="off">
                <h5 className="form-section-heading"> Change Your Password </h5>
                <Row className="g-4">
                  {/* <Col xs={12} xl={4}>
                      <FormInput
                        label="Current Password"
                        type={currentPasswordType ? "text" : "password"}
                        id="currentPassword"
                        placeholder="Enter current password "
                        name="currentPassword"
                        value={passwordResetDetails?.currentPassword ?? ""}
                        onChange={handleChangePassword}
                        error={<> {currentPasswordError && (<small className="text-danger"> {currentPasswordError} </small>)} </>}
                        passwordeyes={<span className="eye-icons input-group-text" onClick={setCurrentPasswordType} > {currentPasswordType ? (<i className="ri-eye-off-line"></i>) : (<i className="ri-eye-line"></i>)} </span>}
                        isInvalid={Boolean(currentPasswordError)}
                      />
                    </Col> */}
                  <Col xs={12} xl={4}>
                    <FormInput
                      autoComplete="new-password"
                      label="New Password"
                      type={passwordType ? "text" : "password"}
                      // id="newpassword"
                      placeholder="Enter new password"
                      name="newpassword"
                      value={passwordResetDetails?.newpassword ?? ""}
                      onChange={handleChangePassword}
                      error={<> {newPasswordError && (<small className="text-danger"> {newPasswordError} </small>)} </>}
                      passwordeyes={<span className="eye-icons input-group-text" onClick={setPasswordType} > {passwordType ? (<i className="ri-eye-off-line"></i>) : (<i className="ri-eye-line"></i>)} </span>}
                      isInvalid={Boolean(newPasswordError)}
                    />
                  </Col>
                  <Col xs={12} xl={4}>
                    <FormInput
                      autoComplete="new-password"
                      label="Confirm Password"
                      type={confirmPasswordType ? "text" : "password"}
                      // id="confirmpassword"
                      placeholder="Enter confirm password"
                      name="confirmpassword"
                      value={passwordResetDetails?.confirmpassword ?? ""}
                      onChange={handleChangePassword}
                      isInvalid={Boolean(confirmPasswordError)}
                      error={<> {confirmPasswordError && (<small className="text-danger"> {confirmPasswordError} </small>)} </>}
                      passwordeyes={<span className="eye-icons input-group-text" onClick={setConfirmPasswordType} > {confirmPasswordType ? (<i className="ri-eye-off-line"></i>) : (<i className="ri-eye-line"></i>)} </span>}
                    />
                  </Col>
                </Row>
              </form>
            </div>
          </div>
        </div>
        <Row className="mt-8">
          <Col xs={12} className="text-end">
            <button className="btn btn-primary" disabled={loading || isProcessing || userInfo?.userInfo?.is_active == 0 || userInfo?.userInfo?.is_active == 3} type="submit" >
              Save Changes {loading && <Spinner animation="border" size="sm" className="ms-2" />}
            </button>
          </Col>
        </Row>
      </form>

      <ImageUploadModal
        showPopup={showPopup}
        handleCloseImageModal={handleCloseImageModal}
        imageKey={imageKey}
        file={file}
        agencyFile={agencyFile}
        fileError={fileError}
        fileLoading={fileLoading}
        fileRemoveLoading={fileRemoveLoading}
        profileDetails={profileDetails}
        setFile={setFile}
        setAgencyFile={setAgencyFile}
        setProfileDetails={setProfileDetails}
        setFileError={setFileError}
        setFileLoading={setFileLoading}
        setFileRemoveLoading={setFileRemoveLoading}
        setShowPopup={setShowPopup}
      />
    </>
  );
};

export default EditProfileDetailNew;
