import React from 'react'
import CustomTable from '../../../components/table'
import moment from 'moment';
import { Link } from 'react-router-dom';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { isArrayValid } from '../../../helper';

const ListTablePagination = ({ data, loading, handleOptimization, seoFilterStatus, handleShowDelete, SeoReacheck, handleVerifyUrl, handleKeywordShow, handleSearchChange, searchValue, setSortValue, setColumnValue }) => {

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
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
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
      id: '4',
      dataField: 'updated_at',
      text: 'Last Update',
      sort: true,
      sortFunc: (a, b, order, dataField, rowA, rowB) => {
        setSortValue(order);
        setColumnValue(dataField);
      },
      formatter: (_, item) => {
        return (
          <><span> {moment(item?.updated_at).format("DD MMM YYYY")} </span></>
        )
      }
    },
    {
      id: '5',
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
                <li className="dropdown-item" onClick={() => handleKeywordShow(item?.id)}><i className="ri-search-eye-line"></i> From Existing Keyword</li>
              </ul>
            </div>
          </div>
        );
      },
    }
  ];

  return (
    <>
      <div className='title-list-block'>
        <div className='searchbar-block'>
          <input
            type='search'
            className="form-control"
            placeholder="Search..."
            value={searchValue ?? ''}
            onChange={handleSearchChange}
          />
        </div>
      </div>
      <div className='gtable bg-default'>
        <CustomTable
          bootstrap4
          keyField="id"
          data={data || []}
          columns={columns}
          loading={loading}
        />
      </div>
    </>
  )
}

export default ListTablePagination
