import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { CheckSubscription, errorToast, isArrayValid } from '../../helper';
import { BlogSubUsers } from '../../services/blog-sub-user';
import ListTable from './components/list-table';

const BlogUser = () => {
  const { expired, varified } = CheckSubscription();
  const [show, setShow] = useState(false);
  const [userList, setUserList] = useState([]);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);


  const fetchBlogUserList = async () => {
    try {
      setLoading(true);
      const { data, status } = await BlogSubUsers();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          full_name: `${item?.first_name} ${item?.last_name}`,
          ...item
        })) || [];
        setUserList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };
  useEffect(() => {
    fetchBlogUserList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="card mb-0">
        <div className="card-body p-4">
          <div className="gtable">
            <ListTable
              data={userList}
              fetchBlogUserList={fetchBlogUserList}
              show={show}
              setShow={setShow}
              loading={loading}
              handleShow={handleShow}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogUser;
