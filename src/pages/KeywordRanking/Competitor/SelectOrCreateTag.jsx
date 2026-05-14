import React, { useEffect, useState } from "react";
import { Dropdown } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useSelector } from "react-redux";

const SelectOrCreateTag = ({ taglist, addToTagKeyword }) => {
  const [searchValue, setSearchValue] = useState("");
  const [toggleOpen, setToggleOpen] = useState(false);
  const [toggleTag, setToggleTag] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);

  const [newTag, setNewTag] = useState({
    id: "",
    tag: "",
    tag_code: "",
  });


  const bgColor = ["#e57373", "#f06292", "#ba68c8", "#9575cd", "#7986cb", "#64b5f6", "#4285e0", "#26c6da", "#4db6ac", "#81c784", "#dce775", "#ffd53b", "#fd9b00", "#ffb74d", "#ff8a65", "#a1887f", "#90a4ae", "#000000",];

  return (
    <>
      <div className="add-group-dropdown">
        <button
          className="btn-sm btn btn-primary"
          onClick={() => setToggleOpen(true)}
          disabled={!userPermissions.includes('keyword_ranking')}
        >
          <i className="ri-price-tag-3-line font-size-16 me-2"></i> Tags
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
            {taglist && taglist?.length > 0 && taglist.filter((name) => name.tag.match(new RegExp(searchValue, "i"))).map((el, i) => {
              return (
                <li
                  key={i}
                  className="tag-list"
                >
                  <Form.Check
                    type="checkbox"
                    name="group1"
                    className="me-2"
                    label={el.tag}
                    onClick={() => addToTagKeyword(el)}
                  />
                  <i className="ri-pencil-fill font-size-16 ms-auto me-2" onClick={() => {
                    setNewTag(el)
                    setToggleTag(true)
                  }}></i>
                  <span style={{ backgroundColor: el.tag_code }}></span>
                </li>
              );
            })}
          </ul>
          <div className="create-box">
            <div className="create-title" onClick={() => setToggleTag(!toggleTag)}>
              <i className="ri-add-fill font-size-18 me-2"></i>Add tag
            </div>
            <div className={toggleTag ? "create-group-dropdown tag-dropdown is-open" : "create-group-dropdown tag-dropdown"} >
              <div className="form-group mb-3">
                <label className="form-label">Enter tag name :</label>
                <input
                  type="text"
                  className="form-control"
                  value={newTag.tag ?? ''}
                  onChange={(e) =>
                    setNewTag({ ...newTag, tag: e.target.value })
                  }
                />
              </div>
              <div className="radio-btn-group">
                {bgColor &&
                  bgColor?.length > 0 &&
                  bgColor?.map((code, i) => {
                    return (
                      <Form.Check
                        key={i}
                        type="radio"
                        name="group1"
                        checked={code == newTag.tag_code}
                        onChange={() => setNewTag({ ...newTag, tag_code: code })}
                        label={<span style={{ backgroundColor: code }}></span>}
                      />
                    );
                  })}
              </div>
              <div className="d-flex justify-content-between bottom-btn">
                <button
                  className="btn btn-danger min-w-100 btn-sm"
                  onClick={() => {
                    setToggleTag(false);
                    setToggleOpen(false);
                    setNewTag({
                      tag: "",
                      tag_code: "",
                    });
                  }}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary btn-sm min-w-100"
                  disabled={!newTag.tag_code || !newTag.tag}
                  onClick={() => addToTagKeyword(newTag)}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
        {toggleOpen && (
          <div
            className="bg-overly"
            onClick={() => {
              setToggleTag(false);
              setToggleOpen(false);
              setNewTag({
                tag: "",
                tag_code: "",
              });
            }}
          ></div>
        )}
      </div>
    </>
  );
};

export default SelectOrCreateTag;
