import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const CouponList = async (value, search, page, sortColumn, sortOrder) => {
  const { data, status } = await instance.get(`/coupons?per_page=${value ?? ''}&search=${search ?? ''}&page=${page ?? ''}&sortColumn=${sortColumn ?? ''}&sortOrder=${sortOrder ?? ''}`);
  return { data, status };
};

export const AddCouponDetail = async (formData) => {
  const { data, status } = await instance.post("/coupons", formData);
  return { data, status };
};

export const DeleteCoupons = async (id) => {
  const { data, status } = await instance.delete(`/coupons/${id}`);
  return { data, status };
};

export const CouponStatus = async () => {
  const { data, status } = await instance.get(`/coupon-enable-disable`);
  return { data, status };
};