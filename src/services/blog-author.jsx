import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const AuthorsList = async () => {
  const { data, status } = await instance.get("/authors");
  return { data, status };
};

export const AddAuthors = async (formData) => {
  const { data, status } = await instance.post("/authors", formData);
  return { data, status };
};

export const UpdateAuthors = async (id, formData) => {
  const { data, status } = await instance.post(`/authors/${id}/update`, formData);
  return { data, status };
};

export const BlogAuthorsDetails = async (id) => {
  const { data, status } = await instance.get(`/authors/${id}`);
  return { data, status };
};

export const DeleteAuthors = async (id) => {
  const { data, status } = await instance.delete(`/authors/${id}`);
  return { data, status };
};

export const BlogAuthorsList = async () => {
  const { data, status } = await instance.get(`/author-list`);
  return { data, status };
};