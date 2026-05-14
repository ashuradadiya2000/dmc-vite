import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const BlogsList = async () => {
  const { data, status } = await instance.get("/blogs");
  return { data, status };
};

export const Addblogs = async (formData) => {
  const { data, status } = await instance.post("/blogs", formData);
  return { data, status };
};

export const UpdateBlog = async (id, formData) => {
  const { data, status } = await instance.post(`/blogs/${id}/update`, formData);
  return { data, status };
};

export const BlogDataDetails = async (id) => {
  const { data, status } = await instance.get(`/blogs/${id}`);
  return { data, status };
};

export const DeleteBlog = async (id) => {
  const { data, status } = await instance.delete(`/blogs/${id}`);
  return { data, status };
};

export const BlogDraftStatus = async (id) => {
  const { data, status } = await instance.get(`/blogs/${id}/change-draft-status`);
  return { data, status };
};

export const BlogCategories = async (project_id) => {
  const { data, status } = await instance.get(`/blog-categories?project_id=${project_id}`);
  return { data, status };
};

export const BlogProjectList = async () => {
  const { data, status } = await instance.get(`/blog-project-list`);
  return { data, status };
};

export const BlogSoftDelete = async () => {
  const { data, status } = await instance.get(`/blogs-soft-delete-list`);
  return { data, status };
};

export const BlogRestore = async (id) => {
  const { data, status } = await instance.get(`/blog/${id}/restore`);
  return { data, status };
};
export const BlogDestroy = async (id) => {
  const { data, status } = await instance.get(`/blog/${id}/force-destroy`);
  return { data, status };
};