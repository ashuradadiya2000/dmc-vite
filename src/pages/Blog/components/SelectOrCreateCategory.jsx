import React, { useState } from "react";
import { isArrayValid } from "../../../helper";
import useMediaQuery from "../../../helper/useMediaQuery";

const SelectOrCreateCategory = ({ categoriesData, setCategories, setSelectCategories, selectCategories, categoriesLoading, selectProject }) => {
  const isMobile = useMediaQuery(768);
  const [searchValue, setSearchValue] = useState("");
  const [toggleOpen, setToggleOpen] = useState(false);
  const [newCategory, setNewCategory] = useState(null);
  const [categoryError, setCategoryError] = useState('');

  const handleSelectCategory = (el) => {
    setSelectCategories(el);
    setToggleOpen(false);
    setSearchValue("");
  };

  const handleAddCategory = () => {
    const isDuplicate = categoriesData?.some(category => category?.value?.toLowerCase() === newCategory?.toLowerCase());
    if (isDuplicate) {
      setCategoryError('Category already exists.');
    } else {
      setCategories([...categoriesData, { value: newCategory.toLowerCase(), label: newCategory }]);
      setNewCategory(null);
      setSearchValue("");
      setCategoryError('');
    }
  };
  return (
    <>
      <div className="add-group-dropdown categories-dropdown">
        <input type="select" id="category" placeholder={categoriesLoading ? 'Fetching your data...' : "Select Category"} className="form-control categories-input" disabled={selectProject?.length == 0} onClick={() => setToggleOpen(true)} onChange={(e) => setSelectCategories(e.target.value)} value={selectCategories?.label ?? ''} />
        <div
          className={toggleOpen ? "group-dropdown is-open" : "group-dropdown"}
        >
          <input
            className="form-control search-input"
            type="search"
            placeholder="Search Category..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <ul className="list">
            {isArrayValid(categoriesData?.filter((item) => item?.label?.match(new RegExp(searchValue, "i"))))?.map((el, i) => {
              return (
                <li className={selectCategories?.label === el?.label ? "active" : ""} key={i} onClick={() => handleSelectCategory(el)}>{el?.label}</li>
              );
            })
            }
          </ul>
          <div className="create-box">
            <div className={`dropdown ${!isMobile ? "dropend" : ""}`}>
              <div className="create-title dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                <i className="ri-add-fill font-size-18 me-2"></i>Create Category...
              </div>
              <div className="dropdown-menu create-group-dropdown">
                <div className="form-group">
                  <label className="form-label">Create category</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newCategory ?? ''}
                    onChange={(e) => setNewCategory(e.target.value)}
                  />
                  {categoryError && <small className="text-danger">{categoryError}</small>}
                </div>
                <div className="d-flex justify-content-between bottom-btn">
                  <button
                    className="btn btn-danger min-w-100 btn-sm"
                    onClick={() => {
                      setToggleOpen(false);
                      setNewCategory(null);
                      setCategoryError('');
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary btn-sm min-w-100"
                    disabled={!newCategory}
                    onClick={handleAddCategory}
                  >
                    Create
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {toggleOpen && (
          <div
            className="bg-overly"
            onClick={() => {
              setToggleOpen(false);
              setNewCategory(null);
              setCategoryError('');
            }}
          ></div>
        )}
      </div>
    </>
  );
};

export default SelectOrCreateCategory;
