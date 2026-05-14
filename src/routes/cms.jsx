import React, { lazy } from "react";
import { Route, Navigate, Routes } from "react-router-dom";
const BlogAuthor = lazy(() => import("../pages/BlogAuthor"));
const BlogsPage = lazy(() => import("../pages/Blog"));
const AddBlogModal = lazy(() => import("../pages/Blog/components/AddBlog"));
const UpdateBlogModal = lazy(() => import("../pages/Blog/components/UpdateBlog"));
const BlogUser = lazy(() => import("../pages/BlogUser"));
const Layout = lazy(() => import('../Layout'));
const TrashListTable = lazy(() => import("../pages/Blog/components/Trash-list-table"));
const CmsRoutes = () => {
  return (
    <Routes>
      <Route path="/cms" element={<Layout />}>
        <Route path="/cms" element={<BlogsPage />} />
        <Route path="/cms/author" element={<BlogAuthor />} />
        <Route path="/cms/blog" element={<BlogsPage />} />
        <Route path="/cms/blog-restore" element={<TrashListTable />} />
        <Route path="/cms/add-blog" element={<AddBlogModal />} />
        <Route path="/cms/update-blog/:blog_id" element={<UpdateBlogModal />} />
        <Route path="/cms/blog-user" element={<BlogUser />} />
        <Route path="*" element={<Navigate to="/cms" />} />
      </Route>
      <Route path="*" element={<Navigate to="/cms" />} />
    </Routes>
  );
};

export default CmsRoutes;
