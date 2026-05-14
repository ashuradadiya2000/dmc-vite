import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { toast } from 'react-toastify';
import { CheckSubscription, errorToast } from '../../helper';
import { AuthorsList } from '../../services/blog-author';

const BlogAuthor = () => {
  const { expired, varified } = CheckSubscription();
  const [authorList, setAuthorList] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchGoogleAuthorsList = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuthorsList();
      if (status === 200) {
        setAuthorList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    fetchGoogleAuthorsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="gtable">
        <ListTable
          data={authorList}
          fetchGoogleAuthorsList={fetchGoogleAuthorsList}
          loading={loading}
        />
      </div>
    </>
  );
};

export default BlogAuthor;
