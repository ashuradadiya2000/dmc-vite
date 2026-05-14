import React, { useState } from 'react';
import { KeywordsRecheck } from '../../services/keyword-ranking';
import { toast } from 'react-toastify';
import { Modal } from 'react-bootstrap';
import { isArrayValid } from '../../helper';
import moment from 'moment';
import { useSelector } from 'react-redux';

const ReacheckKeyword = ({ country, selectedLocation, id, setKeywordLoading, keywordLoading, selectkeywordsId, getKeywordList, setSearchValue, availableDateList }) => {
  const [recheckmodal, setRecheckmodal] = useState(false);
  const [alreadyRecheck, setAlreadyRecheck] = useState(null);
  const [recheckValue, setRecheckValue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [allToggle, setAllToggle] = useState(false);
  const [rechecktoggle, setRecheckToggle] = useState(false);
  const { userPermissions } = useSelector((state) => state?.user);

  const handleRecheck = (value) => {
    setRecheckValue(value);
    setAllToggle(false);
    if (selectkeywordsId?.length > 0) {
      setToggle(!toggle);
    } else {
      toast.error('Select any keywords');
      setRecheckToggle(false);
    }
  };
  const handleRecheckAll = (value) => {
    setRecheckValue(value);
    setToggle(false);
    if (value === "all") {
      setAllToggle(!allToggle);
    }
  };

  const handleMouseHover = (value) => {
    setRecheckValue(value);
    if (value === "selected") {
      setToggle(true);
    } else if (value === "all") {
      setToggle(false);
      if (value === "all") {
        setAllToggle(!allToggle);
      }
    }
  };

  const handleMouseLeave = () => {
    setRecheckValue(null);
    setToggle(false);
    setAllToggle(false);
  };

  const handleRecheckModalClose = () => {
    if (selectkeywordsId?.length > 0) {
      document.querySelector('.selection-cell-header').click();
    }
    setRecheckmodal(false);
    setToggle(false);
    setAllToggle(false);
    setRecheckToggle(false);
  };

  const handleRankingValue = (value) => {
    if (selectkeywordsId?.length) {
      handleRecheckKeyword(value);
    } else if (recheckValue == "all") {
      handleRecheckKeyword(value);
    }
    setRecheckToggle(false);
  };

  const recheckMaxDate = availableDateList ? new Date(Math.max(...availableDateList?.map(date => new Date(date)))) : [];
  const handleRecheckKeyword = async (value) => {
    setSearchValue([]);
    try {
      if (selectkeywordsId?.length > 0) {
        document.querySelector('.selection-cell-header').click();
      }
      if (value) {
        // if (moment(recheckMaxDate).format("YYYY-MM-DD") === moment(new Date()).format("YYYY-MM-DD")) {
        setLoading(true);
        let payload = {
          recheckType: recheckValue,
          rankingType: value,
          location_id: selectedLocation?.location_id,
          engine: selectedLocation?.search_engine,
          keywordIds: recheckValue === "selected" ? selectkeywordsId : ""
        };
        const { status, data } = await KeywordsRecheck(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message ?? 'Your keyword update processing now');
          setToggle(false);
          setAllToggle(false);
          setRecheckToggle(false);
          setKeywordLoading(true);
          await getKeywordList(country);
        }
        setKeywordLoading(false);
        setLoading(false);
        // } else {
        //   toast.error('Today data not found!');
        // }
      }
    } catch (error) {
      setKeywordLoading(false);
      setLoading(false);
      
      if (error?.response?.data?.recheck) {
        setKeywordLoading(false);
        setRecheckmodal(true);
        setRecheckToggle(false);
        setAlreadyRecheck(error?.response?.data);
      }
    }
  };

  return (
    <>
      <div className="dropdown recheck-dropdown">
        <button className="btn btn-primary btn-sm dropdown-toggle" disabled={!userPermissions.includes('keyword_ranking')} onClick={() => setRecheckToggle(!rechecktoggle)}>
          <i className="ri-loop-left-line me-2 font-size-16"></i> Recheck Data
        </button>
        <ul className={`dropdown-menu ${rechecktoggle ? 'is-active' : ''}`}>
          <li className="dropdown-item" onMouseEnter={() => handleMouseHover("selected")} onMouseLeave={() => handleMouseLeave("selected")} data-id="1" onClick={() => handleRecheck("selected")}>
            <i className="ri-arrow-left-s-line"></i> Recheck selected
            <ul className={toggle ? 'dropdown-menu inner-menu is_show' : 'dropdown-menu inner-menu'}>
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("ranking")}>Ranking</li>
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("search_volume")}>Search Volume</li>
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("all")}>All</li>
            </ul>
          </li>
          <li className="dropdown-item" onMouseEnter={() => handleMouseHover("all")} onMouseLeave={() => handleMouseLeave("all")} data-id="2" onClick={() => handleRecheckAll("all")}><i className="ri-arrow-left-s-line"></i> Recheck All
            <ul className={allToggle ? 'dropdown-menu inner-menu is_show' : 'dropdown-menu inner-menu'} id="2">
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("ranking")}>Ranking</li>
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("search_volume")}>Search Volume</li>
              <li className={keywordLoading || loading ? 'dropdown-item disabled' : 'dropdown-item'} onClick={() => handleRankingValue("all")}>All</li>
            </ul>
          </li>
        </ul>
      </div>
      <Modal scrollable={true} backdrop="static" keyboard={false} backdropClassName="backdrop-overly" className="keyword-recheck-modal" show={recheckmodal} onHide={handleRecheckModalClose} size={'md'} centered >
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title"> Recheck Keyword </h5>
            <button type="button" className="btn-close" onClick={handleRecheckModalClose}></button>
          </div>
          <div className="modal-body">
            <div className="content-block">
              <ul className='mb-0'>
                {isArrayValid(alreadyRecheck?.data)?.map((el, i) => {
                  return <li key={i} className='mb-1'>{el}</li>
                })}
              </ul>
            </div>
          </div>
          <div className="modal-footer">
            <p className='text-danger'>{alreadyRecheck?.message ? alreadyRecheck?.message : ''}</p>
            <div className="action-btn text-end">
              <button type="submit" onClick={handleRecheckModalClose} className="btn btn-primary btn-sm" > Close </button>
            </div>
          </div>
        </>
      </Modal>
      {rechecktoggle && (
        <div
          className="bg-overly"
          onClick={() => {
            setAllToggle(false);
            setToggle(false);
            setRecheckToggle(false);
          }}
        // onMouseEnter={() => setRecheckToggle(false)}
        ></div>
      )}
    </>
  );
};

export default ReacheckKeyword;
