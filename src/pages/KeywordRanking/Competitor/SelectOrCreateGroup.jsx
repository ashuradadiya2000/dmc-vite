import React, { useState } from "react";
import { useSelector } from "react-redux";

const SelectOrCreateGroup = ({ groups, addToGroupAllKeyword }) => {
  const [searchValue, setSearchValue] = useState("");
  const [toggleOpen, setToggleOpen] = useState(false);
  const [newGroup, setNewGroup] = useState(null);
  const { userPermissions } = useSelector((state) => state?.user);

  return (
    <>
      <div className="add-group-dropdown">
        <button
          className="btn-sm btn btn-primary"
          onClick={() => setToggleOpen(true)}
          disabled={!userPermissions.includes('keyword_ranking')}
        >
          <i className="ri-folder-add-fill font-size-16 me-2"></i> Add to group
        </button>
        <div
          className={toggleOpen ? "group-dropdown is-open" : "group-dropdown"}
        >
          <input
            className="form-control search-input"
            type="search"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <ul className="list">
            {groups &&
              groups.length > 0 &&
              groups
                .filter((name) =>
                  name.group_name.match(new RegExp(searchValue, "i"))
                )
                .map((el, i) => {
                  return (
                    <li key={i} onClick={() => addToGroupAllKeyword(el)}>
                      {el.group_name}
                    </li>
                  );
                })
            }
          </ul>
          <div className="create-box">
            <div className="dropdown dropend">
              <div className="create-title dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                <i className="ri-add-fill font-size-18 me-2"></i>Create new...
              </div>
              <div className="dropdown-menu create-group-dropdown">
                <div className="form-group">
                  <label className="form-label">Create group</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newGroup ?? ''}
                    onChange={(e) => setNewGroup(e.target.value)}
                  />
                </div>
                <div className="d-flex justify-content-between bottom-btn">
                  <button
                    className="btn btn-danger min-w-100 btn-sm"
                    onClick={() => {
                      setToggleOpen(false);
                      setNewGroup(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary btn-sm min-w-100"
                    disabled={!newGroup}
                    onClick={() => addToGroupAllKeyword({ group_name: newGroup })}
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
              setNewGroup(null);
            }}
          ></div>
        )}
      </div>
    </>
  );
};

export default SelectOrCreateGroup;
