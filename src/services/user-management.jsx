import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const UserListDetail = async () => {
  const { data, status } = await instance.get("/get-all-users");
  return { data, status };
};

export const AddUserDetail = async (payload) => {
  const { data, status } = await instance.post("/add-user", payload);
  return { data, status };
};

export const UpdateUserDetail = async (id, payload) => {
  const { data, status } = await instance.post(`/user/${id}/update`, payload);
  return { data, status };
};

export const userDataShow = async (id) => {
  const { data, status } = await instance.get(`/user/${id}/show`);
  return { data, status };
};

export const deleteUser = async (id) => {
  const { data, status } = await instance.get(`/user/${id}/delete`);
  return { data, status };
};

export const userActive = async (id) => {
  const { data, status } = await instance.get(`/user/${id}/is-active`);
  return { data, status };
};

export const MailNotification = async (id) => {
  const { data, status } = await instance.get(`/user/${id}/mail-notification`);
  return { data, status };
};

export const RoleList = async () => {
  const { data, status } = await instance.get(`/roles`);
  return { data, status };
};

export const GenerateNewUserPass = async (id, formdata) => {
  const { data, status } = await instance.post(`/generate/${id}/new-user-pass`, formdata);
  return { data, status };
};

export const GetPermissionsList = async () => {
  const { data, status } = await instance.get(`/permissions`);
  return { data, status };
};

export const MailUserNotification = async (id) => {
  const { data, status } = await instance.get(`/user/${id}/notification`);
  return { data, status };
};

export const UpdateUserNotification = async (id, formdata) => {
  const { data, status } = await instance.post(`/user/${id}/notification-update`, formdata);
  return { data, status };
};


export const SubUserListDetail = async () => {
  const { data, status } = await instance.get("/user-project-assigned-list");
  return { data, status };
};

export const SubProjectList = async () => {
  const { data, status } = await instance.get("/sub-user-project-list");
  return { data, status };
};

export const NotAssignUserList = async (id) => {
  const { data, status } = await instance.get(`/project-not-assign/${id}/user-list`);
  return { data, status };
};

export const AddSubUserDetail = async (id, payload) => {
  const { data, status } = await instance.post(`/assign-project/${id}/user`, payload);
  return { data, status };
};

export const UpdateSubUserDetail = async (id, payload) => {
  const { data, status } = await instance.post(`/assign-project/${id}/user`, payload);
  return { data, status };
};

export const TeamLeaderList = async () => {
  const { data, status } = await instance.get(`/get-tl-list`);
  return { data, status };
};


export const TeamProjectList = async (tl_project_id) => {
  const { data, status } = await instance.get(`/tl-project-list/${tl_project_id}`);
  return { data, status };
};

export const ParentPermissionsPosition = async (position, parent_name) => {
  const { data, status } = await instance.get(`/chn-perm-parent-pos?position=${position}&parent_name=${parent_name}`);
  return { data, status };
};

export const PermissionsInnerPosition = async (position, parent_name, name) => {
  const { data, status } = await instance.get(`/chn-perm-pos?position=${position}&parent_name=${parent_name}&name=${name}`);
  return { data, status };
};

export const CheckMailExists = async (email) => {
  const { data, status } = await instance.get(`/check-mail-exists?email=${email}`);
  return { data, status };
};