import { httpService } from './axios';
const instance = new httpService().getServiceInstance();

// export const subscriptionDetails = async (id) => {
//   const { data, status } = await instance.get(`/subscription/${id}`);
//   return { data, status };
// };

export const subscriptionDetails = async (id) => {
  const { data, status } = await instance.get(`/v2-subscription/${id}`);
  return { data, status };
};

// export const subscriptionStore = async (payload) => {
//   const { data, status } = await instance.post(`/subscription`, payload);
//   return { data, status };
// };
export const subscriptionStore = async (payload) => {
  const { data, status } = await instance.post(`/v2-subscription`, payload);
  return { data, status };
};

// export const subscriptionUpdate = async (id, payload) => {
//   const { data, status } = await instance.post(`/subscription/update/${id}`, payload);
//   return { data, status };
// };

export const subscriptionUpdate = async (id, payload) => {
  const { data, status } = await instance.post(`/v2-subscription/${id}/update`, payload);
  return { data, status };
};

export const UpdatePricing = async (range_id, formdata) => {
  const { data, status } = await instance.post(`/v2-subscription/${range_id}/update-pricing`, formdata);
  return { data, status };
};

export const subscriptionFeatureList = async () => {
  const { data, status } = await instance.get(`/subscription-feature`);
  return { data, status };
};

export const addfeatureDetail = async (formdata) => {
  const { data, status } = await instance.post(`/subscription-feature`, formdata);
  return { data, status };
};

export const featureDetails = async (id) => {
  const { data, status } = await instance.get(`/subscription-feature/${id}`);
  return { data, status };
};

export const featureDetailsUpdate = async (id, formdata) => {
  const { data, status } = await instance.post(`/subscription-feature/${id}/update`, formdata);
  return { data, status };
};

export const featureDetailsDelete = async (id) => {
  const { data, status } = await instance.delete(`/subscription-feature/${id}`);
  return { data, status };
};

export const addfeatureItems = async (formData) => {
  const { data, status } = await instance.post(`/subscription-feature-item`, formData);
  return { data, status };
};

export const featureItemDetails = async (id, formdata) => {
  const { data, status } = await instance.get(`/subscription-feature-item/${id}`, formdata);
  return { data, status };
};

export const featureItemUpdate = async (id, formdata) => {
  const { data, status } = await instance.post(`/subscription-feature-item/${id}/update`, formdata);
  return { data, status };
};
export const DefultFeatureItemUpdate = async (id, formdata) => {
  const { data, status } = await instance.post(`/sub-feature-item/${id}/update-tooltip`, formdata);
  return { data, status };
};

export const featureItemDelete = async (id) => {
  const { data, status } = await instance.delete(`/subscription-feature-item/${id}`);
  return { data, status };
};

// export const planDelete = async (id) => {
//   const { data, status } = await instance.delete(`/subscription/${id}`);
//   return { data, status };
// };

export const planDelete = async (id) => {
  const { data, status } = await instance.delete(`/v2-subscription/${id}`);
  return { data, status };
};

// export const fetchPlan = async () => {
//   const { data, status } = await instance.get(`/subscription`);
//   return { data, status };
// };
export const FetchSubscriptionPlan = async () => {
  const { data, status } = await instance.get(`/v2-subscription`);
  return { data, status };
};

export const planDetailsList = async () => {
  const { data, status } = await instance.get(`/plan-list`);
  return { data, status };
};

export const planDetailsV2List = async (sub_cat_id, sub_user_type) => {
  const { data, status } = await instance.get(`/v2-plan-list?sub_cat_id=${sub_cat_id}&sub_type=${sub_user_type}`);
  return { data, status };
};

export const specialPlansList = async (is_allin_one) => {
  const { data, status } = await instance.get(`/v2-plan-list?is_allin_one=${is_allin_one}`);
  return { data, status };
};

export const subscriptionPayment = async (formdata) => {
  const { data, status } = await instance.post(`/stripe-subscription`, formdata);
  return { data, status };
};

export const WpsubscriptionPayment = async (payload) => {
  const { data, status } = await instance.post(`/stripe-subscription`, payload);
  return { data, status };
};

export const SubscriptionAssignFree = async (payload) => {
  const { data, status } = await instance.post(`/assign-free-sub`, payload);
  return { data, status };
};

