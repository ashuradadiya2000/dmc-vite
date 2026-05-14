import React, { useState } from 'react'
import CustomTable from '../../../components/table'
import moment from 'moment';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import SuggestedKeywordModal from './pages/SuggestedKeyword';
import { CommonSearchBar, errorToast, getPagination, isArrayValid } from '../../../helper';
import { TargetedDeleteKeyword, UrlVerify } from '../../../services/seo';
import { toast } from 'react-toastify';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import Suggestionist from './pages/SuggestionList';
import TablePagination from '../../../components/table/table-pagination';
import RecheckUrlList from './recheck-url';
import ListTablePagination from './list-table-pagination';
import DeleteModal from '../../../components/common-modal/delete-modal';

const ListTable = ({ data, loading, SuggestedDetails, SeoList, suggestedList, seoFilterStatus, setSeoFilterStatus, setSeoAvailable, titleStatus, setTitleStatus, seoUrlList, handleSearchChange, searchValue, setSortValue, setColumnValue, loadingList, setSeoUrlList, setSeoKeywordList }) => {
  const navigate = useNavigate();
  const [keywordShow, setKeywordShow] = useState(false);
  const handleKeywordClose = () => setKeywordShow(false);
  const [keywordId, setKeywordId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const project_name = localStorage.getItem('project_name') && atob(localStorage.getItem('project_name'));
  const [selectUrl, setSelectUrl] = useState([]);
  const [showRecheck, setRecheckShow] = useState(false);

  const handleRecheckClose = () => {
    setRecheckShow(false);
    setSelectUrl([]);
  };
  const handleRecheckShow = () => setRecheckShow(true);

  const handleCloseDelete = () => {
    setShowDelete(false);
    setKeywordId(null);
  }

  const handleShowDelete = (id) => {
    setKeywordId(id)
    setShowDelete(true);
    setIsLoading(false);
  };

  const handleKeywordShow = (id) => {
    setKeywordId(id)
    setKeywordShow(true);
  }

  const handleOptimization = (item) => {
    localStorage.removeItem('project_pagination')
    localStorage.setItem("optimizations_id", item?.id);
    const optimizations_url = item?.url && new URL(item?.url).origin;
    localStorage.setItem("optimizations_url", btoa(optimizations_url));
    navigate(`/project/${btoa(item?.project_id)}/optimizations-page`);
  }

  const handleKeywordDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await TargetedDeleteKeyword(keywordId);
      if (status === 200) {
        setKeywordId(null);
        await SuggestedDetails();
        await SeoList();
        setShowDelete(false);
        toast.success(data?.message);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setShowDelete(false);

      errorToast(error);
    }
  };

  const handleVerifyUrl = async (item) => {
    try {
      const { data, status } = await UrlVerify(item?.id);
      if (status === 200) {
        toast.success(data?.message);
        await SeoList();
        await SuggestedDetails();
      }
    } catch (error) {

      errorToast(error);
    }
  };
  const [disconnectLoading, setDisconnectLoading] = useState(false);

  const SeoDisconnectAccount = async () => {
    try {
      // setDisconnectLoading(true);
      // var { data, status } = await SeoDisconnect(atob(id));
      // if (status === 200) {
      //   setSeoAvailable(data?.data);
      //   localStorage.removeItem("selected_limit");
      //   localStorage.removeItem("page_seo");
      //   localStorage.setItem("seo_available", data?.data?.is_seo_available);
      //   toast.success(data?.message);
      // }
      setDisconnectLoading(false);
    } catch (error) {
      setDisconnectLoading(false);

      errorToast(error);
    }
  };

  const [recheckLoading, setRecheckLoading] = useState(null);
  const SeoReacheck = async (item) => {
    // setSeoUrlList([]);
    // setSeoKeywordList([]);
    try {
      setRecheckLoading(true);
      // if (selectUrl && selectUrl?.length > 0 && Array.isArray(selectUrl)) {
      //   let payload = {
      //     seo_url_ids: selectUrl,
      //   };
      //   var { data, status } = await RecheckSeoKeywords(atob(id), payload);
      //   if (status === 200) {
      //     setRecheckShow(false);
      //     setSelectUrl([]);
      //     toast.success(data?.message);
      //     await SeoList();
      //     await SuggestedDetails();
      //   }
      //   setRecheckLoading(false);
      // } else {
      //   let payload = {
      //     seo_url_ids: [item?.id],
      //   };
      //   var { data, status } = await RecheckSeoKeywords(atob(id), payload);
      //   if (status === 200) {
      //     setRecheckShow(false);
      //     toast.success(data?.message);
      //     await SeoList();
      //     await SuggestedDetails();
      //   }
      //   setRecheckLoading(false);
      // }
    } catch (error) {
      setRecheckLoading(false);

      errorToast(error);
    }
  };

  const columns = [
    {
      keyField: 'id',
      text: 'No.',
      id: 1,
      formatter: (e, item, index) => {
        return index + 1;
      },
      headerStyle: () => {
        return { width: 40, minWidth: 40 };
      },
    },
    {
      id: '2',
      dataField: 'url',
      text: 'URL',
      hidden: seoFilterStatus == "all" ? false : true,
      formatter: (_, item) => {
        const errorSum = [item?.missingTitleErrorCount, item?.duplicateTitleErrorCount, item?.defaultTitleErrorCount, item?.missingDescErrorCount, item?.duplicateDescErrorCount, item?.defaultDescErrorCount, item?.missingH1ErrorCount, item?.missCanonicalErrorCount, item?.inCanonicalErrorCount, item?.altTextMissErrorCount, item?.missSitemapErrorCount, item?.blockedSitemapErrorCount, item?.missSchemaErrorCount, item?.titleNotUpdatedErrorCount, item?.descNotUpdatedErrorCount, item?.brokenLinkErrorCount].reduce((a, b) => a + b);
        const warningSum = [item?.specialCharTitleWarCount, item?.keyStuffTitleWarCount, item?.lengthTitleWarCount, item?.specialCharDescWarCount, item?.keyStuffDescWarCount, item?.lengthDescWarCount, item?.headingSrtH1WarCount, item?.hTagsMultipleWarCount, item?.altSizeWarCount].reduce((a, b) => a + b);
        const suggestionsSum = [item?.missKeyTitleSugCount, item?.stopWordTitleSugCount, item?.missKeyDescSugCount, item?.descriptiveH1SugCount, item?.regAuditCanonicalSugCount, item?.altTextLenSugCount, item?.submissionSugCount].reduce((a, b) => a + b);
        return (
          <div className={errorSum > 0 ? 'bg-error' : warningSum > 0 ? 'bg-warnings' : suggestionsSum > 0 ? 'bg-suggestion' : errorSum == 0 ? 'bg-error' : ''}>
            <div className='link-item'>
              {errorSum > 0 && <span className='count-text'>{errorSum}</span>}
              {errorSum > 0 ? '' : <> {warningSum > 0 && <span className='count-text'>{warningSum}</span>} </>}
              {errorSum > 0 || warningSum > 0 ? '' : <> {suggestionsSum > 0 && <span className='count-text'>{suggestionsSum}</span>} </>}
              <div className='link-title'>
                {errorSum > 0 ? <span className='url' onClick={() => handleOptimization(item)}>{item?.url} </span> : ''}
                {errorSum > 0 ? '' : <> {warningSum > 0 && <span className='url' onClick={() => handleOptimization(item)}>{item?.url}</span>} </>}
                {errorSum > 0 || warningSum > 0 ? '' : <> {suggestionsSum > 0 && <span className='url' onClick={() => handleOptimization(item)}>{item?.url}</span>} </>}
                {item?.broken_link ? <strong className='ms-1'>({item?.broken_code})</strong> : ''}
                {item?.url ? <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
                  <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
                </OverlayTrigger> : ''}
              </div>
            </div>
          </div>
        )
      }
    },
    {
      id: '3',
      text: 'URL',
      hidden: seoFilterStatus === 'error' ? false : true,
      formatter: (_, item) => {
        const errorSum = [item?.missingTitleErrorCount, item?.duplicateTitleErrorCount, item?.defaultTitleErrorCount, item?.missingDescErrorCount, item?.duplicateDescErrorCount, item?.defaultDescErrorCount, item?.missingH1ErrorCount, item?.missCanonicalErrorCount, item?.inCanonicalErrorCount, item?.altTextMissErrorCount, item?.missSitemapErrorCount, item?.blockedSitemapErrorCount, item?.missSchemaErrorCount, item?.titleNotUpdatedErrorCount, item?.descNotUpdatedErrorCount, item?.brokenLinkErrorCount].reduce((a, b) => a + b);
        return (
          <div className='link-item'>
            <span className='count-text'>{errorSum} </span>
            <div className='link-title'>
              <span className='url' onClick={() => handleOptimization(item)}>{item?.url} </span>
              {item?.broken_link ? <strong className='ms-1'>({item?.broken_code})</strong> : ''}
              <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
                <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
              </OverlayTrigger>
            </div>
          </div>
        )
      }
    },
    {
      id: '4',
      text: 'URL',
      hidden: seoFilterStatus == "warning" ? false : true,
      formatter: (_, item) => {
        const warningSum = [item?.specialCharTitleWarCount, item?.keyStuffTitleWarCount, item?.lengthTitleWarCount, item?.specialCharDescWarCount, item?.keyStuffDescWarCount, item?.lengthDescWarCount, item?.headingSrtH1WarCount, item?.hTagsMultipleWarCount, item?.altSizeWarCount].reduce((a, b) => a + b);
        return (
          <div className='link-item'>
            <span className='count-text'>{warningSum}</span>
            <div className='link-title'>
              <span className='url' onClick={() => handleOptimization(item)}>{item?.url}</span>
              {item?.broken_link ? <strong className='ms-1'>({item?.broken_code})</strong> : ''}
              <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
                <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
              </OverlayTrigger>
            </div>
          </div>
        )
      }
    },
    {
      id: '5',
      text: 'URL',
      hidden: seoFilterStatus == "suggestion" ? false : true,
      formatter: (_, item) => {
        const suggestionsSum = [item?.missKeyTitleSugCount, item?.stopWordTitleSugCount, item?.missKeyDescSugCount, item?.descriptiveH1SugCount, item?.regAuditCanonicalSugCount, item?.altTextLenSugCount, item?.submissionSugCount].reduce((a, b) => a + b);
        return (
          <>
            <div className='link-item'>
              <span className='count-text'>{suggestionsSum}</span>
              <div className='link-title'>
                <span className='url' onClick={() => handleOptimization(item)}>{item?.url}</span>
                {item?.broken_link ? <strong className='ms-1'>({item?.broken_code})</strong> : ''}
                <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
                  <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
                </OverlayTrigger>
              </div>
            </div>
          </>
        )
      }
    },
    {
      id: '6',
      text: 'URL',
      hidden: seoFilterStatus == "completed" ? false : true,
      formatter: (_, item) => {
        return (
          <div className='link-item'>
            <div className='link-title'>
              <span className='url' onClick={() => handleOptimization(item)}>{item?.url}</span>
              <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>}>
                <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
              </OverlayTrigger>
            </div>
          </div>
        )
      }
    },
    {
      id: '7',
      text: 'Targeted Keywords',
      formatter: (_, item) => {
        return (
          <>
            {item?.defaultKeywords?.length > 0 || item?.targeted_keywords?.length > 0 ?
              <div className='keyword-tags-list'>
                {isArrayValid(item?.defaultKeywords)?.slice(0, 3)?.map((item, i) => {
                  return (
                    <li>{item?.keyword}</li>
                  );
                })}
                {isArrayValid(item?.targeted_keywords)?.slice(0, 3)?.map((el, i) => {
                  return (
                    <li key={i} className='bg-primary'>{el?.targeted_keyword} <span className='close-icon ri-close-fill' onClick={() => handleShowDelete(el?.id)}></span> </li>
                  );
                })}
                {item?.defaultKeywords?.length > 3 || item?.targeted_keywords?.length > 3 ? <li style={{ cursor: 'pointer' }} onClick={() => handleOptimization(item)}>...</li> : ''}
              </div> : '-'}
          </>
        );
      }
    },
    {
      id: '8',
      dataField: 'updated_at',
      text: 'Last Update',
      sort: true,
      formatter: (_, item) => {
        return (
          <><span> {moment(item?.updated_at).format("DD MMM YYYY")} </span></>
        )
      }
    },
    {
      id: '9',
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className='action-block'>
            <button className="p-1 text-primary me-2" onClick={() => SeoReacheck(item)} style={{ border: 0 }} type="button">
              <OverlayTrigger overlay={<Tooltip className="url-tooltip">Recrawl URL</Tooltip>} >
                <i className="ri-loop-left-line font-size-14"></i>
              </OverlayTrigger>
            </button>
            <div className='seo-verify text-primary' onClick={() => handleVerifyUrl(item)}>
              <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.is_verify == 0 ? 'Verify' : 'Verifyed'}</Tooltip>} >
                {item?.is_verify == 0 ? <i className="ri-eye-off-line"></i> : <i className="ri-eye-line"></i>}
              </OverlayTrigger>
            </div>
            <div className="dropdown targeted-keyword-dropdown">
              <button className="p-1 text-primary" style={{ border: 0 }} type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
                <i className="ri-settings-2-fill font-size-14"></i>
              </button>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                {/* <li className="dropdown-item"><i className="ri-google-fill"></i> From GSC</li> */}
                <li className="dropdown-item" onClick={() => handleKeywordShow(item?.id)}><i className="ri-search-eye-line"></i> From Existing Keyword</li>
              </ul>
            </div>
          </div>
        );
      },
    }
  ];

  const tableId = 'seo';
  const { pagination } = TablePagination(data, tableId, 10);
  return (
    <>
      <div className='title-list-block mb-3 mb-lg-4 d-sm-flex'>
        <h4 className="g-title m-0 mb-2 m-sm-0">{project_name ? project_name : ''}</h4>
        <div className='action-btn'>
          <button className='btn btn-primary btn-sm' type="button" onClick={handleRecheckShow}>Recrawl</button>
          <button className='btn btn-danger btn-sm ms-2' disabled={disconnectLoading} type="button" onClick={SeoDisconnectAccount}>
            Disconnect {disconnectLoading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
      <Suggestionist
        suggestedList={suggestedList}
        setTitleStatus={setTitleStatus}
        titleStatus={titleStatus}
        callback={(value) => {
          setTitleStatus('');
          setSeoFilterStatus(value);
        }}
        loadingList={loadingList}
      />
      {seoFilterStatus !== "all" &&
        <ToolkitProvider
          bootstrap4
          keyField="id"
          search
          data={data || []}
          columns={columns}
        >
          {
            props => (
              <>
                <div className='title-list-block'>
                  <CommonSearchBar searchProps={props.searchProps}/>
                </div>
                <div className={`gtable ${seoFilterStatus == "all" ? 'bg-default' : seoFilterStatus == "error" ? "bg-error" : seoFilterStatus == "warning" ? "bg-warnings" : seoFilterStatus == "suggestion" ? "bg-suggestion" : seoFilterStatus == "completed" ? "bg-completed" : ''}`}>
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(data, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      }
      {seoFilterStatus == "all" &&
        <ListTablePagination
          data={seoUrlList}
          loading={loading}
          seoFilterStatus={seoFilterStatus}
          handleOptimization={handleOptimization}
          handleShowDelete={handleShowDelete}
          SeoReacheck={SeoReacheck}
          handleVerifyUrl={handleVerifyUrl}
          handleKeywordShow={handleKeywordShow}
          searchValue={searchValue}
          handleSearchChange={handleSearchChange}
          setSortValue={setSortValue}
          setColumnValue={setColumnValue}
        />
      }
      <Modal scrollable={true} show={keywordShow} onHide={handleKeywordClose} centered size="xl" className='suggested-keyword-modal'>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Suggested Keyword</h5>
            <button type="button" className="btn-close" onClick={handleKeywordClose} ></button>
          </div>
          <SuggestedKeywordModal
            handleKeywordClose={handleKeywordClose}
            keywordId={keywordId}
            setKeywordShow={setKeywordShow}
            SuggestedDetails={SuggestedDetails}
            SeoList={SeoList}
          />
        </>
      </Modal>
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='keyword'
        btnComponent={<button type="button" onClick={handleKeywordDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
      <Modal show={showRecheck} onHide={handleRecheckClose} centered size='lg' scrollable={true}>
        <div className="modal-header ghead">
          <h5 className="modal-title">Recrawl URL</h5>
          <button type="button" className="btn-close" onClick={handleRecheckClose}></button>
        </div>
        <div className="modal-body">
          <RecheckUrlList
            data={data}
            selectUrl={selectUrl}
            setSelectUrl={setSelectUrl}
            loading={loading}
          />
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn btn-secondary btn-sm" onClick={handleRecheckClose}>Cancel</button>
          {/* <button className='btn btn-primary btn-sm' disabled={recheckLoading || !selectUrl?.length} type="button" onClick={SeoReacheck}>
            Recrawl URL {recheckLoading && <Spinner className="ms-2" size='sm' />}
          </button> */}
        </div>
      </Modal>
    </>
  )
}

export default ListTable
