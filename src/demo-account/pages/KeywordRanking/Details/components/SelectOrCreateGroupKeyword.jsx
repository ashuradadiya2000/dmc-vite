import React, { useState } from "react";

const SelectOrCreateGroupKeyword = ({ groups, newGroup, setNewGroup }) => {
  const [groupList, setGroupList] = useState(groups ? groups : []);
  const [searchValue, setSearchValue] = useState("");
  const [toggleOpen, setToggleOpen] = useState(false);
  const [newAddGroup, setAddNewGroup] = useState(null);
  return (
    <>
      <div className="add-group-dropdown">
        <div className="form-group mb-3">
            <label className="form-label">Group</label>
            <div className="folder-icon" onClick={() => setToggleOpen(true)}>      
              <i className="ri-folder-line font-size-18"></i>       
              <input type="text" className="form-control" value={newGroup?.group_name ?? ''} />
              <i className="ri-arrow-down-s-line font-size-18"></i>
            </div> 
          </div>
        <div className={toggleOpen ? "group-dropdown is-open" : "group-dropdown"} >
          <input className="form-control search-input" type="search" placeholder="Search" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
          <ul className="list">
            {groupList && groupList?.length > 0 && groupList?.filter((name) => name?.group_name.match(new RegExp(searchValue, "i"))).map((el, i) => {
                return (
                  <li key={i} onClick={()=>{setNewGroup(el); setToggleOpen(false); }}> {el.group_name} </li>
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
                    value={newAddGroup ?? ''}
                    onChange={(e) =>
                      setAddNewGroup(e.target.value)
                    }
                  />
                </div>
                <div className="d-flex justify-content-between bottom-btn">
                  <button
                    className="btn btn-danger min-w-100 btn-sm"
                    onClick={() => {
                      setToggleOpen(false);
                      setAddNewGroup(null);
                      setNewGroup({group_name: 'General'})
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary btn-sm min-w-100"
                    disabled={!newAddGroup}
                    onClick={() => {
                      setGroupList([...groupList,{group_name: newAddGroup} ])
                      setAddNewGroup('')
                    }}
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
            }}
          ></div>
        )}
      </div>
    </>
  );
};

export default SelectOrCreateGroupKeyword;
