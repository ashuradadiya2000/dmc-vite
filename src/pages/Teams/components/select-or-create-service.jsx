import React, { useState } from "react";
import { isArrayValid } from "../../../helper";
import useMediaQuery from "../../../helper/useMediaQuery";

const SelectOrCreateServices = ({ servicesList = [], setServicesList, setSelectServices, selectServices, loading }) => {
  const isMobile = useMediaQuery(768);
  const [searchValue, setSearchValue] = useState("");
  const [toggleOpen, setToggleOpen] = useState(false);
  const [newService, setNewService] = useState("");
  const [servicesError, setServicesError] = useState("");

  const handleSelectService = (service) => {
    setSelectServices(service);
    setToggleOpen(false);
    setSearchValue("");
  };

  const handleAddService = () => {
    const trimmedService = newService.trim();
    const normalizedInput = trimmedService.toLowerCase().replaceAll(" ", "_");
    const isDuplicate = servicesList.some(
      (s) => s?.value?.toLowerCase() === normalizedInput
    );
    if (isDuplicate) {
      setServicesError("Service already exists.");
      return;
    }

    const newEntry = { value: normalizedInput, label: trimmedService };
    setServicesList([...servicesList, newEntry]);
    setSelectServices(newEntry);
    setNewService("");
    setSearchValue("");
    setServicesError("");
    setToggleOpen(false);
  };

  const handleCloseDropdown = () => {
    setToggleOpen(false);
    setNewService("");
    setServicesError("");
  };

  const filteredServices = servicesList?.filter((service) => service?.label?.toLowerCase().includes(searchValue.toLowerCase())).sort((a, b) => a.label.localeCompare(b.label));

  return (
    <div className="add-group-dropdown categories-dropdown">
      <input
        type="select"
        id="service"
        placeholder={loading ? "Fetching your data..." : "Select Service"}
        className="form-control categories-input text-uppercase"
        readOnly
        value={selectServices?.label ?? ""}
        onClick={() => setToggleOpen(true)}
      />

      <div className={`group-dropdown ${toggleOpen ? "is-open" : ""}`}>
        <input
          className="form-control search-input"
          type="search"
          placeholder="Search Service..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />

        <ul className="list">
          {isArrayValid(filteredServices)?.map((el, i) => (
            <li key={i} className={`text-uppercase ${selectServices?.value === el?.value ? "active" : ""}`} onClick={() => handleSelectService(el)}>
              {el?.label?.replaceAll("_", " ")}
            </li>
          ))}
        </ul>

        <div className="create-box">
          <div className={`dropdown ${!isMobile ? "dropend" : ""}`}>
            <div className="create-title dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" >
              <i className="ri-add-fill font-size-18 me-2"></i>Create Service...
            </div>

            <div className="dropdown-menu create-group-dropdown">
              <div className="form-group">
                <label className="form-label">Create Service</label>
                <input
                  type="text"
                  className="form-control"
                  value={newService}
                  onChange={(e) => setNewService(e.target.value)}
                />
                {servicesError && (
                  <small className="text-danger">{servicesError}</small>
                )}
              </div>

              <div className="d-flex justify-content-between bottom-btn">
                <button className="btn btn-danger min-w-100 btn-sm" onClick={handleCloseDropdown} >
                  Cancel
                </button>
                <button className="btn btn-primary btn-sm min-w-100" disabled={!newService.trim()} onClick={handleAddService} >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toggleOpen && (
        <div className="bg-overly" onClick={handleCloseDropdown} />
      )}
    </div>
  );
};

export default SelectOrCreateServices;
