import React, { useEffect, useState } from 'react';
import ListTable from './components/list-table';
import { errorToast, isArrayValid } from '../../helper';
import { BlogsList } from '../../services/cms-blog';

const BlogsPage = () => {
  const [blogList, setBlogList] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchBlogsList = async () => {
    try {
      setLoading(true);
      const { data, status } = await BlogsList();
      if (status === 200) {
        const arrList = isArrayValid(data?.data)?.map(item => ({
          project_title: item?.project?.title,
          author_name: item?.author?.name,
          ...item
        }));
        setBlogList(arrList);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error); 
    }
  };
  useEffect(() => {
    fetchBlogsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="gtable">
        <ListTable
          data={blogList}
          fetchBlogsList={fetchBlogsList}
          loading={loading}
          setBlogList={setBlogList}
        />
      </div>
    </>
  );
};

export default BlogsPage;
