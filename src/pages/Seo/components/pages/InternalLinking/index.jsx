import React, { useEffect, useState } from 'react'
import { Dropdown, Spinner, Tooltip, OverlayTrigger } from 'react-bootstrap'
import CustomTable from '../../../../../components/table';
import { Link, useParams } from 'react-router-dom';
import { DeleteKeyword, GetInternalLinkList } from '../../../../../services/seo';
import { toast } from 'react-toastify';
import { CommonSearchBar, errorToast, getPagination, isArrayValid } from '../../../../../helper';
import AddKeywordModal from './add-keyword';
import TablePagination from '../../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import DeleteModal from '../../../../../components/common-modal/delete-modal';

const InternalLinking = () => {
  const { id } = useParams();
  const [linkDetails, setLinkDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const optimizations_id = localStorage.getItem('optimizations_id');
  const optimizations_url = localStorage.getItem('optimizations_url') && atob(localStorage.getItem('optimizations_url'));
  const [selectKeywordId, setSelectKeywordId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setSelectKeywordId(id);
    setShowDelete(true);
  };

  useEffect(() => {
    if (optimizations_id) {
      FetchSeoDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const FetchSeoDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetInternalLinkList(optimizations_id);
      if (status === 200) {
        setLinkDetails(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const InternalKeywordDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await DeleteKeyword(selectKeywordId);
      if (status === 200) {
        await FetchSeoDetails();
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

  const columns = [
    {
      dataField: 'url',
      text: 'Inbound Links',
      sort: true,
      formatter: (_, item) => {
        return (
          <div className='link-title'>
            <span className='blue url'>{item?.url}</span>
            <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>} >
              <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-link"></i></Link>
            </OverlayTrigger>
          </div>
        );
      },
    },
    {
      dataField: 'int_link_keywords',
      text: 'Anchor text / image',
      sort: true,
      formatter: (_, item) => {
        return (
          <>
            {item?.int_link_keywords != 0 ? <ul className='keyword-tags-list'>
              {isArrayValid(item?.int_link_keywords)?.map((item, i) => {
                return (
                  <>
                    <li className={item?.is_manual == 1 ? 'bg-primary' : ''}>
                      <div className={item?.is_delete == 1 ? 'text-decoration-line-through' : ''}>{item?.keyword}</div>
                      {item?.is_delete == 0 ? <span className='close-icon ri-close-fill' onClick={() => handleShowDelete(item?.id)}></span> : ''}
                    </li>
                  </>
                );
              })}
            </ul> : '-'}
          </>
        );
      },
      headerStyle: () => {
        return { minWidth: 200 };
      },
    },
    {
      text: 'Action',
      formatter: (_, item) => {
        return (
          <>
            <div className="d-flex action-btn">
              <Dropdown className='keyword-dropdown'>
                <Dropdown.Toggle className='btn-sm btn-success'>Add</Dropdown.Toggle>
                <Dropdown.Menu>
                  <AddKeywordModal
                    FetchSeoDetails={FetchSeoDetails}
                    linkId={item?.id}
                  />
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    },
  ];

  const selectRow = {
    mode: "checkbox",
  };
  const tableId = 'internal';
  const { data, pagination } = TablePagination(linkDetails?.intLinkDetails, tableId, 10);
  return (
    <>
      <div className='internal-linking-wrapper'>
        <div className="breadcrumb">
          <li><Link to="/project">Dashboard</Link></li>
          <li><Link to={`/project/${id}/on-page-seo`}>On Page Seo</Link></li>
          <li><Link to={`/project/${id}/optimizations-page`}>Optimizations</Link></li>
          <li>Internal Linking</li>
        </div>
        <div className='row'>
          <div className='col-md-12'>
            <div className='card linking-card' style={{ "--color": "#F564A7" }}>
              <div className='card-body'>
                <div className='title-link'>
                  <span className='btn-pink' style={{ "--bgcolor": "#f564a71f" }}>EXISTING LINKS</span>
                  <div className='existing-link'><i className="ri-link"></i></div>
                </div>
                <h4>{linkDetails?.intLinksCount ?? linkDetails?.intLinksCount}</h4>
                <div className='title-btn'>
                  <h6>Internal Linking</h6>
                  <button className='btn btn-secondary btn-sm'>Edit</button>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div className='title-list-block'>
          <h6 className='g-title m-0 blue word-wrap'>{optimizations_url ? <>{optimizations_url}<Link to={optimizations_url} target='_blank' style={{ cursor: "pointer" }} className='ms-1'><i className="ri-link"></i></Link></> : ''}</h6>

        </div>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={linkDetails?.intLinkDetails || []}
          selectRow={selectRow}
          columns={columns}
          search
        >
          {
            props => (
              <>
                <div className='title-list-block'>
                  <CommonSearchBar searchProps={props.searchProps}/>
                </div>
                <div className='gtable intlink-table'>
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(linkDetails?.intLinkDetails, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>

      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='keyword'
        btnComponent={<button type="button" onClick={InternalKeywordDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default InternalLinking
