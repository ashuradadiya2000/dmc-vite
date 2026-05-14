import React, { useEffect, useState } from 'react'
import ListTable from './components/list-table'
import OnpageConnection from './Onpage-Seo';
import { SeoCallback, SeoSuggestedList, getSeoList } from '../../services/seo';
import { toast } from 'react-toastify';
import { Link, useParams } from 'react-router-dom';
import { useDebounce } from '../../components/debounce';
import CustomPagination from '../../components/custom-pagination';
import PageTopheader from '../../components/connection-card/top-header';
import { OnpageHeaderIcons } from '../../components/icons/icons';
import moment from 'moment';
import { Modal, Spinner } from 'react-bootstrap';
import SeoExpiredCard from '../../components/expired-card/seo-card';
import SeoConnectionPage from './components/Connection';
import { errorToast, safeAtob } from '../../helper';

const SeoOnPage = () => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [loadingList, setLoadingList] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const selected_limit = localStorage.getItem("selected_limit");
  const [limitValue, setLimitValue] = useState(JSON.parse(selected_limit) ?? { value: '100', label: "100" });
  const [suggestedList, setSuggestedList] = useState(null);
  const [seoKeywordList, setSeoKeywordList] = useState([]);
  const [seoUrlList, setSeoUrlList] = useState([]);
  const [availableValue, setAvailableValue] = useState(null);
  const suggestion_status = localStorage.getItem("suggestion_status")
  const [seoFilterStatus, setSeoFilterStatus] = useState(suggestion_status ?? 'all');
  const [titleStatus, setTitleStatus] = useState('');
  const [searchValue, setSearchValue] = useState(null);
  const page_seo = localStorage.getItem('page_seo');
  const [rowParPage, setRowParPage] = useState(page_seo ?? '10');
  const [sortValue, setSortValue] = useState(null);
  const [columnValue, setColumnValue] = useState(null);
  const seo_available = localStorage.getItem('seo_available');
  const [seoAvailable, setSeoAvailable] = useState(seo_available);
  const project_name = atob(localStorage.getItem('project_name'));
  const [crawledDate, setCrawledDate] = useState('');
  const website_audit = localStorage.getItem('website_audit');
  const project_title = safeAtob(localStorage.getItem('project_title'));
  const [connectionModalShow, setConnectionModalShow] = useState(false);
  const handleCloseConnectionModal = () => setConnectionModalShow(false);

  const handleShowConnectionModal = () => {
    setConnectionModalShow(true);
  }

  useEffect(() => {
    const storedValue = localStorage.getItem('seo_available');
    if (storedValue) {
      setAvailableValue(storedValue);
    }
  }, [availableValue]);

  useEffect(() => {
    if (seo_available == 2) {
      localStorage.setItem('page_seo', page_seo ?? '10');
      SeoList();
      SuggestedDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seo_available]);

  const searchQuery = useDebounce(searchValue, 500);

  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      handleSearchProject(searchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  const SeoList = async () => {
    try {
      setLoading(true);
      const { data, status } = await getSeoList(atob(id), rowParPage);
      if (status === 200) {
        setSeoUrlList(data?.data?.onPageSEORecords);
        setCrawledDate(data?.data?.onPageSEORecords ? data?.data?.onPageSEORecords?.data[0]?.updated_at : '');
        if (data?.data?.onPageSEORecords) {
          localStorage.setItem('last_edited_date', data?.data?.onPageSEORecords?.data[0]?.updated_at);
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);


    }
  };

  const handleChangePage = async (label) => {
    setSeoUrlList([]);
    setSearchValue(null);
    try {
      setLoading(true);
      if (label) {
        const { status, data } = await getSeoList(atob(id), rowParPage ?? "10", '', label);
        if (status === 200) {
          setSeoUrlList(data?.data?.onPageSEORecords)
        }
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  }

  const handleShowRowParPage = async (val) => {
    setSeoUrlList([]);
    setSearchValue(null);
    localStorage.setItem('page_seo', val);
    try {
      setLoading(true);
      setRowParPage(val);
      const { data, status } = await getSeoList(atob(id), val, '')
      if (status === 200) {
        setSeoUrlList(data?.data?.onPageSEORecords)
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  }

  const handleSearchProject = async (e) => {
    try {
      if (e) {
        setSearchValue(e);
        const { status, data } = await getSeoList(atob(id), rowParPage ?? "10", e, '');
        if (status === 200) {
          setSeoUrlList(data?.data?.onPageSEORecords);
        }
      }
    } catch (error) {

    }
  }
  const handleSearchChange = (e) => {
    if (!e.target.value) {
      SeoList();
    }
    setSearchValue(e.target.value);
  };

  useEffect(() => {
    if (columnValue && sortValue) {
      handleSorting();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortValue, columnValue])

  const handleSorting = async () => {
    setSeoUrlList([]);
    try {
      setLoading(true);
      const { status, data } = await getSeoList(atob(id), rowParPage ?? "10", '', "", columnValue, sortValue);
      if (status === 200) {
        setSeoUrlList(data?.data?.onPageSEORecords);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  }

  const SuggestedDetails = async () => {
    try {
      setLoading(true);
      setLoadingList(true);
      const { data, status } = await SeoSuggestedList(atob(id));
      if (status === 200) {
        setSuggestedList(data?.data);
        setSeoKeywordList(data?.data?.onPageSEORecords)
        setCrawledDate(data?.data?.onPageSEORecords ? data?.data?.onPageSEORecords[0]?.updated_at : '')
      }
      setLoading(false);
      setLoadingList(false);
    } catch (error) {
      setLoading(false);
      setLoadingList(false);


    }
  };

  const SeoAvailableStatus = async () => {
    try {
      if (limitValue?.value?.length > 0) {
        const payload = {
          page_limit: limitValue?.value
        }
        setStatusLoading(true);
        const { data, status } = await SeoCallback(atob(id), payload);
        if (status === 200) {
          toast.success(data?.message);
          setLimitValue({ value: data?.data?.seo_crawl_limit, label: data?.data?.seo_crawl_limit },)
          localStorage.setItem("selected_limit", JSON.stringify(limitValue));
          setAvailableValue(data?.data?.is_seo_available);
          localStorage.setItem("seo_available", data?.data?.is_seo_available)
        }
        setStatusLoading(false);
      } else {
        toast.error('Please Select page limit');
      }
    } catch (error) {
      setStatusLoading(false);

      errorToast(error);
    }
  };

  const sortUrlList = seoUrlList?.data?.sort((a, b) => {
    var targeteA = a?.targeted_keywords;
    var targeteB = b?.targeted_keywords;
    var defaultA = a?.defaultKeywords;
    var defaultB = b?.defaultKeywords;
    if (targeteA === targeteB || defaultA === defaultB) {
      return 0;
    } else if (targeteA?.length == 0 && defaultA?.length == 0) {
      return 1;
    } else if (targeteB?.length == 0 && defaultB?.length == 0) {
      return -1;
    }
    return 0;
  });

  const sortKeywordList = seoKeywordList?.sort((a, b) => {
    var targeteA = a?.targeted_keywords;
    var targeteB = b?.targeted_keywords;
    var defaultA = a?.defaultKeywords;
    var defaultB = b?.defaultKeywords;
    if (targeteA === targeteB || defaultA === defaultB) {
      return 0;
    } else if (targeteA?.length == 0 && defaultA?.length == 0) {
      return 1;
    } else if (targeteB?.length == 0 && defaultB?.length == 0) {
      return -1;
    }
    return 0;
  });

  const filterList = seoFilterStatus === 'all' ? sortKeywordList : sortKeywordList?.filter((item) => {
    switch (seoFilterStatus) {
      case 'error':
        return item?.error;
      case 'warning':
        return item?.warning;
      case 'suggestion':
        return item?.suggestion;
      case 'completed':
        return item?.completed;
      default:
        return false;
    }
  });

  const filterTitleList = filterList?.filter((item) => {
    switch (titleStatus) {
      // Error cases
      case 'misstitle':
        return item?.missingTitleErrorCount > 0;
      case 'duptitle':
        return item?.duplicateTitleErrorCount > 0;
      case 'defaulttitle':
        return item?.defaultTitleErrorCount > 0;
      case 'missdesc':
        return item?.missingDescErrorCount > 0;
      case 'dupdesc':
        return item?.duplicateDescErrorCount > 0;
      case 'defaultdesc':
        return item?.defaultDescErrorCount > 0;
      case 'missh1':
        return item?.missingH1ErrorCount > 0;
      case 'misscanonical':
        return item?.missCanonicalErrorCount > 0;
      case 'incanonical':
        return item?.inCanonicalErrorCount > 0;
      case 'atllinktext':
        return item?.altTextMissErrorCount > 0;
      case 'misssitemap':
        return item?.missSitemapErrorCount > 0;
      case 'blockedsitemap':
        return item?.blockedSitemapErrorCount > 0;
      case 'missschema':
        return item?.missSchemaErrorCount > 0;
      case 'titlenot':
        return item?.titleNotUpdatedErrorCount > 0;
      case 'descnot':
        return item?.descNotUpdatedErrorCount > 0;
      case 'brokenlink':
        return item?.brokenLinkErrorCount > 0;

      // Warning cases
      case 'specialchartile':
        return item?.specialCharTitleWarCount > 0;
      case 'keystufftile':
        return item?.keyStuffTitleWarCount > 0;
      case 'lengthtitle':
        return item?.lengthTitleWarCount > 0;
      case 'specialchardesc':
        return item?.specialCharDescWarCount > 0;
      case 'keystuffDesc':
        return item?.keyStuffDescWarCount > 0;
      case 'lengthdesc':
        return item?.lengthDescWarCount > 0;
      case 'headingsrtH1':
        return item?.headingSrtH1WarCount > 0;
      case 'hTagsmultiple':
        return item?.hTagsMultipleWarCount > 0;
      case 'altsize':
        return item?.altSizeWarCount > 0;

      // Suggestion cases
      case 'missKey':
        return item?.missKeyTitleSugCount > 0;
      case 'stopWord':
        return item?.stopWordTitleSugCount > 0;
      case 'misskeydesc':
        return item?.missKeyDescSugCount > 0;
      case 'descriptiveH1':
        return item?.descriptiveH1SugCount > 0;
      case 'regauditcanonical':
        return item?.regAuditCanonicalSugCount > 0;
      case 'alttextlen':
        return item?.altTextLenSugCount > 0;
      case 'submission':
        return item?.submissionSugCount > 0;

      default:
        return false;
    }
  });


  return (
    <>
      {website_audit === 'false' ? <SeoExpiredCard /> :
        <>
          <div className='seo-wrapper'>
            <div className="breadcrumb mb-3">
              <li><Link to="/project">Dashboard</Link></li>
              <li>On Page Seo</li>
            </div>
            {seo_available == 0 || seo_available == 1 || seo_available == 3 ? <>
              <OnpageConnection
                SeoAvailableStatus={SeoAvailableStatus}
                statusLoading={statusLoading}
                setLimitValue={setLimitValue}
                limitValue={limitValue}
                seoAvailable={seoAvailable}
              />
              {/* <button className='btn btn-sm btn-primary' onClick={handleShowConnectionModal}>OnpageConnection</button> */}
            </>
              : ''}
            {seo_available == 1 ?? statusLoading ? <div className="page-loading">Pls update words.. It can take a few minutes to hours, We will notify you via email once done.</div> : ''}
            {seo_available == 3 && <div className="page-loading text-danger">Something want a wrong please try again</div>}
            {seo_available == 2 ? <>
              <PageTopheader
                urlName={project_title}
                projectName={project_name}
                bgColor="90deg, #40146D -4.3%, #E72F68 22.09%, #FCBA7D 100%"
                pageName={<h5><strong>OnPage Audit</strong></h5>}
                iconName={<OnpageHeaderIcons />}
                disconnectBtn={
                  loading ? <Spinner animation="grow" size="sm" /> : <span className='crawled-date'>Last Crawled : {moment(crawledDate).format("DD MMM YYYY")}</span>
                }
              />
              <ListTable
                data={titleStatus ? filterTitleList : filterList}
                suggestedList={suggestedList}
                loading={loading}
                seoFilterStatus={seoFilterStatus}
                setSeoFilterStatus={setSeoFilterStatus}
                SuggestedDetails={SuggestedDetails}
                setSeoAvailable={setSeoAvailable}
                setTitleStatus={setTitleStatus}
                titleStatus={titleStatus}
                seoUrlList={sortUrlList}
                SeoList={SeoList}
                searchValue={searchValue}
                handleSearchChange={handleSearchChange}
                setSortValue={setSortValue}
                setColumnValue={setColumnValue}
                loadingList={loadingList}
                setSeoKeywordList={setSeoKeywordList}
                setSeoUrlList={setSeoUrlList}
              />
              {seoFilterStatus == "all" &&
                <div className='row g-3 align-items-center mt-1'>
                  <div className='col'>
                    <div className='show-pagination-block'>
                      <select className="form-control form-select" value={rowParPage} onChange={(e) => handleShowRowParPage(e.target.value)}>
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                        <option value="0">Show All</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-md-8'>
                    <CustomPagination data={seoUrlList} handleChangePage={handleChangePage} />
                  </div>
                </div>
              }
            </> : ''}
          </div>
        </>
      }
      <Modal backdrop="static" keyboard={false} show={connectionModalShow} onHide={handleCloseConnectionModal} size="xl" centered className='project-flow-modal' fullscreen={true} fade="false">
        <>
          <div className="modal-body">
            <SeoConnectionPage
              setConnectionModalShow={setConnectionModalShow}
            />
          </div>
        </>
      </Modal>
    </>
  )
}

export default SeoOnPage
