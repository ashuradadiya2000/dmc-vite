import React, { useEffect, useState } from 'react'
import { Spinner } from 'react-bootstrap'
import { ExistingAddKeywords, ExistingKeywords, TargetedDeleteKeyword } from '../../../../../services/seo';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { errorToast, isArrayValid, LoadingMessage } from '../../../../../helper';
import SuggestedKeywordTable from './suggest-table';
import GscKeywordTable from './gsc-table';
import DeleteModal from '../../../../../components/common-modal/delete-modal';

const SuggestedKeywordModal = ({ handleKeywordClose, keywordId, SuggestedDetails, SeoList, setKeywordShow }) => {
  let { id } = useParams();
  const [existingList, setExistingList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [keywordLoading, setKeywordLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectKeywordId, setSelectKeywordId] = useState(null);
  const [selectKeyword, setSelectKeyword] = useState([]);
  const [selectKeywordList, setSelectKeywordList] = useState([]);
  const [selectGscKeyword, setSelectGscKeyword] = useState([]);
  const [selectGscKeywordList, setSelectGscKeywordList] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [gscSearchValue, setGscSearchValue] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);

  const handleShowDelete = (id) => {
    setSelectKeywordId(id);
    setShowDelete(true);
    setSearchValue("");
    setGscSearchValue("");
  };

  useEffect(() => {
    if (keywordId) {
      FetchSeoDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywordId]);

  const FetchSeoDetails = async () => {
    try {
      setLoading(true);
      const { data, status } = await ExistingKeywords(atob(id), keywordId);
      if (status === 200) {
        setExistingList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      
      errorToast(error);
    }
  };

  const AddKeywordsList = async () => {
    setSearchValue("");
    setGscSearchValue("");
    try {
      if (selectKeyword && selectKeyword?.length > 0 || selectGscKeyword && selectGscKeyword?.length > 0) {
        var tempArr = [];
        for (const obj of selectKeywordList) {
          tempArr.push({
            keyword: obj?.keyword,
            keyword_difficulty: obj?.keyword_difficulty,
            search_volume: obj?.search_volume,
          });
        }
        for (const obj of selectGscKeywordList) {
          tempArr.push({
            keyword: obj?.keyword,
            keyword_difficulty: obj?.keyword_difficulty,
            search_volume: obj?.search_volume,
          });
        }
        let payload = {
          keywords: tempArr ?? 0,
        };
        setKeywordLoading(true);
        const { data, status } = await ExistingAddKeywords(keywordId, payload);
        if (status === 200) {
          setKeywordShow(false);
          await FetchSeoDetails();
          await SeoList();
          await SuggestedDetails();
          toast.success(data?.message);
          setSelectGscKeyword([]);
          setSelectKeyword([]);
          setSelectKeywordList([]);
          setSelectGscKeywordList([]);
        }
        setKeywordLoading(false);
      }
    } catch (error) {
      setKeywordLoading(false);
      
      errorToast(error);
    }
  };

  const SuggestedKeywordDelete = async () => {
    try {
      setIsLoading(true);
      const { data, status } = await TargetedDeleteKeyword(selectKeywordId);
      if (status === 200) {
        setShowDelete(false);
        await FetchSeoDetails();
        await SeoList();
        await SuggestedDetails();
        toast.success(data?.message);
        setSelectGscKeyword([]);
        setSelectKeyword([]);
      }
      setIsLoading(false);
    } catch (error) {
      
      setIsLoading(false);
      setShowDelete(false);
      errorToast(error);
    }
  };
  return (
    <>
      <div className="modal-body">
        <h6 className='sort-info'>You can select a specific keywords asper the relevance.</h6>
        {loading ? <LoadingMessage className="mb-3"/> : <>
          {existingList?.defaultKeywords?.length > 0 || existingList?.targeted_keywords?.length > 0 ? <>
            <label className="form-label">Suggested Keywords</label>
            <ul className='keyword-tags-list keyword-tag-card'>
              {isArrayValid(existingList?.defaultKeywords)?.map((item, i) => {
                return (
                  <li key={i}>{item?.keyword}</li>
                );
              })}
              {isArrayValid(existingList?.targeted_keywords)?.map((item, i) => {
                return (
                  <li key={i} className="bg-primary">{item?.targeted_keyword} <span className='close-icon ri-close-fill' onClick={() => handleShowDelete(item?.id)}></span></li>
                );
              })}
            </ul>
          </> : ''}
        </>}
        <form>
          <div className='row g-4'>
            <div className='col-lg-6'>
              <SuggestedKeywordTable
                data={existingList?.suggestKeyword}
                loading={loading}
                setSelectKeyword={setSelectKeyword}
                selectKeyword={selectKeyword}
                setSelectKeywordList={setSelectKeywordList}
                selectKeywordList={selectKeywordList}
                setSearchValue={setSearchValue}
                searchValue={searchValue}
              />
            </div>
            <div className='col-lg-6'>
              <GscKeywordTable
                data={existingList?.gscKeywords}
                loading={loading}
                setSelectGscKeyword={setSelectGscKeyword}
                selectGscKeyword={selectGscKeyword}
                setSelectGscKeywordList={setSelectGscKeywordList}
                selectGscKeywordList={selectGscKeywordList}
                setGscSearchValue={setGscSearchValue}
                gscSearchValue={gscSearchValue}
              />
            </div>
          </div>
        </form>
      </div>
      <div className="modal-footer">
        <div className="action-btn text-end">
          <button className="btn btn-secondary btn-sm me-3 min-w-100" onClick={handleKeywordClose} type="button">Cancel</button>
          <button className='btn btn-primary btn-sm min-w-100' type="submit" disabled={keywordLoading} onClick={AddKeywordsList}>
            Submit {keywordLoading && <Spinner className="ms-2" size='sm' />}
          </button>
        </div>
      </div>
      <DeleteModal
        backdropClassName="backdrop-overly"
        size={'md'}
        show={showDelete}
        onHide={handleCloseDelete}
        contentText='keyword'
        btnComponent={<button type="button" onClick={SuggestedKeywordDelete} disabled={isLoading} className="btn btn-danger btn-sm">
          Yes, delete it! {isLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default SuggestedKeywordModal
