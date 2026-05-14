import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { ExternalDeleteLink, GetExternalLinkList } from '../../../../../services/seo';
import { toast } from 'react-toastify';
import { Dropdown, Modal, OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import CustomTable from '../../../../../components/table';
import TablePagination from '../../../../../components/table/table-pagination';
import AddLink from './add-link';
import UpdateLink from './update-link';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { CommonSearchBar, errorToast, getPagination } from '../../../../../helper';

const ExternalLinking = () => {
  const { id } = useParams();
  const [linkDetails, setLinkDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const optimizations_id = localStorage.getItem('optimizations_id');
  const optimizations_url = localStorage.getItem('optimizations_url') && atob(localStorage.getItem('optimizations_url'));
  const [isLoading, setIsLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [selectKeywordId, setSelectKeywordId] = useState(null);
  const handleShowDelete = (id) => {
    setSelectKeywordId(id);
    setShowDelete(true);
  };

  useEffect(() => {
    if (optimizations_id) {
      FetchExternalDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const FetchExternalDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetExternalLinkList(optimizations_id);
      if (status === 200) {
        setLinkDetails(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const SocialLinkDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await ExternalDeleteLink(selectKeywordId);
      if (status === 200) {
        await FetchExternalDetails();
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
      keyField: 'id',
      text: 'No.',
      headerStyle: () => {
        return { minWidth: 50, width: 50 };
      },
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'url',
      text: 'URL',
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
      text: 'Anchor text / image',
      sort: true,
      formatter: (_, item) => {
        const url = item?.text_or_image
        const isValidURL = (url) => {
          const urlRegex = /^(http|https|data):[^ "]+$/;
          return urlRegex.test(url);
        }
        if (isValidURL(url)) {
          return <img src={item?.text_or_image} alt={item?.text_or_image} />;
        } else {
          return item?.text_or_image ? item?.text_or_image : '-';
        }
      },
      headerStyle: () => {
        return { minWidth: 200 };
      },
    },
    {
      dataField: 'follow',
      text: 'Follow/No Follow',
      sort: true,
      formatter: (_, item) => {
        return (
          <>{item?.follow ? item?.follow : '-'}</>
        );
      },
    },
    {
      text: 'Notes',
      formatter: (_, item) => {
        return (
          <>
            <div className="d-flex action-btn-group">
              {item?.note ? <><span>{item?.note}</span></> : <>
                <Dropdown className='external-link-dropdown'>
                  <Dropdown.Toggle className="text-primary p-1"><i className="ri-add-line font-size-16"></i></Dropdown.Toggle>
                  <Dropdown.Menu>
                    <AddLink
                      linkId={item?.id}
                      FetchExternalDetails={FetchExternalDetails}
                    />
                  </Dropdown.Menu>
                </Dropdown>
              </>}
              <UpdateLink
                FetchExternalDetails={FetchExternalDetails}
                linkId={item?.id}
                items={item}
              />
              <button className="btn dropdown-toggle text-danger p-1 ms-2" disabled={!item?.note?.length > 0} onClick={() => handleShowDelete(item?.id)} style={{ border: 0 }} >
                <i className="ri-delete-bin-5-fill font-size-16"></i>
              </button>
            </div>
          </>
        );
      },
      headerStyle: () => {
        return { width: 250, minWidth: 250 };
      },
    },
  ];

  const tableId = 'external';
  const { pagination } = TablePagination(linkDetails, tableId, 10);
  return (
    <>
      <div className='internal-linking-wrapper'>
        <div className="breadcrumb">
          <li><Link to="/project">Dashboard</Link></li>
          <li><Link to={`/project/${id}/on-page-seo`}>On Page Seo</Link></li>
          <li><Link to={`/project/${id}/optimizations-page`}>Optimizations</Link></li>
          <li>external Link</li>
        </div>
        <div className='title-list-block'>
          <h6 className='g-title m-0 blue word-wrap'>{optimizations_url ? <>{optimizations_url}<Link to={optimizations_url} target='_blank' style={{ cursor: "pointer" }} className='ms-1'><i className="ri-link"></i></Link></> : ''}</h6>
        </div>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={linkDetails || []}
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
                    pagination={getPagination(linkDetails, pagination)}
                    loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>
      <Modal backdropClassName="backdrop-overly" show={showDelete} onHide={handleCloseDelete} centered>
        <div className="modal-header ghead">
          <h5 className="modal-title">Delete Note</h5>
          <button type="button" className="btn-close" onClick={handleCloseDelete}></button>
        </div>
        <div className="modal-body">
          <div className="content-block">
            <p className="font-size-16 mb-2">You can delete your Lorem Ipsum notes here</p>
          </div>
          <div className="action-btn text-end">
            <button className='btn btn-danger btn-sm' disabled={isLoading} type="submit" onClick={SocialLinkDelete}>
              Yes, Delete {isLoading && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ExternalLinking
