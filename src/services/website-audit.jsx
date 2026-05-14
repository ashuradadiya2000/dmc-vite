import { httpService } from "./axios";
const instance = new httpService().getServiceInstance();

export const AuditProjectList = async () => {
  const { data, status } = await instance.get(`/seo-audit-project-list`);
  return { data, status };
};

export const WebsiteAuditList = async () => {
  const { data, status } = await instance.get(`/website-audit-project-list`);
  return { data, status };
};

export const AuditProjectCrawling = async (id, formData) => {
  const { data, status } = await instance.post(`/seo/${id}/crawl`, formData);
  return { data, status };
};

export const AuditDisconnect = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/disconnect`);
  return { data, status };
};

export const AuditTitleList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/title`);
  return { data, status };
};

export const AuditDescriptionList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/description`);
  return { data, status };
};

export const AuditHTagsList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/h-tags`);
  return { data, status };
};

export const AuditImagesList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/images`);
  return { data, status };
};

export const AuditIntLinksList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/int-links`);
  return { data, status };
};

export const AuditExtLinksList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/ext-links`);
  return { data, status };
};

export const AuditLordTimeList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/lord-time`);
  return { data, status };
};

export const AuditWordContentList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/content`);
  return { data, status };
};

export const AuditCSSList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/stylesheet`);
  return { data, status };
};

export const AuditScriptList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/script`);
  return { data, status };
};

export const AuditstatusCodeList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/status-code`);
  return { data, status };
};

export const AuditDirectiveList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/directive`);
  return { data, status };
};

export const AuditUsabilityList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/usability`);
  return { data, status };
};

export const AuditWebsiteSecurityList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/website-security`);
  return { data, status };
};

export const AuditCoreWebVitalList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/core-web-vital`);
  return { data, status };
};

export const AuditCrawlabilityList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/crawlability`);
  return { data, status };
};

export const AuditSitemapList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/sitemap`);
  return { data, status };
};

export const AuditRedirectList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/redirect`);
  return { data, status };
};

export const AuditDashboardList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/dashboard`);
  return { data, status };
};

export const AuditDbImagesList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/db-images`);
  return { data, status };
};

export const AuditLinkAttributeList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/db-link-attribute`);
  return { data, status };
};

export const AuditCoreWebList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/db-core-web-vital`);
  return { data, status };
};

export const AuditDistributedList = async (id) => {
  const { data, status } = await instance.get(`/seo-audit/${id}/db-dist-by-cat-and-mata-tags-chart`);
  return { data, status };
};

export const AuditCaptain = async (project_id) => {
  const { data, status } = await instance.get(`/seo-audit/${project_id}/ai-overview`);
  return { data, status };
};