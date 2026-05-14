import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
const BlogsPage = lazy(() => import('../pages/Blog'));
const AddBlogModal = lazy(() => import('../pages/Blog/components/AddBlog'));
const UpdateBlogModal = lazy(() => import('../pages/Blog/components/UpdateBlog'));
const Layout = lazy(() => import('../Layout'));
const CmsSubUser = () => {
  return (
    <Routes>
      <Route path="/cms" element={<Layout />}>
        <Route path="/cms" element={<BlogsPage />} />
        <Route path="/cms/blog" element={<BlogsPage />} />
        <Route path="/cms/add-blog" element={<AddBlogModal />} />
        <Route path="/cms/update-blog/:blog_id" element={<UpdateBlogModal />} />
        <Route path="*" element={<Navigate to="/cms" />} />
      </Route>
      <Route path="*" element={<Navigate to="/cms" />} />
    </Routes>
  );
}

export default CmsSubUser;