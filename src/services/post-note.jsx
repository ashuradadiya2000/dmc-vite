import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const NotesList = async (project_id) => {
  const { data, status } = await instance.get(`/social-media-notes?project_id=${project_id ?? ''}`);
  return { data, status };
};

export const AddNotes = async (formData) => {
  const { data, status } = await instance.post("/social-media-notes", formData);
  return { data, status };
};

export const UpdateNotes = async (id, formData) => {
  const { data, status } = await instance.post(`/social-media-notes/${id}/update`, formData);
  return { data, status };
};

export const NotesDetails = async (id) => {
  const { data, status } = await instance.get(`/social-media-notes/${id}`);
  return { data, status };
};

export const DeleteAuthors = async (id) => {
  const { data, status } = await instance.delete(`/social-media-notes/${id}`);
  return { data, status };
};