export const SubscriptionWpFreePlan = async (formdata) => {
  const { data, status } = await instance.post(`/assign-free-wp-ai-plan`, formdata);
  return { data, status };
};

export const SubscriptionWpPlan = async (formdata) => {
  const { data, status } = await instance.post(`/stripe-wp-ai-payment`, formdata);
  return { data, status };
};

export const PaymentCardUpdate = async () => {
  const { data, status } = await instance.get(`/payment-card-update`);
  return { data, status };
};

export const cancelSubscription = async (formdata) => {
  const { data, status } = await instance.post(`/cancel-stripe-subscription`, formdata);
  return { data, status };
};

// export const cancelSubscription = async () => {
//   const { data, status } = await instance.get(`/cancel-stripe-subscription`);
//   return { data, status };
// };

export const renewSubscription = async () => {
  const { data, status } = await instance.get(`/resume-stripe-subscription`);
  return { data, status };
};

export const subscriptionTransaction = async (user_Id) => {
  const { data, status } = await instance.get(`/subscription-transaction?user_id=${user_Id}`);
  return { data, status };
};

export const UserHistory = async (user_Id, startDate, endDate) => {
  const { data, status } = await instance.get(`/user-entries?user_id=${user_Id}&startDate=${startDate ?? ''}&endDate=${endDate ?? ''}`);
  return { data, status };
};

export const paymentCardDetails = async () => {
  const { data, status } = await instance.get(`/payment-card-detail`);
  return { data, status };
};
export const UpdateFeaturePosition = async (position, name, default_name) => {
  const { data, status } = await instance.get(`/sub-feature-position?position=${position}&name=${name}&default_name=${default_name}`);
  return { data, status };
};

export const AssignUsersList = async () => {
  const { data, status } = await instance.get(`/users`);
  return { data, status };
};

export const SpecialSubscriptions = async (sub_cat_id, sub_type) => {
  const { data, status } = await instance.get(`/special-subscriptions?sub_cat_id=${sub_cat_id}&sub_type=${sub_type}`);
  return { data, status };
};

export const AssignPlan = async (id, formdata) => {
  const { data, status } = await instance.post(`/user/${id}/sub-assign`, formdata);
  return { data, status };
};

export const PlanCurrencyList = async () => {
  const { data, status } = await instance.get(`/get-subs-currency`);
  return { data, status };
};

export const PlanPayuPayment = async () => {
  const { data, status } = await instance.get(`/payu-payment`);
  return { data, status };
};

export const SubCategoryList = async () => {
  const { data, status } = await instance.get(`/sub-category`);
  return { data, status };
};

export const CategoryAssign = async (formdata) => {
  const { data, status } = await instance.post(`/sub-category-assign`, formdata);
  return { data, status };
};
export const SubFeatureList = async () => {
  const { data, status } = await instance.get(`/sub-feature-list`);
  return { data, status };
};
export const DeleteSubCategory = async (formdata) => {
  const { data, status } = await instance.post(`/sub-category-dissociate`, formdata);
  return { data, status };
};

export const PaymentTransactions = async () => {
  const { data, status } = await instance.get(`/sub-transactions`);
  return { data, status };
};

export const ServicesAvailability = async () => {
  const { data, status } = await instance.get(`/services-availability`);
  return { data, status };
};

export const PaymentTransactionsHistory = async (user_Id) => {
  const { data, status } = await instance.get(`/sub-tran-history?user_id=${user_Id}`);
  return { data, status };
};

export const PaymentTransactionsLatest = async () => {
  const { data, status } = await instance.get(`/sub-tran-latest-three`);
  return { data, status };
};

export const WpPurchasedPlans = async () => {
  const { data, status } = await instance.get(`/wp-ai-user-purchased-plans`);
  return { data, status };
};

export const WpTransactions = async () => {
  const { data, status } = await instance.get(`/wp-ai-transactions`);
  return { data, status };
};

export const WpSubscriptionMsgLimit = async () => {
  const { data, status } = await instance.get(`/wp-ai-services-availability`);
  return { data, status };
};

export const FreeSubscription = async (payload) => {
  const { data, status } = await instance.post(`/select-free-sub`, payload);
  return { data, status };
};

export const UserLimitNotify = async (id) => {
  const { data, status } = await instance.get(`/sub-limit-notify/${id}`);
  return { data, status };
};