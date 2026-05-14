import React, { useEffect, useState } from 'react'
import { Spinner, Tooltip, OverlayTrigger } from 'react-bootstrap'
import CustomTable from '../../../../../components/table';
import { Link } from 'react-router-dom';
import { DeleteKeyword, GetInternalLinkList } from '../../../../../services/seo';
import { toast } from 'react-toastify';
import { CommonSearchBar, errorToast, getPagination, isArrayValid } from '../../../../../helper';
import TablePagination from '../../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import DeleteModal from '../../../../../components/common-modal/delete-modal';

const InternalLinkingNew = ({ titleId }) => {
  const [linkDetails, setLinkDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectKeywordId, setSelectKeywordId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setSelectKeywordId(id);
    setShowDelete(true);
  };

  useEffect(() => {
    if (titleId) {
      FetchSeoDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const FetchSeoDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await GetInternalLinkList(titleId);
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
      text: 'URL',
      sort: true,
      formatter: (_, item) => {
        return (
          <div className='link-title'>
            <span className='blue url'>{item?.url}</span>
            <OverlayTrigger overlay={<Tooltip className="url-tooltip">{item?.url}</Tooltip>} >
              <Link to={item?.url} target='_blank' style={{ cursor: "pointer" }}><i className="ri-external-link-fill"></i></Link>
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
      // headerStyle: () => {
      //   return { minWidth: 200 };
      // },
    },
    // {
    //   text: 'Action',
    //   formatter: (_, item) => {
    //     return (
    //       <>
    //         <div className="d-flex action-btn">
    //           <Dropdown className='keyword-dropdown'>
    //             <Dropdown.Toggle className='btn-sm btn-success'>Add</Dropdown.Toggle>
    //             <Dropdown.Menu>
    //               <AddKeywordModal
    //                 FetchSeoDetails={FetchSeoDetails}
    //                 linkId={item?.id}
    //               />
    //             </Dropdown.Menu>
    //           </Dropdown>
    //         </div>
    //       </>
    //     );
    //   },
    //   headerStyle: () => {
    //     return { width: 150, minWidth: 150 };
    //   },
    // },
  ];

  const selectRow = {
    mode: "checkbox",
  };
  const tableId = 'internal';
  const { pagination } = TablePagination(linkDetails?.intLinkDetails, tableId, 10);
  return (
    <>
      <div className="modal-body title-modal">
        <div className='total-internal-card'>
          <div className='card-img'>
            <img src={require("../../../../../assets/images/seo-icons/internal.png")} alt="" />
          </div>
          <div className='card-content'>
            <h4>{linkDetails?.intLinksCount ?? linkDetails?.intLinksCount}</h4>
            <p>Internal Linking</p>
          </div>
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

export default InternalLinkingNew
