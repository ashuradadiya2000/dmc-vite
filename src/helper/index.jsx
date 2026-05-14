import getSymbolFromCurrency from "currency-symbol-map";
import moment from "moment";
import { useEffect, useState } from "react";
import { Alert, OverlayTrigger, Spinner, Tooltip } from "react-bootstrap";
import { useSelector } from "react-redux";
import { ChartAnnuallyData, ChartMonthlyData, ChartWeeklyData } from "../demo-account/pages/AgencyDashboard/components/project-chart/data";
import ChatbotIcon from "../assets/images/chatbot-ai/chatbot-ai.png";
import { Link, useLocation, useParams } from "react-router-dom";
import { components } from "react-select";
import { countryListJson } from "../components/country-list-data";
import SearchSelect from "../components/select";
import { ArrowDownIcon, BingIcons, BingMobileIcons, GoogleIcons, GoogleMobileIcons, GradientPlusIcon, HomesIcons, LinkIcon, RrocketGreenIcon, RrocketGryIcon } from "../components/icons/icons";
import LogoSvg from "../components/logo";
import ReactCountryFlag from "react-country-flag";
import { toast } from "react-toastify";
import AvatarImg from '../assets/images/default-avatar.png';
import { Search } from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';

export const getProjectUrl = (site_url) => {
  if (site_url) return atob(site_url);
  else return atob(localStorage.getItem("project_name"));
};

export const textCapitalize = (str) => {
  return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export const formatTimeAgo = (dateString) => {
  const now = moment();
  const pastDate = moment(dateString);
  const duration = moment.duration(now.diff(pastDate));
  if (duration.asSeconds() < 60) {
    return `${Math.round(duration.asSeconds())}s ago`;
  } else if (duration.asMinutes() < 60) {
    return `${Math.round(duration.asMinutes())}m ago`;
  } else if (duration.asHours() < 24) {
    return `${Math.round(duration.asHours())}h ago`;
  } else if (duration.asDays() < 30) {
    return `${Math.round(duration.asDays())}d ago`;
  } else if (duration.asMonths() < 12) {
    return `${Math.round(duration.asMonths())}mo ago`;
  } else {
    return pastDate.format('MMMM DD, YYYY');
  }
};

export const modifyExportSelected = (list, date_column) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      const serpFeatures = Object.keys(el.green || {})?.filter((key) => el.green[key]).map((feature) => feature?.replaceAll(/_/g, ' ')?.replaceAll(/\b\w/g, (char) => char.toUpperCase())
      )
        .join(", ");
      var obj = {
        "Keyword": el?.keyword,
        "Search Vol.": el?.search_volume == 0 ? "-" : formatCash(el?.search_volume),
        "Website SERP Features": serpFeatures || "-",
        "URL": el?.href,
        "Add Date": moment(el?.created_at).format("DD MMM YYYY"),
        "Last Date": moment(el?.search_date).format("DD MMM YYYY"),
        "Difficulties": el?.keyword_difficulty == 0 ? "-" : el?.keyword_difficulty,
      };
      if (date_column?.date_column) {
        {
          Object.values(date_column?.date_column).map((value, i) => {
            let key = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM");
            let key1 = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM") + "ranking";
            let ranking = el[`day_${i + 1}`]?.ranking == 0 ? "-" : el[`day_${i + 1}`]?.ranking;
            let gmr = el[`day_${i + 1}`]?.google_map_ranking == 0 ? "" : el[`day_${i + 1}`]?.google_map_ranking;
            let comm = el[`day_${i + 1}`]?.google_map_ranking == 0 ? "" : " ";
            if (ranking == "" && gmr == "") {
              obj[key] = " - ";
              obj[key1] = " - ";
            } else {
              obj[key] = ranking;
              obj[key1] = gmr;
            }
          });
        }
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportSelectedGroup = (list, date_column) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      const searchTotal = formatCash(
        el?.item?.reduce((acc, cur) => acc + (cur.search_volume ?? 0), 0)
      );
      const difficultiesTotal = el?.item?.reduce(
        (acc, cur) => acc + parseFloat(cur.keyword_difficulty ?? 0),
        0
      );
      const arrStrings = el?.item?.map((ele) => ele.created_at);
      const arrDates = arrStrings?.map((str) => new Date(str));
      const min = arrDates && new Date(Math.max(...arrDates));

      const arrStringslastDate = el?.item?.map((ele) => ele.search_date);
      const arrDates1 = arrStringslastDate?.map((str) => new Date(str));
      const min1 = arrDates1 && new Date(Math.max(...arrDates1));
      var obj = {
        Group: el?.group,
        "Search Vol.": searchTotal == 0 ? "-" : searchTotal,
        "Website SERP Features": "-",
        "Tags": "-",
        "URL": "-",
        "Add Date": min && moment(min).format("DD MMMM YYYY"),
        "Last Date": min1 && moment(min1).format("DD MMMM YYYY"),
        "Difficulties": difficultiesTotal == 0 ? "-" : difficultiesTotal,
      };
      if (date_column?.date_column) {
        {
          (Object.values(date_column?.date_column) || [])?.map((value, i) => {
            let key = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM");
            let key1 = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM") + "ranking";
            let positiveCount = el?.upAndDown[`positiveCount${i + 1}`] == 0 ? "" : el?.upAndDown[`positiveCount${i + 1}`];
            let negativeCount = el?.upAndDown[`negativeCount${i + 1}`] == 0 ? "" : el?.upAndDown[`negativeCount${i + 1}`];
            let comm = el?.upAndDown[`negativeCount${i + 1}`] == 0 ? "" : " , ";
            if (positiveCount == "" && negativeCount == "") {
              obj[key] = " - ";
              obj[key1] = " - ";
            } else {
              obj[key] = positiveCount;
              obj[key1] = negativeCount;
            }
          });
        }
      }
      finalArr.push(obj);
      if (el?.item && Array.isArray(el.item) && el.item.length > 0) {
        for (const sub of el?.item) {
          const serpFeatures = Object.keys(sub.green || {})?.filter((key) => sub.green[key]).map((feature) => feature?.replaceAll(/_/g, ' ')?.replaceAll(/\b\w/g, (char) => char.toUpperCase())
          ).join(", ");
          var obj2 = {
            Group: sub.keyword,
            "Search Vol.": sub?.search_volume == 0 ? "-" : formatCash(sub?.search_volume),
            "Website SERP Features": serpFeatures || "-",
            "Tags": sub?.tag,
            "URL": sub?.href,
            "Add Date": moment(sub?.created_at).format("DD MMMM YYYY"),
            "Last Date": moment(sub?.search_date).format("DD MMMM YYYY"),
            "Difficulties":
              sub?.keyword_difficulty == 0 ? "-" : sub?.keyword_difficulty,
          };
          if (date_column?.date_column) {
            {
              Object.values(date_column?.date_column).map((value, i) => {
                let key = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM");
                let key2 = moment(date_column?.date_column[`day_${i + 1}`]).format("DD MMM") + "ranking";
                let ranking = sub[`day_${i + 1}`]?.ranking == 0 ? "-" : sub[`day_${i + 1}`]?.ranking;
                let gmr = sub[`day_${i + 1}`]?.google_map_ranking == 0 ? "-" : sub[`day_${i + 1}`]?.google_map_ranking;
                let comm = sub[`day_${i + 1}`]?.google_map_ranking == 0 ? "" : " , ";
                if (ranking == "" && gmr == "") {
                  obj2[key] = " - ";
                  obj2[key2] = " - ";
                } else {
                  obj2[key] = ranking;
                  obj2[key2] = gmr;
                }
              });
            }
          }
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportCompetitor = (list, date_column) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Keyword": el?.keyword,
        "Search Vol.":
          el?.search_volume == 0 ? "-" : formatCash(el?.search_volume),
        "Difficulties":
          el?.keyword_difficulty == 0 ? "-" : el?.keyword_difficulty,
      };
      if (date_column?.competitorColumn) {
        {
          Object.values(date_column?.competitorColumn).map((value, i) => {
            let key = date_column?.competitorColumn[`com_url_${i + 1}`];
            let key1 =
              date_column?.competitorColumn[`com_url_${i + 1}`] + "url";
            let ranking =
              el[`com_url_${i + 1}`]?.ranking == 0
                ? "-"
                : el[`com_url_${i + 1}`]?.ranking;
            let gmr =
              el[`com_url_${i + 1}`]?.google_map_ranking == 0
                ? "-"
                : el[`com_url_${i + 1}`]?.google_map_ranking;
            let comm =
              el[`com_url_${i + 1}`]?.google_map_ranking == 0 ? "" : " , ";
            if (ranking == "" && gmr == "") {
              obj[key] = " - ";
              obj[key1] = " - ";
            } else {
              obj[key] = ranking;
              obj[key1] = gmr;
            }
          });
        }
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportCompetitorGroup = (list, date_column) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      const searchTotal = formatCash(
        el?.item?.reduce((acc, cur) => acc + (cur.search_volume ?? 0), 0)
      );
      const difficultiesTotal = el?.item?.reduce(
        (acc, cur) => acc + parseFloat(cur.keyword_difficulty ?? 0),
        0
      );

      var obj = {
        Group: el?.group,
        "Search Vol.": searchTotal == 0 ? "-" : searchTotal,
        "Tags": "-",
        "Difficulties": difficultiesTotal == 0 ? "-" : difficultiesTotal,
      };
      if (date_column?.competitorColumn) {
        {
          (Object.values(date_column?.competitorColumn) || [])?.map(
            (value, i) => {
              let key = date_column?.competitorColumn[`com_url_${i + 1}`];
              let key1 =
                date_column?.competitorColumn[`com_url_${i + 1}`] + "url";
              let positiveCount =
                el?.upAndDown[`positiveCount${i + 1}`] == 0
                  ? ""
                  : el?.upAndDown[`positiveCount${i + 1}`];
              let negativeCount =
                el?.upAndDown[`negativeCount${i + 1}`] == 0
                  ? ""
                  : el?.upAndDown[`negativeCount${i + 1}`];
              let comm =
                el?.upAndDown[`negativeCount${i + 1}`] == 0 ? "" : " , ";
              if (positiveCount == "" && negativeCount == "") {
                obj[key] = " - ";
                obj[key1] = " - ";
              } else {
                obj[key] = positiveCount;
                obj[key1] = negativeCount;
              }
            }
          );
        }
      }
      finalArr.push(obj);
      if (el?.item && Array.isArray(el.item) && el.item.length > 0) {
        for (const sub of el.item) {
          var obj2 = {
            Group: sub.keyword,
            "Search Vol.":
              sub?.search_volume == 0 ? "-" : formatCash(sub?.search_volume),
            "Tags": sub?.tag,
            "Difficulties":
              sub?.keyword_difficulty == 0 ? "-" : sub?.keyword_difficulty,
          };
          if (date_column?.competitorColumn) {
            {
              Object.values(date_column?.competitorColumn).map((value, i) => {
                let key = date_column?.competitorColumn[`com_url_${i + 1}`];
                let key1 =
                  date_column?.competitorColumn[`com_url_${i + 1}`] + "url";
                let ranking =
                  sub[`com_url_${i + 1}`]?.ranking == 0
                    ? "-"
                    : sub[`com_url_${i + 1}`]?.ranking;
                let gmr =
                  sub[`com_url_${i + 1}`]?.google_map_ranking == 0
                    ? "-"
                    : sub[`com_url_${i + 1}`]?.google_map_ranking;
                let comm =
                  sub[`com_url_${i + 1}`]?.google_map_ranking == 0 ? "" : " , ";
                if (ranking == "" && gmr == "") {
                  obj2[key] = " - ";
                  obj2[key1] = " - ";
                } else {
                  obj2[key] = ranking;
                  obj2[key1] = gmr;
                }
              });
            }
          }
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportResearch = (list, page_name) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      if (page_name === 'serp') {
        var obj = {
          "URL": el?.keyword,
        };
      } else if (page_name === 'question') {
        var obj = {
          "Keyword": el?.keyword,
        };
      } else {
        var obj = {
          "Keyword": el?.keyword,
          "Avg. Monthly Searches.": el?.avg_monthly_searches,
          "Competition Level": el?.competition,
          "Competition Index": el?.competition_index,
          "Top Of Bid (Low)": el?.top_of_page_bid_low,
          "Top Of Bid (High)": el?.top_of_page_bid_high,
        };
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportBacklinkDisavow = (list, page_name, filetype) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      if (filetype === 'txt') {
        var obj = {
          "Link Page": el?.url_from || el?.domain || el?.domain_from,
        };
      } else {
        if (page_name === 'referring') {
          var obj = {
            "Domain Score": el?.domain_from_rank,
            "Domain": el?.domain_from,
            "Backlinks": el?.backlink_counts,
            "IP Address": el?.domain_from_ip,
            "Country": el?.domain_from_country,
            "First Seen": el?.first_seen ? moment(el?.first_seen)?.format("YYYY-MM-DD") : '-',
            "Last Seen": el?.last_seen ? moment(el?.last_seen)?.format("YYYY-MM-DD") : '-',
          };
        } else if (page_name === 'toxic') {
          var obj = {
            "Domain Score": el?.domain_from_rank,
            "Toxic Score": el?.backlink_spam_score,
            "Domain": el?.domain_from,
            "Source URL": el?.url_from,
            "Source Page Title": el?.page_from_title,
            "Target URL": el?.url_to,
          };
        } else {
          var obj = {
            "Link Page": el?.url_from || el?.domain || el?.domain_from,
            "Domain Score": el?.domain_from_rank,
            "Toxic Score": el?.backlink_spam_score,
            "Anchor Text": el?.anchor,
            "Landing Page": el?.url_to,
            "First Seen": el?.first_seen ? moment(el?.first_seen)?.format("YYYY-MM-DD") : '-',
          };
        }
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

const { getName } = require('country-list');
export const modifyExportDefultTable = (list, page_name) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      if (page_name === 'top_backlink_anchors') {
        var obj = {
          "Anchor text": el?.anchor ? el?.anchor : '(No text)',
          "Backlinks": el?.count,
          "Percentage": el?.percentage,
        };
      } else if (page_name === 'domain_trust') {
        var obj = {
          "Domain Trust": el?.name,
          "Ref. Domain": el?.values,
          "Percentage": el?.percentage,
        };
      } else if (page_name === 'country') {
        var obj = {
          "Country": el?.name === 'Other' ? el?.name : el?.name === 'WW' ? 'World Wide' : getName(el?.name),
          "Ref. Domain": el?.values,
          "Percentage": el?.percentage,
        };
      } else if (page_name === 'broken_backlinks') {
        var obj = {
          "URL": el?.url,
          "status code": el?.status_code,
          "Domains Trust": el?.rank,
        };
      } else if (page_name === 'new_lost_referring_domains') {
        var obj = {
          "Date": moment(el?.date)?.format('DD-MM-YYYY'),
          "New Referring Domains": el?.new_referring_domains,
          "Lost Referring Domains": el?.lost_referring_domains,
        };
      } else if (page_name === 'new_lost_backlinks') {
        var obj = {
          "Date": moment(el?.date)?.format('DD-MM-YYYY'),
          "New Backlinks": el?.new_backlinks,
          "Lost Backlinks": el?.lost_backlinks,
        };
      } else if (page_name === 'toxic_backlinks') {
        var obj = {
          "Name": el?.name,
          "Value": el?.values,
        };
      } else if (page_name === 'platform_type') {
        if (el?.platform_types && Array.isArray(el?.platform_types) && el?.platform_types?.length > 0) {
          var obj = {};
          obj["Date"] = moment(el?.date)?.format('DD-MM-YYYY')
          for (const sub of el?.platform_types) {
            obj[sub.Name] = sub?.Value;
          }
        }
      } else if (page_name === 'topvideo_youtube' || page_name === 'topshorts_youtube') {
        var obj = {
          "Title": el?.title,
          "Views": el?.views,
        };
      } else if (page_name === 'viewers_youtube') {
        var obj = {
          "Title": el?.name,
          "Views": el?.views,
        };
      } else if (page_name === 'insights_youtube') {
        var obj = {
          "Date": el?.day,
          "Views": el?.views,
          "Shares": el?.shares,
          "Likes": el?.likes,
          "Subscriber": el?.subscriber_gained,
        };
      } else if (page_name === 'cities_youtube') {
        var obj = {
          "City": el?.city,
          "Value": el?.value ? el?.value : 0,
        };
      } else if (page_name === 'countries_youtube') {
        var obj = {
          "Country": getName(el?.country),
          "Value": el?.value ? el?.value : 0,
        };
      } else if (page_name === 'age_gender_youtube') {
        var obj = {
          "Age": el?.age,
          "Female": el?.female ? el?.female : 0,
          "Male": el?.male ? el?.male : 0,
        };
      } else if (page_name === 'watchtime_youtube') {
        var obj = {
          "Subscribed Status": el?.subscribed_status,
          "Value": el?.views ? el?.views : 0,
        };
      } else if (page_name === 'inquiry') {
        var obj = {
          "Date": el?.created_at ? moment(el?.created_at).format("Do MMMM, YYYY, hh:mm:ss A") : '-',
          "Name": el?.name ? el?.name : '-',
          "Email ID": el?.email ? el?.email : '-',
          "Phone No": el?.mobile ? el?.mobile : '-',
          "Website URL": el?.url ? el?.url : '-',
          "Company Name": el?.company_name ? el?.company_name : '-',
          "How Did You Hear": el?.how_did_you_hear ? el?.how_did_you_hear : '-',
          "Service / Product": el?.service ? el?.service : '-',
          "Budget": el?.budget ? el?.budget : '-',
          "Address": el?.address ? el?.address : '-',
          "Location": el?.location ? el?.location : '-',
          "Postcode": el?.postcode ? el?.postcode : '-',
          "Message": el?.message ? el?.message : '-',
          "Page URL": el?.page_url ? el?.page_url : '-',
          "Deal Amount": el?.deal_amount ? el?.deal_amount : '-',
          "Comment": el?.comment ? el?.comment : '-',
          "Status": el?.status ? el?.status : '-',
        };
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportSeoImage = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Image URL": el?.image_url ? el?.image_url : "-",
        "Alt Text": el?.alt_text ? el?.alt_text : "-",
        "Image Size": el?.size ? el?.size : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportActiveClient = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      const seoCategory = el?.user_sub_details?.find(item => item?.sub_category?.default_name === 'seo');
      const socialCategory = el?.user_sub_details?.find(item => item?.sub_category?.default_name === 'social_and_ads');
      const digitalCategory = el?.user_sub_details?.find(item => item?.sub_category?.default_name === 'digital');

      var obj = {
        "Name": el?.first_name + " " + el?.last_name,
        "Email": el?.email,
        "Phone": el?.phone ? `${el?.phone_code ?? ''} ${el?.phone}` : '-',
        "Projects": el?.projects_count ? el?.projects_count : "-",
        "Keywords": el?.keyword_count != "0" ? el?.keyword_count : "-",
        "SEO Plan": el?.user_sub_details?.length > 0 && seoCategory?.sub_name ? seoCategory?.sub_name : '-',
        "Social and Ads Plan": el?.user_sub_details?.length > 0 && socialCategory?.sub_name ? socialCategory?.sub_name : '-',
        "Digital Plan": el?.user_sub_details?.length > 0 && digitalCategory?.sub_name ? digitalCategory?.sub_name : '-',
        "SEO Price": el?.user_sub_details?.length > 0 && seoCategory?.amount ? seoCategory?.amount : '-',
        "Social and Ads Price": el?.user_sub_details?.length > 0 && seoCategory?.amount ? seoCategory?.amount : '-',
        "Digital Plan Price": el?.user_sub_details?.length > 0 && digitalCategory?.amount ? digitalCategory?.amount : '-',
        "SEO Plan Pur. Date": el?.user_sub_details?.length > 0 && seoCategory?.sub_purchase_date ? moment(seoCategory?.sub_purchase_date).format("DD MMM YYYY") : '-',
        "Social and Ads Plan Pur. Date": el?.user_sub_details?.length > 0 && socialCategory?.sub_purchase_date ? moment(socialCategory?.sub_purchase_date).format("DD MMM YYYY") : '-',
        "Digital Plan Pur. date": el?.user_sub_details?.length > 0 && digitalCategory?.sub_purchase_date ? moment(digitalCategory?.sub_purchase_date).format("DD MMM YYYY") : '-',
        "SEO Plan Exp. Date": el?.user_sub_details?.length > 0 && seoCategory?.subscription_expiry ? moment(seoCategory?.subscription_expiry).format("DD MMM YYYY") : '-',
        "Social and Ads Plan Exp. Date": el?.user_sub_details?.length > 0 && socialCategory?.subscription_expiry ? moment(socialCategory?.subscription_expiry).format("DD MMM YYYY") : '-',
        "Digital Plan exp. date": el?.user_sub_details?.length > 0 && digitalCategory?.sub_purchase_date ? moment(digitalCategory?.sub_purchase_date).format("DD MMM YYYY") : '-',
        "Sign Up Date": moment(el?.created_at).format("DD MMM YYYY"),
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportPendingClient = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Name": el?.first_name + " " + el?.last_name,
        "Email": el?.email,
        "Contact No.": el?.phone ? el?.phone : "-",
        "Sign Up Date": moment(el?.created_at).format("DD MMM YYYY"),
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportTopGainers = (list, dateColumn) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    const getDateFirstKey = () => {
      if (dateColumn) {
        if (Object.values(dateColumn).length > 0) {
          const firstKey = Object.values(dateColumn)[0];
          return moment(firstKey).format("DD MMM");
        }
        return null;
      }
    };
    const getDateLastKey = () => {
      if (dateColumn) {
        if (Object.values(dateColumn).length > 1) {
          const lastKey = Object.values(dateColumn).slice(-1)[0];
          return moment(lastKey).format("DD MMM");
        }
        return null;
      }
    };
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Top Gainers": el?.keyword,
        "Url": el?.href,
        "Changes": el?.change,
        [getDateFirstKey() && getDateFirstKey()]:
          Object.values(el?.days)?.[0] == "0"
            ? "-"
            : Object.values(el?.days)?.[0],
        [getDateLastKey() && getDateLastKey()]:
          Object.values(el?.days).slice(-1)?.[0] == "0"
            ? "-"
            : Object.values(el?.days).slice(-1)?.[0],
        "Search Vol.": el?.search_volume,
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportTopLosers = (list, dateColumn) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    const getDateFirstKey = () => {
      if (dateColumn) {
        if (Object.values(dateColumn).length > 0) {
          const firstKey = Object.values(dateColumn)[0];
          return moment(firstKey).format("DD MMM");
        }
        return null;
      }
    };
    const getDateLastKey = () => {
      if (dateColumn) {
        if (Object.values(dateColumn).length > 1) {
          const lastKey = Object.values(dateColumn).slice(-1)[0];
          return moment(lastKey).format("DD MMM");
        }
        return null;
      }
    };
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Top Losers": el?.keyword,
        "Url": el?.href,
        "Changes": el?.change,
        [getDateFirstKey() && getDateFirstKey()]:
          Object.values(el?.days)?.[0] == "0"
            ? "-"
            : Object.values(el?.days)?.[0],
        [getDateLastKey() && getDateLastKey()]:
          Object.values(el?.days).slice(-1)?.[0] == "0"
            ? "-"
            : Object.values(el?.days).slice(-1)?.[0],
        "Search Vol.": el?.search_volume,
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportReport = (list, date_column) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      const serpFeatures = Object.keys(el.green || {})?.filter((key) => el.green[key]).map((feature) => feature?.replaceAll(/_/g, ' ')?.replaceAll(/\b\w/g, (char) => char.toUpperCase())
      )
        .join(", ");
      var obj = {
        "Keyword": el?.keyword,
        "Search Vol.": el?.search_volume == 0 ? "-" : formatCash(el?.search_volume),
        "Website SERP Features": serpFeatures || "-",
        "URL": el?.href,
      };
      if (date_column?.date_column) {
        {
          Object.values(date_column?.date_column).map((value, i) => {
            let key = moment(date_column?.date_column[`day_${i + 1}`]).format(
              "DD MMM"
            );
            let key1 =
              moment(date_column?.date_column[`day_${i + 1}`]).format(
                "DD MMM"
              ) + "ranking";
            let ranking =
              el[`day_${i + 1}`]?.ranking == 0
                ? "-"
                : el[`day_${i + 1}`]?.ranking;
            let gmr =
              el[`day_${i + 1}`]?.google_map_ranking == 0
                ? ""
                : el[`day_${i + 1}`]?.google_map_ranking;
            let comm = el[`day_${i + 1}`]?.google_map_ranking == 0 ? "" : " , ";
            if (ranking == "" && gmr == "") {
              obj[key] = " - ";
              obj[key1] = " - ";
            } else {
              obj[key] = ranking;
              obj[key1] = gmr;
            }
          });
        }
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAuditMultipleH1Data = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      if (el?.h1_tag && Array.isArray(el?.h1_tag) && el?.h1_tag?.length > 0) {
        for (const sub of el?.h1_tag) {
          var obj2 = {
            "Page URL": el?.url || "-",
            "H1 Tags": sub || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportDuplicateH1Data = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "H1 Tags": el?.title,
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAuditCanonicalStatusData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Canonical Page URL": el?.url,
        "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)"),
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAuditTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      let obj = {
        "Page URL": el?.url || el?.pageUrl,
      };
      if (el?.title) {
        obj["Page Title"] = el.title || "-";
        obj["Title Length"] = el.title_len || "-";
      } else if (el?.description) {
        obj["Page Description"] = el.description || "-";
      } else if (el?.imgUrl) {
        obj["Image Url"] = el.imgUrl || "-";
      } else if (el?.extUrl) {
        obj["External Links"] = el.extUrl || "-";
        obj["Text"] = el.text || "-";
      } else if (el?.cssUrl) {
        obj["CSS Links"] = el.cssUrl || "-";
        obj["File size"] = el.css_size ? formatSizeUnits(el.css_size) : "-";
      } else if (el?.url_length) {
        obj["URL Length"] = el.url_length || "-";
      } else if (el?.key_count) {
        obj["Count"] = el.key_count || "0";
      } else if (el?.scriptUrl) {
        obj["Script URL"] = el.scriptUrl || "-";
      } else if (el?.status_code) {
        obj["Status Code"] = el.status_code || "-";
        obj["Ref URL"] = el.ref_url || "-";
      } else if (el?.page_load_time) {
        obj["Page Load Time"] = el.page_load_time || "-";
      } else if (el?.intUrl) {
        obj["Internal Links"] = el.intUrl || "-";
        obj["Text"] = el.text || "-";
      } else if (el?.last_url_status_code) {
        obj["Status Code"] = el.last_url_status_code || "-";
      }
      obj["Discovered"] = el?.updated_date ? moment(el.updated_date).format("DD MMM YYYY (hh:mm)") : "-"
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAuditWordData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Page URL": el?.url,
        "Word": el?.count_data ? el?.count_data : "-",
        "Similarity": "",
        "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)"),
      };
      finalArr.push(obj);
      if (el?.reference && Array.isArray(el?.reference) && el?.reference?.length > 0) {
        for (const sub of el?.reference) {
          var obj2 = {
            "Page URL": sub?.url ? sub?.url : '-',
            "Word": sub?.similarity ? sub?.similarity : "-",
            "Similarity": sub?.similarity ? sub?.similarity : "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllWordTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Ref Url": "-",
        "Similarity": "",
        "Total Word": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Ref Url": sub?.ref_url ? sub?.ref_url : "-",
            "Similarity": sub?.similarity ? sub?.similarity : "-",
            "Total Word": sub?.word_count || sub?.score || sub?.count || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllPageSpeedTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Page Load Time": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Page Load Time": sub?.page_load_time || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };

          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllExternalTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "External URL": "",
        "Text": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.pageUrl || "-",
            "External URL": sub?.extUrl || "-",
            "Text": sub?.text ? sub?.text : "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllCSSTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "CSS URL": "",
        "File Size": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.pageUrl || "-",
            "CSS URL": sub?.cssUrl || "-",
            "File Size": sub?.css_size ? formatSizeUnits(sub?.css_size) : "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllJavascriptTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Script URL": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.pageUrl || "-",
            "Script URL": sub?.scriptUrl || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllStatusCodeTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Ref Url": "",
        "Status Code": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Ref Url": sub?.ref_url || "-",
            "Status Code": sub?.status_code ? sub?.status_code : "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllDirectiveTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      if (el?.robots_txt) {
        var obj = {
          "Page URL": el?.meta_title,
          "Details": el?.robots_txt,
          "Discovered": "",
        };
        finalArr.push(obj);
        if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
          for (const sub of el?.items) {
            var obj2 = {
              "Page URL": sub?.url || "-",
              "Details": "",
              "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
            };
            finalArr.push(obj2);
          }
        }
      } else {
        var obj = {
          "Page URL": el?.meta_title,
          "Discovered": "",
        };
        finalArr.push(obj);
        if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
          for (const sub of el?.items) {
            var obj2 = {
              "Page URL": sub?.url || "-",
              "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
            };
            finalArr.push(obj2);
          }
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllRedirectTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Ref URL && Status Code": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Ref URL && Status Code": sub?.last_url_status_code || sub?.ref_url || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllCoreWebTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Count": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Count": (sub?.largest_contentful_paint ?? 0) || (sub?.cumulative_layout_shift ?? 0) || (sub?.first_input_delay ?? 0) || (sub?.time_to_first_byte ?? 0),
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportWebsiteSecurityTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Website Security": el?.title,
        "Details": el?.data ? el?.data : "-",
        "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)"),
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllInternalTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Internal URL": "",
        "Text": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.pageUrl || "-",
            "Internal URL": sub?.intUrl || "-",
            "Text": sub?.text ? sub?.text : "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllImagesTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Images URL": "",
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.pageUrl || "-",
            "Images URL": sub?.imgUrl || "-",
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      if (el?.description == true) {
        var obj = {
          "Page URL": el?.meta_title,
          "Page Description": "",
          "Discovered": "",
        };
      } else {
        var obj = {
          "Page URL": el?.meta_title,
          "Page Title": "",
          "Discovered": "",
        };
      }
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          if (sub?.description) {
            var obj2 = {
              "Page URL": sub?.url || "-",
              "Page Description": sub?.description || "-",
              "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
            };
          } else {
            var obj2 = {
              "Page URL": sub?.url || "-",
              "Page Title": sub?.title || "-",
              "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
            };
          }
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAllCrawlabilityTableData = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (const el of list) {
      var obj = {
        "Page URL": el?.meta_title,
        "Robots Txt || URL Length": el?.items?.length === 0 ? el?.count_key == 1 ? true : false : '',
        "Discovered": "",
      };
      finalArr.push(obj);
      if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
        for (const sub of el?.items) {
          var obj2 = {
            "Page URL": sub?.url || "-",
            "Robots Txt || URL Length": sub?.url_length ? sub?.url_length : '-',
            "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
          };
          finalArr.push(obj2);
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportIntent = (intent) => {
  if (!intent?.items || !Array.isArray(intent.items)) return [];
  return intent.items.map((item) => ({
    Keyword: item?.keyword || "-",
    "Avg. Monthly Searches": item?.avg_monthly_searches || "-",
    "Competition Index": item?.competition_index || "-",
    "Top Of Bid (Low)": item?.top_of_page_bid_low || "-",
    "Top Of Bid (High)": item?.top_of_page_bid_high || "-",
  }));
};

export const autoFitColumns = (data, worksheet) => {
  const objectMaxLength = [];
  data.forEach((row) => {
    Object.keys(row).forEach((key, i) => {
      const value = row[key] ? row[key].toString() : "";
      objectMaxLength[i] = Math.max(objectMaxLength[i] || 0, value.length);
    });
  });
  worksheet["!cols"] = objectMaxLength.map((width) => ({
    wch: width < 10 ? 10 : width + 2,
  }));
};

export const modifyExportAllMainTableData = (list, file_type) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    if (file_type === 'excel') {
      for (const el of list) {
        let obj = {
          "Page URL": el?.meta_title,
          "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)"),
        };
        if (el?.items?.length === 0 && el?.security_key) {
          obj["Security data"] = el?.security_key ? el?.security_key : "-";
        }
        finalArr.push(obj);
        if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
          for (const sub of el?.items) {
            let obj2 = {
              "Page URL": sub?.url || sub?.pageUrl || sub?.pageUrl || "-",
            };
            if (sub?.intUrl || sub?.imgUrl || sub?.title || sub?.extUrl || sub?.description || sub?.cssUrl || sub?.scriptUrl || sub?.h1_tag) {
              obj2["Title"] = sub?.intUrl || sub?.imgUrl || sub?.title || sub?.extUrl || sub?.description || sub?.cssUrl || sub?.scriptUrl || Array.isArray(sub?.h1_tag) && sub?.h1_tag[0] || sub?.h1_tag || "-";
            } else if (sub?.ref_url) {
              obj2["Ref Url"] = sub?.ref_url ? sub?.ref_url : "-";
            } else if (sub?.page_load_time) {
              obj2["Page Load Time"] = sub.page_load_time || "-";
            } else if (sub?.status_code || sub?.last_url_status_code) {
              obj2["Status Code"] = sub?.status_code || sub?.last_url_status_code || "-";
            } else if (sub?.word_count) {
              obj2["Word Count"] = sub?.word_count || "-";
            } else if (sub?.largest_contentful_paint || sub?.cumulative_layout_shift || sub?.first_input_delay || sub?.time_to_first_byte) {
              obj2["Count"] = (sub?.largest_contentful_paint ? sub?.largest_contentful_paint : '-') || (sub?.cumulative_layout_shift ? sub?.cumulative_layout_shift : '-') || (sub?.first_input_delay ? sub?.first_input_delay : '-') || (sub?.time_to_first_byte ? sub?.time_to_first_byte : '-');
            }
            obj2["Discovered"] = moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-";
            finalArr.push(obj2);
          }
        }
        obj["Discovered"] = moment(el?.updated_date).format("DD MMM YYYY (hh:mm)");
      }
    } else if (file_type === 'csv') {
      for (const el of list) {
        var obj = {
          "Page URL": el?.meta_title,
          "Details": el?.security_key,
          "Robots Txt": el?.robots_txt ? el?.robots_txt : '-',
          "Ref Url": "",
          "URL && Title && Description": "",
          "Word Count": "",
          "Page Load Time": "",
          "Similarity": "",
          "Status Code": "",
          "Count": "",
          "Discovered": el?.date_key ? moment(el?.date_key).format("DD MMM YYYY (hh:mm)") : '',
        };
        finalArr.push(obj);
        if (el?.items && Array.isArray(el?.items) && el?.items?.length > 0) {
          for (const sub of el?.items) {
            var obj2 = {
              "Page URL": sub?.url || sub?.pageUrl || sub?.pageUrl || "-",
              "Details": "",
              "Robots Txt": "",
              "Ref Url": sub?.ref_url ? sub?.ref_url : "-",
              "URL && Title && Description": sub?.intUrl || sub?.imgUrl || sub?.title || sub?.extUrl || sub?.description || sub?.cssUrl || sub?.scriptUrl || Array.isArray(sub?.h1_tag) && sub?.h1_tag[0] || sub?.h1_tag || "-",
              "Word Count": sub?.word_count || sub?.score || sub?.count || sub?.url_length || "-",
              "Page Load Time": sub?.page_load_time || "-",
              "Similarity": sub?.similarity ? sub?.similarity : "-",
              "Status Code": sub?.status_code || sub?.last_url_status_code || "-",
              "Count": (sub?.largest_contentful_paint ? sub?.largest_contentful_paint : '-') || (sub?.cumulative_layout_shift ? sub?.cumulative_layout_shift : '-') || (sub?.first_input_delay ? sub?.first_input_delay : '-') || (sub?.time_to_first_byte ? sub?.time_to_first_byte : '-'),
              "Discovered": moment(el?.updated_date).format("DD MMM YYYY (hh:mm)") || "-",
            };
            finalArr.push(obj2);
          }
        }
      }
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAnalyticsDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Account Name": el?.accountname,
        "All User": el?.metrics_data?.totalUsers ? el?.metrics_data?.totalUsers : '-',
        "Sessions": el?.metrics_data?.sessions ? el?.metrics_data?.sessions : '-',
        "Bounce Rate": el?.metrics_data?.bounceRate ? Number(el?.metrics_data?.bounceRate * 100)?.toFixed(2) : '-',
        "Engaged Sessions": el?.metrics_data?.engagedSessions ? el?.metrics_data?.engagedSessions : '-',
        "Average Session Duration": el?.metrics_data?.averageSessionDuration ? formatTime(el?.metrics_data?.averageSessionDuration) : '-',
        "Conversion": el?.metrics_data?.conversions ? el?.metrics_data?.conversions : '-',
        "Event Count": el?.metrics_data?.eventCount ? el?.metrics_data?.eventCount : '-',
        "Total Revenue": el?.metrics_data?.totalRevenue ? el?.metrics_data?.totalRevenue : '-',
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportConsoleDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Site URL": el?.gs_site_url ? el?.gs_site_url : "-",
        "Url Clicks": el?.metrics_click ? el?.metrics_click : "-",
        "Impressions": el?.metrics_impressions ? el?.metrics_impressions : "-",
        "Average CTR": el?.metrics_ctr ? Number(el?.metrics_ctr)?.toFixed(1) + '%' : "-",
        "Average Position": el?.metrics_position ? el?.metrics_position : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportRankingDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Top 5 / 10 /30": el?.top_position_keyword ? String(el?.top_position_keyword) : "-",
        "All Keywords": el?.keyword_total ? el?.keyword_total : "-",
        "Avg. Position": el?.avg_position ? el?.avg_position : "-",
        "Keyword In SERP Positive": el?.keyword_in_serp ? el?.keyword_in_serp?.positiveKeyword : "-",
        "Keyword In SERP Negative": el?.keyword_in_serp?.negativeKeyword ? el?.keyword_in_serp?.negativeKeyword : "-",
        "Keyword In SERP No Changes": el?.keyword_in_serp?.noChangeKeyword ? el?.keyword_in_serp?.noChangeKeyword : "-",
        "SERP Feature": el?.serp_feature ? el?.serp_feature : "-",
        "SE Progress": el?.se_progress ? el?.se_progress : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportGAdsDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Account Name": el?.account_name ? el?.account_name : "-",
        "Optimization Score": el?.curr_data?.optimization_score ? el?.curr_data?.optimization_score + '%' : "-",
        "CTR": el?.curr_data?.ctr ? el?.curr_data?.ctr?.toFixed(2) + '%' : "-",
        "Impressions": el?.curr_data?.impressions ? String(el?.curr_data?.impressions).replace(/(.)(?=(\d{3})+$)/g, '$1,') : "-",
        "Clicks": el?.curr_data?.clicks ? String(el?.curr_data?.clicks).replace(/(.)(?=(\d{3})+$)/g, '$1,') : "-",
        "Cost": el?.curr_data?.cost ? getSymbolFromCurrency(el?.g_ads_currency) + String(el?.curr_data?.cost).replace(/(.)(?=(\d{3})+$)/g, '$1,') : "-",
        "Conv.": el?.curr_data?.conv ? String(el?.curr_data?.conv).replace(/(.)(?=(\d{3})+$)/g, '$1,') : "-",
        "Cost / Conv.": el?.curr_data?.cost_per_conv ? getSymbolFromCurrency(el?.g_ads_currency) + String(el?.curr_data?.cost_per_conv?.toFixed(2)).replace(/(.)(?=(\d{3})+$)/g, '$1,') : "-",
        "Avg. CPC": el?.curr_data?.cpc ? getSymbolFromCurrency(el?.g_ads_currency) + el?.curr_data?.cpc?.toFixed(2) : "-",
        "CPM": el?.curr_data?.cpm ? formatCash(el?.curr_data?.cpm?.toFixed(2)) : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportFbMetaDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Account Name": el?.account_name ? el?.account_name : "-",
        "Reach": el?.curr_data?.reach ? formatMoney(el?.curr_data?.reach) : "-",
        "Impressions": el?.curr_data?.impressions ? formatMoney(el?.curr_data?.impressions) : "-",
        "Amount Spend": el?.curr_data?.spend ? getSymbolFromCurrency(el?.account_currency) + formatMoney(el?.curr_data?.spend) : "-",
        "Clicks": el?.curr_data?.clicks ? formatMoney(el?.curr_data?.clicks) : "-",
        "CPC": el?.curr_data?.reach ? getSymbolFromCurrency(el?.account_currency) + formatMoney(el?.curr_data?.reach) : "-",
        "CPM": el?.curr_data?.cpm ? formatMoney(el?.curr_data?.cpm) : "-",
        "CTR": el?.curr_data?.ctr ? formatMoney(el?.curr_data?.ctr) : "-",
        "CPP": el?.curr_data?.cpp ? formatMoney(el?.curr_data?.cpp) : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportFacebookDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Account Name": el?.account_name ? el?.account_name : "-",
        "Page Likes": el?.curr_data?.like ? formatMoney(el?.curr_data?.like) : "-",
        "Total Followers": el?.curr_data?.follower ? formatMoney(el?.curr_data?.follower) : "-",
        "Total Posts": el?.total_posts ? formatMoney(el?.total_posts) : "-",
        "Total Impressions": el?.curr_data?.impression ? formatMoney(el?.curr_data?.impression) : "-",
        "Post Going To Publish": el?.schedule_posts ? formatMoney(el?.schedule_posts) : "-",
        "Link Clicks": el?.curr_data?.link_clicks ? formatMoney(el?.curr_data?.link_clicks) : "-",
        "Total Engagement": el?.curr_data?.engagement ? formatMoney(el?.curr_data?.engagement) : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportDashboardData = (list, page_name) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      let obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Account Name": el?.account_name ? el?.account_name : "-",
      }
      if (page_name === 'youtube') {
        obj["Comments"] = el?.curr_comments ? formatMoney(el?.curr_comments) : "-";
        obj["Likes"] = el?.curr_likes ? formatMoney(el?.curr_likes) : "-";
        obj["Shares"] = el?.curr_shares ? formatMoney(el?.curr_shares) : "-";
        obj["Subscriber"] = el?.curr_subscriber ? formatMoney(el?.curr_subscriber) : "-";
        obj["Views"] = el?.curr_views ? formatMoney(el?.curr_views) : "-";
        obj["Watch Time (hours)"] = el?.curr_watch_time ? (el?.curr_watch_time / 60)?.toFixed(1) : "-";
      } else if (page_name === 'linkedin') {
        obj["Followers"] = el?.curr_followers ? formatMoney(el?.curr_followers) : "-";
        obj["Unique Visitors"] = el?.unique_visitors ? formatMoney(el?.unique_visitors) : "-";
        obj["Visitors"] = el?.visitors ? formatMoney(el?.visitors) : "-";
        obj["Engagement Rate"] = el?.engagement ? (el?.engagement)?.toFixed(1) : "-";
      } else if (page_name === 'facebook') {
        obj["Page Likes"] = el?.curr_like ? formatMoney(el?.curr_like) : "-";
        obj["Total Followers"] = el?.curr_follower ? formatMoney(el?.curr_follower) : "-";
        obj["Total Posts"] = el?.curr_posts ? formatMoney(el?.curr_posts) : "-";
        obj["Total Impressions"] = el?.curr_impression ? el?.curr_impression : "-";
        obj["Link Clicks"] = el?.curr_link_clicks ? el?.curr_link_clicks : "-";
        obj["Total Engagement"] = el?.curr_engagement ? el?.curr_engagement : "-";
      } else if (page_name === 'instagram') {
        obj["Page Likes"] = el?.curr_data?.likes ? formatMoney(el?.curr_data?.likes) : "-";
        obj["Total Followers"] = el?.total_followers ? formatMoney(el?.total_followers) : "-";
        obj["Total Posts"] = el?.total_posts ? formatMoney(el?.total_posts) : "-";
        obj["Total Impressions"] = el?.curr_data?.impressions ? formatMoney(el?.curr_data?.impressions) : "-";
        obj["Post Going To Publish"] = el?.schedule_posts ? formatMoney(el?.schedule_posts) : "-";
        obj["Total Comments"] = el?.curr_data?.comments ? formatMoney(el?.curr_data?.comments) : "-";
        obj["Reach"] = el?.curr_data?.reach ? formatMoney(el?.curr_data?.reach) : "-";
        obj["Shares"] = el?.curr_data?.shares ? formatMoney(el?.curr_data?.shares) : "-";
        obj["Profile Views"] = el?.curr_data?.profile_views ? formatMoney(el?.curr_data?.profile_views) : "-"
      }
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportAuditDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Pages Crawled": (el?.project_seo_audit ? el?.project_seo_audit?.pages_crawled_count : '0') + '/' + (el?.seo_limit && el?.seo_limit),
        "Site Health": el?.project_seo_audit && el?.project_seo_audit?.onpage_score_avg ? el?.project_seo_audit?.onpage_score_avg + '%' : '-',
        "Errors": el?.total_errors ? el?.total_errors : '-',
        "Warnings": el?.total_warnings ? el?.total_warnings : '-',
        "Crawlability": '-',
        "HTTPS": '-',
        "Last Update": el?.project_seo_audit?.updated_at ? moment(new Date(el?.project_seo_audit?.updated_at)).format('YYYY-MM-DD') : '-',
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportbacklinkDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Project URL": el?.url ? el?.url : el?.title,
        "Project Title": el?.title,
        "Ref Page": el?.total_collected_item_count ? el?.total_collected_item_count : '-',
        "Ref Domain": el?.referring_domain_count ? el?.referring_domain_count : '-',
        "Crawl Type": el?.backlink_type ? el?.backlink_type : '-',
        "Toxic Score": el?.avg_backlink_spam_score ? el?.avg_backlink_spam_score : '-',
        "Last Update": el?.updated_at ? moment(new Date(el?.updated_at)).format('YYYY-MM-DD') : '-',
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
}

export function isObjectUndefined(obj) {
  for (const prop in obj) {
    if (obj[prop] !== undefined) {
      return false;
    }
  }
  return true;
}

export const isArrayValid = (arr) => {
  if (arr && Array.isArray(arr) && arr.length > 0) {
    return arr;
  }
  return [];
};

export const formatPercentage = (value) => {
  if (value == null || isNaN(value)) return 0;
  const num = Number(value);

  // If clean multiple of 10 → return integer
  if (num % 10 === 0) {
    return Math.round(num);
  }
  // Otherwise → keep 1 decimal
  return Number(num?.toFixed(1));
};

export function deleteAllCookies() {
  const cookies = document.cookie.split(";");

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i];
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";
  }
}

export function formatCash(n) {
  if (n < 1e3) return n;
  if (n >= 1e3 && n < 1e6) return +(n / 1e3).toFixed(1) + "K";
  if (n >= 1e6 && n < 1e9) return +(n / 1e6).toFixed(1) + "M";
  if (n >= 1e9 && n < 1e12) return +(n / 1e9).toFixed(1) + "B";
  if (n >= 1e12) return +(n / 1e12).toFixed(1) + "T";
}

export function formatCashNegative(n) {
  if (Math.abs(n) < 1e3) return n.toString();

  const absValue = Math.abs(n);
  let formatted;

  if (absValue >= 1e12) formatted = (absValue / 1e12).toFixed(1) + "T";
  else if (absValue >= 1e9) formatted = (absValue / 1e9).toFixed(1) + "B";
  else if (absValue >= 1e6) formatted = (absValue / 1e6).toFixed(1) + "M";
  else if (absValue >= 1e3) formatted = (absValue / 1e3).toFixed(1) + "K";

  return n < 0 ? `-${formatted}` : formatted;
}

export function formatMoney(m) {
  if (m) return new Intl.NumberFormat("en-US").format(m);
}

// export const isValidHttpUrl = (url) => {
//   if (/^((http|https):\/\/.)[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/g.test(url)) {
//     return true;
//   } else {
//     return false;
//   }
// };

export const isValidHttpUrl = (url) => {
  if (!url) return false;

  // 🔹 Keep your original regex
  const basicPattern = /^((http|https):\/\/.)[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/g;

  // First, test the basic URL structure
  if (!basicPattern.test(url)) return false;

  try {
    const protocolCount = (url.match(/https?:\/\//g) || []).length;
    if (protocolCount > 1) return false; // ❌ multiple http/https occurrences

    // ❌ invalid double TLDs like .com.com, .net.net, etc.
    const doubleTLD = /\.(com|net|org|in|co|info|biz|io|gov|edu)\.\1$/i;
    if (doubleTLD.test(url)) return false;

    // ❌ invalid pattern like http://https://example.com
    if (/https?:\/\/https?:\/\//.test(url)) return false;

    return true;
  } catch (e) {
    return false;
  }
};

export const isValidDomainUrl = (url) => {
  const regex = /^(https?:\/\/)?([a-zA-Z0-9.-]+)\.([a-z]{2,})\/?$/;
  return regex.test(url);
}

export const CheckSubscription = () => {
  const { userInfo } = useSelector((state) => state?.userInfo);
  const isDisable = userInfo?.is_active == 0 || userInfo?.is_active == 3 || userInfo?.parent_user?.is_active == 0 || userInfo?.parent_user?.is_active == 3 ? false : true;
  // var stillUtc = moment.utc(userInfo?.subscription_expiry).toDate();
  // var expireTime = moment(stillUtc).local().format('YYYY-MM-DD HH:mm:ss');
  // var currentTime = moment().local().format('YYYY-MM-DD HH:mm:ss');
  // const isDisable = moment(expireTime).isAfter(currentTime);
  const isVerified = userInfo?.email_verified_at == null ? false : true;
  if (userInfo?.roles[0]?.name == "super_admin") {
    return { expired: true, varified: true };
  } else {
    return { expired: isDisable, varified: isVerified };
  }
};

export const checkFeatureExpiry = (userSubDetails, label) => {
  let allFeatureItems = [];
  let featureExpiry = {};
  userSubDetails.forEach((item) => {

    if (item?.subscription_json) {
      const { subscription_feature: list = [] } = JSON.parse(item?.subscription_json) || {};
      list.forEach(feature => {
        feature.is_active = item.is_active;
        allFeatureItems.push(feature);
        if (feature.default_name === 'reporting') {
          feature.feature_items?.forEach(item2 => {
            item2.is_active = item.is_active;
            if (item2.default_label === 'ga_or_gsc') {
              allFeatureItems.push(item2);
            }
          });
        }
      });
    }

    const groupedName = allFeatureItems?.reduce((acc, feature) => {
      const defaultName = (feature?.default_name || feature?.default_label);
      if (!acc[defaultName]) {
        acc[defaultName] = [];
      }
      acc[defaultName].push(feature);
      return acc;
    }, {});

    if (groupedName) {
      Object.keys(groupedName).forEach(category => {
        const isActive = groupedName[category].find(item => item?.is_active === 1);
        featureExpiry[category] = isActive ? 1 : 0;
      });
    }
  });
  return featureExpiry.hasOwnProperty(label) && featureExpiry[label] ? true : false;

  // return false;
};

export const SerpFeatures = (list) => {
  const data = isArrayValid(list).map((item) => {
    item.map_ranking == 1
      ? (item["green"] = { ...item["green"], map_ranking: 1 })
      : (item["grey"] = { ...item["grey"], map_ranking: 0 });
    item.review == 1
      ? (item["green"] = { ...item["green"], review: 1 })
      : (item["grey"] = { ...item["grey"], review: 0 });
    item.sitelinks == 1
      ? (item["green"] = { ...item["green"], sitelinks: 1 })
      : (item["grey"] = { ...item["grey"], sitelinks: 0 });
    item.video == 1
      ? (item["green"] = { ...item["green"], video: 1 })
      : (item["grey"] = { ...item["grey"], video: 0 });
    item.people_also_ask == 1
      ? (item["green"] = { ...item["green"], people_also_ask: 1 })
      : (item["grey"] = { ...item["grey"], people_also_ask: 0 });
    item.image == 1
      ? (item["green"] = { ...item["green"], image: 1 })
      : (item["grey"] = { ...item["grey"], image: 0 });
    item.top_ad == 1
      ? (item["green"] = { ...item["green"], top_ad: 1 })
      : (item["grey"] = { ...item["grey"], top_ad: 0 });
    item.bottom_ad == 1
      ? (item["green"] = { ...item["green"], bottom_ad: 1 })
      : (item["grey"] = { ...item["grey"], bottom_ad: 0 });
    item.shoping_result == 1
      ? (item["green"] = { ...item["green"], shoping_result: 1 })
      : (item["grey"] = { ...item["grey"], shoping_result: 0 });
    item.hotel_pack == 1
      ? (item["green"] = { ...item["green"], hotel_pack: 1 })
      : (item["grey"] = { ...item["grey"], hotel_pack: 0 });
    item.jobs == 1
      ? (item["green"] = { ...item["green"], jobs: 1 })
      : (item["grey"] = { ...item["grey"], jobs: 0 });
    item.reciepes == 1
      ? (item["green"] = { ...item["green"], reciepes: 1 })
      : (item["grey"] = { ...item["grey"], reciepes: 0 });
    item.faq == 1
      ? (item["green"] = { ...item["green"], faq: 1 })
      : (item["grey"] = { ...item["grey"], faq: 0 });
    item.top_stories == 1
      ? (item["green"] = { ...item["green"], top_stories: 1 })
      : (item["grey"] = { ...item["grey"], top_stories: 0 });
    item.sponsored_ad == 1
      ? (item["green"] = { ...item["green"], sponsored_ad: 1 })
      : (item["grey"] = { ...item["grey"], sponsored_ad: 0 });
  });
  return data;
};

export const analyticsCalculation = (currentMetrixValue = 0, preMetrixValue = 0,) => {
  const finalValue = currentMetrixValue - preMetrixValue;
  if (currentMetrixValue && preMetrixValue) {
    return ((finalValue * 100) / preMetrixValue).toFixed(1);
  } else {
    return '';
  }
};

export const getPercentage = (currentValue, previousValue) => {
  const change = currentValue - previousValue;
  const percentageChange = (change * 100) / previousValue;
  return percentageChange;
}

export const calculateSum = (data = []) => {
  if (!Array.isArray(data)) return 0;
  return data.reduce((sum, value) => sum + (parseInt(value) || 0), 0);
};

export const renderPercentageCell = (currentVal = 0, prevVal = 0) => {
  if (prevVal == 0) return <span className="rate">0%</span>;

  const change = analyticsCalculation(currentVal, prevVal);
  if (change === '0.0' || change == 0) return '';

  const isPositive = parseFloat(change) > 0;
  const arrowClass = isPositive ? 'ri-arrow-up-line text-green' : 'ri-arrow-down-line text-red';
  const mainClass = isPositive ? 'text-green' : 'text-red';

  return (
    <span className={`rate ${mainClass}`}>
      <i className={arrowClass}></i>
      {Math.abs(change)}%
    </span>
  );
};

export const useToggle = (initialState) => {
  const [state, setState] = useState(initialState);
  const toggle = () => setState((prevState) => !prevState);
  return [state, toggle];
};

export const formatTime = (seconds) => {
  if (isNaN(seconds) || seconds < 0) {
    return '0s';
  }
  const timeUnits = [
    { unit: 'w', seconds: 60 * 60 * 24 * 7 },
    { unit: 'd', seconds: 60 * 60 * 24 },
    { unit: 'h', seconds: 60 * 60 },
    { unit: 'm', seconds: 60 },
    { unit: 's', seconds: 1 }
  ];
  const formattedTimeParts = timeUnits.reduce((acc, { unit, seconds }) => {
    const unitCount = Math.floor(seconds > 1 ? seconds / unit : seconds);
    seconds %= unit;
    if (unitCount > 0) {
      acc.push(`${unitCount}${unit}${unitCount !== 1 ? 's' : ''}`);
    }
    return acc;
  }, []);
  return formattedTimeParts.join(' ');
}

export const convertSecondsToMinutes = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  if (hours === 0 && minutes === 0 && seconds === 0) return null;
  const parts = [];
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  if (seconds) parts.push(`${seconds}s`);

  return parts.join(' ');
};

export const generateRandomPassword = () => {
  const length = 10;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let newPassword = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset?.length);
    newPassword += charset[randomIndex];
  }
  return newPassword;
};

export const numericSortFunc = (a, b, order) => {
  if (a == 0 || a == undefined) return 1;
  if (b == 0 || b == undefined) return -1;
  if (order === 'asc') {
    return a - b;
  } else {
    return b - a;
  }
};

export const RemoveUrlDomain = (url) => {
  const domainWithProtocol = url?.replace(/^https?:\/\//i, '');
  const parts = domainWithProtocol?.split('.');
  const domain = parts && parts[0];
  return domain;
}

export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const options = {
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  };
  return date.toLocaleString('en-US', options).replace(/, \d{4},/, ' at');
};

export const CustomShortTime = ({ date }) => {
  moment.locale('en', {
    relativeTime: {
      future: "in %s",
      past: "%s ago",
      s: "Just now",
      m: "1 min",
      mm: "%d min",
      h: "1 h",
      hh: "%d h",
      d: "1 d",
      dd: "%d d",
      M: "1 mo",
      MM: "%d mo",
      y: "1 y",
      yy: "%d y",
      ss: "%d sec", // Seconds
      mm: "%d min", // Minutes
      hh: "%d hours"
    }
  });

  return (
    <>{moment(date).fromNow(true)}</>
  );
};

export const divideValue = (number) => {
  return number / 2;
}

export const renderRate = (value) => {
  if (value === 0) {
    return '';
  } else {
    const arrowClassName = value > 0 ? 'text-green' : 'text-red';
    const arrowIcon = value > 0 ? 'ri-arrow-up-line' : 'ri-arrow-down-line';
    return (
      value ? <span className={`rate ${arrowClassName}`}>
        <i className={arrowIcon}></i> {Math.abs(value?.toFixed(1))}%
      </span> : ''
    );
  }
};

export const renderRateChange = (currentValue, previousValue, totalValue) => {
  if (currentValue === 0 && previousValue === 0) {
    return '';
  } else {
    return (
      <sup>
        {previousValue === 0 ? (
          <span className={`rate text-green`}>
            <i className="ri-arrow-up-line"></i> 100%
          </span>
        ) : currentValue === 0 ? (
          <span className={`rate text-red`}>
            <i className="ri-arrow-down-line"></i> 100%
          </span>
        ) : (
          renderRate(totalValue)
        )}
      </sup>
    );
  }
};

export const formatSizeUnits = (bytes) => {
  if (bytes >= 1073741824) {
    return (bytes / 1073741824).toFixed(2) + " GB";
  } else if (bytes >= 1048576) {
    return (bytes / 1048576).toFixed(2) + " MB";
  } else if (bytes >= 1024) {
    return (bytes / 1024).toFixed(2) + " KB";
  } else if (bytes > 1) {
    return bytes + " bytes";
  } else if (bytes === 1) {
    return bytes + " byte";
  } else {
    return "0 bytes";
  }
}

export const sumValues = (data) => {
  return data?.reduce((total, value) => total + (value ?? 0), 0);
}

export const validStatusCounts = ['error', 'warnings', 'notices', 'suggestion'];

export const shouldRender = (statusItem, count, seo_filter) => {
  if (seo_filter === 'all_issues') {
    return validStatusCounts.includes(statusItem) && count > 0;
  }
  if (seo_filter === 'passed') {
    return validStatusCounts.includes(statusItem) && count == 0;
  }
  return false;
};

const getCount = (statusItem, seo_filter, error, warnings, suggestion, notices, datalist) => {
  if (seo_filter === 'passed') {
    if (!datalist) return 0;
    let count = 0;
    datalist && Object.keys(datalist).forEach(key => {
      if (statusItem === 'error' === 'error' && key.includes('error')) {
        count += datalist[key] || 0;
      }
      if (statusItem === 'warnings' === 'war' && key.includes('war')) {
        count += datalist[key] || 0;
      }
      if (statusItem === 'suggestion' === 'sug' && key.includes('sug')) {
        count += datalist[key] || 0;
      }
      if (statusItem === 'notices' === 'notice' && key.includes('notice')) {
        count += datalist[key] || 0;
      }
    });
    return count;
  } else {
    switch (statusItem) {
      case 'error':
        return error;
      case 'warnings':
        return warnings;
      case 'suggestion':
        return suggestion;
      case 'notices':
        return notices;
      default:
        return 0;
    }
  }
};

export const auditRenderRow = (statusItem, seo_filter, error, warnings, suggestion, notices, datalist) => {
  const count = getCount(statusItem, seo_filter, error, warnings, suggestion, notices, datalist);
  return shouldRender(statusItem, count, seo_filter) || !statusItem;
};

export const filterAuditData = (dataList, statusItem, seo_filter) => {
  if (!dataList) return [];

  return dataList && Object.keys(dataList)?.filter((key) => {
    if (seo_filter === 'passed' && key.includes('_count')) {
      if (!statusItem) {
        if (key.endsWith('_count')) {
          return dataList[key] === 0 || dataList[key] === null;
        }
        return true;
      } else {
        switch (statusItem) {
          case 'error':
            if (key.endsWith('error_count')) {
              return dataList[key] === 0 || dataList[key] === null;
            }
            break;
          case 'warnings':
            if (key.endsWith('war_count')) {
              return dataList[key] === 0 || dataList[key] === null;
            }
            break;
          case 'suggestion':
            if (key.endsWith('sug_count')) {
              return dataList[key] === 0 || dataList[key] === null;
            }
            break;
          case 'notices':
            if (key.endsWith('notice_count')) {
              return dataList[key] === 0 || dataList[key] === null;
            }
            break;
          default:
            return false;
        }
      }
    }
    return false;
  });
};

export const processLocationData = (data = [], youtube) => {
  const filteredList = data?.filter(item => item?.value > 0);
  const sortedList = filteredList?.sort((a, b) => b?.value - a?.value);
  const topList = youtube ? sortedList?.slice(0, 5) : sortedList?.slice(0, 10);
  const totalValue = topList?.reduce((sum, item) => sum + item.value, 0);

  return topList?.map(item => ({
    ...item,
    percentage: Math.round((item?.value / totalValue) * 100)
  }));
}

const urlRegex = /(https?:\/\/[^\s]+)/g;
const wwwUrlRegex = /(^|[^\/])(www\.[\S]+(\b|$))/g;
const tagRegex = /(#\w+[^\s])/g;
const atMentionRegex = /(@\w+[^\s])/g;
const splitTag = /(https?:\/\/[^\s]+)|(#\w+[^\s])|(@\w+[^\s])|(^|[^\/])(www\.[\S]+(\b|$))/g;

const createLink = (part, index, platform) => {
  try {
    const space = ' ';
    if (part && part.match(urlRegex)) {
      return (
        <>
          <a key={index} href={part} target="_blank" rel="noopener noreferrer">
            {part}
          </a>{space}
        </>
      );
    } else if (part && part.match(tagRegex)) {
      const tag = part.replace('#', '');
      const tagUrl = platform === 'linkedin'
        ? `https://www.linkedin.com/feed/hashtag/?keywords=${tag}`
        : `https://www.instagram.com/explore/tags/${tag}`;
      return (
        <>
          <a key={index} href={tagUrl} target="_blank" rel="noopener noreferrer">
            {part}
          </a>{space}
        </>
      );
    } else if (part && part.match(atMentionRegex)) {
      const username = part.replace('@', '');
      const userUrl = platform === 'linkedin'
        ? `https://www.linkedin.com/${username}`
        : `https://www.instagram.com/${username}`;
      return (
        <>
          <a key={index} href={userUrl} target="_blank" rel="noopener noreferrer">
            {part}
          </a>{space}
        </>
      );
    } else if (part && part.match(wwwUrlRegex)) {
      return (
        <>
          <a key={index} href={`https://${part}`} target="_blank" rel="noopener noreferrer">
            {part}
          </a>{space}
        </>
      );
    }
    return part;

  } catch (error) {

    return null;
  }
};

export const autoLinkText = (text, platform) => {
  return text && text.split(splitTag)?.map((part, index) => createLink(part, index, platform));
};

export const handleLinkInputKeyDown = (e, url, setUrl) => {
  if (e.keyCode === 8 || e.keyCode === 46) {
    e.preventDefault();
    const selectionStart = e.target.selectionStart;
    const selectionEnd = e.target.selectionEnd;
    const currentValue = url;
    if (selectionStart === 0 && selectionEnd === currentValue.length) {
      setUrl('');
    } else if (selectionStart !== selectionEnd) {
      const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
      setUrl(updatedValue);
    } else if (selectionStart > 0) {
      const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
      setUrl(updatedValue);
    }
  }
};

export const handleLinkInputChange = (e, setUrl) => {
  let value = e.target.value?.trimStart();
  if (!value) {
    setUrl('');
    return;
  }
  if (!value.startsWith('https://') && !value.startsWith('http://')) {
    value = 'https://' + value;
  }
  setUrl(value);
};

export const transformObjectToArray = (inputData) => {
  if (!inputData) return [];
  return Object.entries(inputData).map(([keyName, values]) => {
    return {
      keyName,
      ...values
    };
  });
};

export const transformObjectToList = (data, keyName = 'key') => {
  return data
    ? Object.entries(data)?.map(([key, values]) => ({
      [keyName]: key,
      ...values,
    }))
    : [];
};

export const sortArrayByAccountName = (data) => {
  return data?.slice()?.sort((a, b) => {
    const nameB = b.account_name || '';
    const nameA = a.account_name || '';
    if (nameB < nameA) return -1;
    if (nameB > nameA) return 1;
    return 0;
  });
};

export const getWpProgressColor = (percentage) => {
  if (percentage === 100) return '#fd6257'; // 100% - Red
  if (percentage >= 70) return '#FFD646'; // 70-99% - Yellow
  if (percentage >= 10) return '#5bd982'; // 10-69% - Green
  return '#5bd982';
};

export const removeDuplicatesKeyword = (text) => {
  const lines = text.trim().split('\n');
  const uniqueLines = Array.from(new Set(lines));
  const result = uniqueLines.join('\n');
  return result;
};

export const selectOptionsConvert = (data) => {
  return isArrayValid(data)?.map(option => ({
    value: option,
    label: option
  }));
};

export const MobilePlanListData = (planListData) => {
  const list = planListData?.map(items => {
    const tempArr = {};

    for (const plans of [items]) {
      for (const subscriptionFeature of plans?.subscription_feature) {
        const featureName = subscriptionFeature?.name;

        if (!tempArr[featureName]) {
          tempArr[featureName] = {};
        }

        for (const featureItems of subscriptionFeature?.feature_items) {
          const label = featureItems?.label;

          if (!tempArr[featureName][label]) {
            tempArr[featureName][label] = {
              label: featureItems?.label,
              tooltip: featureItems?.tooltip,
              subscription_id: featureItems?.subscription_id,
              list: [],
            };
          }

          tempArr[featureName][label]?.list?.push({
            value: featureItems?.value,
            type: featureItems?.type,
            subscription_id: featureItems?.subscription_id,
          });
        }
      }
    }

    const arrList = Object.entries(tempArr)?.map(([featureName, featureItems]) => ({
      featureName,
      featureItems: Object.values(featureItems),
    }));

    return {
      featureList: [items],
      arrList,
    };
  });

  return list;
};

export const DesktopPlanListData = (planListData) => {
  const tempMap = {};
  const planItem = planListData?.map(el => el);

  planListData?.forEach((plan, planIndex) => {
    plan?.subscription_feature?.forEach((feature) => {
      const defaultName = feature?.default_name;
      const displayName = feature?.name;

      if (!tempMap[defaultName]) {
        tempMap[defaultName] = {
          featureName: displayName,
          featureItems: {}
        };
      }

      feature?.feature_items?.forEach((item) => {
        const label = item?.label;

        if (!tempMap[defaultName].featureItems[label]) {
          // Initialize a list of nulls to preserve order
          tempMap[defaultName].featureItems[label] = {
            label: item?.label,
            tooltip: item?.tooltip,
            subscription_id: item?.subscription_id,
            list: Array(planListData.length).fill(null)  // pre-fill with nulls
          };
        }

        // Fill the correct plan index with actual value
        tempMap[defaultName].featureItems[label].list[planIndex] = {
          plan_name: plan?.name,
          value: item?.value,
          type: item?.type,
          subscription_id: item?.subscription_id,
          sub_cat_id: item?.sub_cat_id
        };
      });
    });
  });

  // Now ensure missing items are filled with placeholders
  Object.values(tempMap).forEach(group => {
    Object.values(group.featureItems).forEach(featureItem => {
      featureItem.list = featureItem?.list?.map((entry, i) => {
        return entry ?? {
          plan_name: planItem[i]?.name,
          value: "-",
          type: null,
          subscription_id: planItem[i]?.id ?? null
        };
      });
    });
  });

  return Object.values(tempMap).map((entry) => ({
    featureName: entry.featureName,
    featureItems: Object.values(entry.featureItems)
  }));
};

export const handleMultiSelectChange = (currentSelections, newSelections, setSelections) => {
  if (currentSelections?.length === 1) {
    const updatedSelections = [
      ...currentSelections,
      ...newSelections.filter(option => !currentSelections.some(existingOption => existingOption.value === option.value))
    ];
    setSelections(updatedSelections);
  } else {
    setSelections(newSelections);
  }
};

export const PermissionsList = ["keyword_ranking", "gsc", "planner", "facebook", "team_and_users", "backlinks", "plan", "dm_captain_ai", "website_audit", "billing_and_invoices", "google_ads", "add_project", "facebook_ads", "white_label", "google_analytics", "instagram", "api", "youtube", "wp_billing", "linkedin", 'project_restore', 'reports', 'notes']

export const normalizeUrl = (url) => {
  return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
};

export const socialMediaNotExcluded = (url) => {
  const excludedDomains = ["youtube.com", "facebook.com", "instagram.com", "twitter.com", "linkedin.com", "pinterest.com",];
  try {
    const urlObj = new URL(normalizeUrl(url));
    return excludedDomains.some((domain) =>
      urlObj.hostname.includes(domain)
    );
  } catch (err) {
    return false;
  }
};

// Generic sorting function
export const sortDataAlphabetically = (data, field, order = 'asc') => {
  return data?.sort((a, b) => {
    const valueA = String(a[field]).toLowerCase();
    const valueB = String(b[field]).toLowerCase();

    if (order === 'asc') {
      // Ascending order
      if (valueA < valueB) return -1;
      if (valueA > valueB) return 1;
      return 0;
    } else {
      // Descending order
      if (valueA < valueB) return 1;
      if (valueA > valueB) return -1;
      return 0;
    }
  });
};

export const redirectToDomain = (domainName) => {
  const domain_url = domainName === 'online.dmcockpit.com' ? 'https://www.dmcockpit.com' : 'https://test.dmcockpit.com';
  window.location.href = domain_url;
};

export const ChartCustomTooltip = ({ active, payload, label, filterName }) => {
  if (active && payload && payload?.length) {
    const value = ['ctr', 'conversion_rate', 'position', 'avg_session_duration'].includes(filterName?.value) ? (payload[0]?.value ?? 0).toFixed(2) : payload[0]?.value;
    return (
      <div className="default-tooltip agency-tooltip">
        <p className='tooltip-label'>{moment(label).format("DD MMM YYYY")}</p>
        <span>{`${filterName?.label} : ${value}`}</span>
      </div>
    );
  }
  return null;
};

export const CommonAlert = (props) => {
  const [alertshow, setAlertShow] = useState(true);
  const location = useLocation();
  const value = props?.value ? props?.value : 'Currently Ranking features is unavailable due to system updates. We apologize for the inconvenience.'

  useEffect(() => {
    // Reset alert every time route changes
    setAlertShow(true);
  }, [location]);
  // success
  return (
    alertshow &&
    <Alert variant={props?.variant ? props?.variant : 'danger'} onClose={() => setAlertShow(false)} dismissible className='ranking-alert'>{value}</Alert>
    // ✨ Great News! The Ranking feature is now back online 🎉🚀.
    // Currently Ranking features is unavailable due to system updates. We apologize for the inconvenience.
    // 1.Daily rankings are currently paused due to ongoing system updates, weekly and on-demand rankings are available.
    //2. There is an update going on LinkedIn, so it is temporarily unavailable. Please try again later.
  )
}

export const getDays = (num) => {
  const dates = [];
  for (let i = num; i > 0; i--) {
    const date = moment().subtract(i, 'days').format('YYYY-MM-DD');
    dates.push(date);
  }
  return dates;
};

export const weeklyDate = getDays(7);
export const monthlyDate = getDays(31);
export const annuallyDate = getDays(366);

export const DemoUpdateChartData = (data, dates) => {
  return data?.map((item, index) => ({
    ...item,
    count: Math.floor(Math.random() * 100),
    label: dates[index],
  }));
};

export const timeRangeMapping = {
  weekly: { data: ChartWeeklyData, dates: weeklyDate },
  monthly: { data: ChartMonthlyData, dates: monthlyDate },
  annually: { data: ChartAnnuallyData, dates: annuallyDate },
};

export const FloatingChatbotIcon = () => {
  return (
    <Link to={"/chatbot-ai"} className="FloatingChatbotIcon">
      <img src={ChatbotIcon} className="Floating_Chatbot_Icon" />
      <span className="heartbeat"></span>
      <span className="heartbeat2"></span>
    </Link>
  );
};

export const getFaviconUrl = (domain) => {
  const urlPrefix = "https://s2.googleusercontent.com/s2/favicons?domain_url=";
  return `${urlPrefix}${domain}`;
};

export const AddProjectBtn = (props) => {
  const { userPermissions } = useSelector((state) => state?.user);
  const btnClassName = `btn btn-sm project-btn gap-2 ${props.className ? props.className : 'btn-yellow'}`

  return (
    userPermissions?.includes('add_project') ?
      <button type="button" className={btnClassName} onClick={props.onClick}>
        <i className="ri-add-line align-middle font-size-18"></i> Add Project
      </button> :
      <OverlayTrigger
        key="tooltip"
        overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You have no access. Please contact your admin.</Tooltip>}
      >
        <button className={btnClassName}>
          <i className="ri-add-line align-middle font-size-18"></i> Add Project
        </button>
      </OverlayTrigger>
  );
};

export const CreateProjectBtn = ({ handleShow, className }) => {
  const { userPermissions, role } = useSelector((state) => state?.user);
  const handleCreateShow = () => {
    handleShow(true);
  };

  const btnClassName = `btn btn-sm create-project-btn ${className ? className : ''}`
  return (
    role !== "super_admin" && <>
      {userPermissions?.includes('add_project') ?
        <button type="button" className={btnClassName} onClick={handleCreateShow}>
          <GradientPlusIcon /> <span>Create Project</span>
        </button> :
        <OverlayTrigger
          key="tooltip"
          overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You have no access. Please contact your admin.</Tooltip>}
        >
          <button className={btnClassName}>
            <GradientPlusIcon /> <span>Create Project</span>
          </button>
        </OverlayTrigger>}
    </>
  );
};

export const ProjectSettingBtn = ({ handleShow, className }) => {
  const { userPermissions, role } = useSelector((state) => state?.user);
  const handleCreateShow = () => {
    handleShow(true);
  };
  const btnClassName = `btn btn-sm btn-primary project-setting-btn ${className ? className : ''}`
  return (
    role !== "super_admin" && <>{userPermissions?.includes('add_project') || userPermissions.includes('keyword_ranking') ?
      <button type="button" className={btnClassName} onClick={handleCreateShow}>
        <i className="ri-settings-3-fill"></i>
      </button> :
      <OverlayTrigger
        key="tooltip"
        overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You have no access. Please contact your admin.</Tooltip>}
      >
        <button className={btnClassName}>
          <i className="ri-settings-3-fill"></i>
        </button>
      </OverlayTrigger>}
    </>
  );
};

export const ReactSelectDropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props} className="select-dropdown-icon">
      <i className="ri-arrow-down-s-fill"></i>
    </components.DropdownIndicator>
  );
};

export const ReactSelectArrowDownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props} className="select-dropdown-icon">
      <ArrowDownIcon />
    </components.DropdownIndicator>
  );
};

export const SelectMenuAutoPlacement = ({ options, value, onChange, className, loading }) => {
  const CustomDropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        {loading ? <Spinner size='sm' /> : <i className="ri-arrow-down-s-fill"></i>}
      </components.DropdownIndicator>
    );
  };

  const customStyles = {
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#f8f8f8',
      zIndex: 1050,
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (provided, state) => ({
      ...provided,
      padding: "7px 10px",
      fontSize: "12px",
      cursor: "pointer",
      color: state.data.colour,
      backgroundColor: state.isSelected ? `${state.data.colour}33` : state.isFocused ? `${state.data.colour}33` : `${state.data.colour}33`,
    }),
  };
  return (
    <>
      <SearchSelect
        options={options || []}
        getOptionLabel={(opt) => opt.label}
        getOptionValue={(opt) => opt.value}
        menuPlacement="auto"
        menuPortalTarget={document.body}
        onChange={onChange}
        value={value ?? ''}
        placeholder="Select..."
        className={className ? className : ''}
        styles={customStyles}
        maxMenuHeight={135}
        components={{ DropdownIndicator: CustomDropdownIndicator }}
      />
    </>
  )
}

export const CrmSelectMenu = ({ menuPlacement, menuPortalTarget, maxMenuHeight, customCss, options, value, onChange, className, isSearchable, customArrow, customLabel }) => {
  const customStyles = {
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#ffffff',
      zIndex: 1050,
      padding: "5px 8px 3px",
      borderRadius: "8px",
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    menuList: (provided) => ({
      ...provided,
      paddingRight: '5px',
    }),
    option: (provided, state) => ({
      ...provided,
      textAlign: 'center',
      padding: "7px 10px",
      fontSize: "12px",
      cursor: "pointer",
      margin: "0px 0px 2px",
      borderRadius: "100px",
      color: state.isSelected ? '#ffffff' : "#000000",
      backgroundColor: state.isSelected ? '#45025e' : state.isFocused ? `${state.data.colour}` : `${state.data.colour}`,
    }),
  };
  // ✅ Only override color/bg when customCss = true
  const mergedStyles = {
    ...customStyles,
    option: (provided, state) => {
      const base = customStyles?.option(provided, state);
      if (customCss) {
        return {
          ...base,
          border: state.isSelected ? "1px solid #DFDFDF" : "1px solid transparent",
          backgroundColor: state.isFocused || state.isSelected ? "#E9E9E9" : state.data.colour,
          color: state.isFocused || state.isSelected ? "#000000" : "#222222",
          "&:hover": { backgroundColor: "#E9E9E9", color: "#000000", },
        };
      }
      return base;
    }
  };
  return (
    <>
      <SearchSelect
        options={options || []}
        getOptionLabel={(opt) => opt.label}
        getOptionValue={(opt) => opt.value}
        menuPlacement={menuPlacement}
        menuPortalTarget={menuPortalTarget}
        onChange={onChange}
        value={value ?? ''}
        placeholder="Select..."
        className={className ? className : ''}
        styles={mergedStyles}
        maxMenuHeight={maxMenuHeight ? maxMenuHeight : 200}
        isSearchable={isSearchable}
        formatOptionLabel={(option, { context }) => {
          if (customLabel) {
            return context === "menu" ? (
              <div className="item-name">{option?.label}</div>
            ) : (
              <div className="selected-item">
                Total <strong>{option?.label}</strong>
              </div>
            );
          }
          return option?.label;
        }}
        components={{ DropdownIndicator: customArrow ? ReactSelectArrowDownIndicator : ReactSelectDropdownIndicator }}
      />
    </>
  )
}

export const TeamRoleData = [
  { label: 'Admin', value: 'admin' },
  { label: 'Sub Admin', value: 'sub_admin' },
  { label: 'Client', value: 'client' },
  { label: 'Manager', value: 'manager' },
  { label: 'Executive', value: 'executive' },
  { label: 'Accounts', value: 'accounts' },
  { label: 'Sales', value: 'sales' },
  { label: 'Staff', value: 'staff' },
  { label: 'Contributor', value: 'contributor' },
  { label: 'All', value: 'all' },
]

export const getCountryInfo = (code) => {
  if (!code) return { country: "Unknown", country_code: "Unknown" };
  const countryInfo = countryListJson?.find(
    (c) => c?.code_3?.toLowerCase() === code?.toLowerCase()
  );
  return countryInfo
    ? { country: countryInfo?.country, country_code: countryInfo?.code_2 }
    : { country: "Unknown", country_code: "Unknown" };
};
export const getPagination = (data, pagination) => {
  return data?.length > 10 ? pagination : ''
};

export const emailRegex = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)

export const specialCharRegex = /[^a-zA-Z0-9 .&?#%+\-\/]/;

export const TooltipLink = ({ value, content }) => {
  return (
    <OverlayTrigger key={value} overlay={<Tooltip className="url-tooltip custom-tooltip" id={value}> {value} </Tooltip>} >
      <text>{content}</text>
    </OverlayTrigger>
  );
};

export const UrlTooltip = ({ value, title, onClick }) => {
  if (!title || typeof title !== "string") return null;
  return (
    <span className="agency-url">
      <span className="url-img-block" onClick={onClick}>
        {value && (<div className="url-img"><img src={getFaviconUrl(value)} title={value} width={16} alt={value} /></div>)}
        {title}
      </span>
      {value &&
        <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip " id="tooltip"> {value} </Tooltip>} >
          <Link to={value} target="_blank" style={{ cursor: "pointer" }} className="custom-tooltip ms-1">
            <LinkIcon />
          </Link>
        </OverlayTrigger>
      }
    </span>
  );
};

export const ConnectionFlags = ({ isStatus = false, loading = false }) => {
  if (loading) {
    return (
      <div className="flags-icon">
        <Spinner animation="grow" size="sm" variant="secondary" />
      </div>
    );
  }
  return (
    <div className="flags-icon">
      {isStatus ? <RrocketGreenIcon /> : <RrocketGryIcon />}
    </div>
  );
};

export const updateReportSectionField = (section, name, value) => {
  const updated = { ...section };

  const updatedItems = { ...(updated.items || {}) };

  const isEmpty = value === null || value === "" || (Array.isArray(value) && value.length === 0);

  if (isEmpty) {
    delete updatedItems[name];
  } else {
    updatedItems[name] = value;
  }

  updated.items = updatedItems;

  return updated;
};

export const SerpCustomImg = ({ width, ...props }) => {
  const { x, y, payload } = props;

  const iconsPath = [
    (<path d="M7.99992 1.33331C5.41992 1.33331 3.33325 3.41998 3.33325 5.99998C3.33325 9.49998 7.99992 14.6666 7.99992 14.6666C7.99992 14.6666 12.6666 9.49998 12.6666 5.99998C12.6666 3.41998 10.5799 1.33331 7.99992 1.33331ZM7.99992 7.66665C7.55789 7.66665 7.13397 7.49105 6.82141 7.17849C6.50885 6.86593 6.33325 6.44201 6.33325 5.99998C6.33325 5.55795 6.50885 5.13403 6.82141 4.82147C7.13397 4.50891 7.55789 4.33331 7.99992 4.33331C8.44195 4.33331 8.86587 4.50891 9.17843 4.82147C9.49099 5.13403 9.66658 5.55795 9.66658 5.99998C9.66658 6.44201 9.49099 6.86593 9.17843 7.17849C8.86587 7.49105 8.44195 7.66665 7.99992 7.66665Z" fill="#333333" />),
    (<path d="M7.99992 11.5133L12.1199 14L11.0266 9.31331L14.6666 6.15998L9.87325 5.75331L7.99992 1.33331L6.12658 5.75331L1.33325 6.15998L4.97325 9.31331L3.87992 14L7.99992 11.5133Z" fill="#333333" />),
    (<><path d="M8.00009 2.88867C6.82145 2.8892 5.69124 3.35765 4.85782 4.19107C4.0244 5.02449 3.55595 6.1547 3.55542 7.33334C3.55595 8.51197 4.0244 9.64218 4.85782 10.4756C5.69124 11.309 6.82145 11.7775 8.00009 11.778C9.17872 11.7775 10.3089 11.309 11.1424 10.4756C11.9758 9.64218 12.4442 8.51197 12.4448 7.33334C12.4442 6.1547 11.9758 5.02449 11.1424 4.19107C10.3089 3.35765 9.17872 2.8892 8.00009 2.88867ZM8.62675 10.04V10.8887H7.44009V10.0313C6.68009 9.87134 6.03542 9.382 5.98675 8.52H6.85809C6.90209 8.98667 7.22209 9.35134 8.03542 9.35134C8.90675 9.35134 9.10209 8.91534 9.10209 8.64467C9.10209 8.27534 8.90675 7.92867 7.91542 7.69334C6.81342 7.42667 6.05809 6.97334 6.05809 6.062C6.05809 5.298 6.67542 4.8 7.44009 4.63534V3.778H8.62675V4.64467C9.45342 4.84467 9.86675 5.47134 9.89342 6.15134H9.02209C9.00009 5.658 8.73809 5.32 8.03542 5.32C7.36875 5.32 6.96875 5.622 6.96875 6.04867C6.96875 6.422 7.25809 6.66667 8.15542 6.898C9.05342 7.12867 10.0134 7.51534 10.0134 8.63534C10.0088 9.44867 9.40009 9.89334 8.62675 10.04Z" fill="#333333" /> <path d="M2.66675 12.6667V14H13.3334V12.6667H2.66675Z" fill="#333333" /></>),
    (<path d="M2 2V3.43997H14V2H2ZM8 4.39971C6.67403 4.40028 5.40255 4.9062 4.46495 5.80627C3.52735 6.70635 3.00035 7.92695 2.99975 9.19986C3.00035 10.4728 3.52735 11.6934 4.46495 12.5934C5.40255 13.4935 6.67403 13.9994 8 14C9.32597 13.9994 10.5975 13.4935 11.5351 12.5934C12.4727 11.6934 12.9997 10.4728 13.0002 9.19986C12.9997 7.92695 12.4727 6.70635 11.5351 5.80627C10.5975 4.9062 9.32597 4.40028 8 4.39971ZM8.705 12.123V13.0395H7.37V12.1136C6.515 11.9408 5.78975 11.4124 5.735 10.4814H6.71525C6.76475 10.9854 7.12475 11.3793 8.03975 11.3793C9.02 11.3793 9.23975 10.9084 9.23975 10.6161C9.23975 10.2172 9.02 9.8428 7.90475 9.58865C6.665 9.30065 5.81525 8.81106 5.81525 7.82684C5.81525 7.00174 6.50975 6.46391 7.37 6.28607V5.36017H8.705V6.29615C9.635 6.51215 10.1 7.18894 10.13 7.92332H9.14975C9.125 7.39053 8.83025 7.0255 8.03975 7.0255C7.28975 7.0255 6.83975 7.35165 6.83975 7.81244C6.83975 8.21564 7.16525 8.47987 8.17475 8.72971C9.185 8.97882 10.265 9.39641 10.265 10.606C10.2598 11.4844 9.575 11.9646 8.705 12.123Z" fill="#333333" />),
    (<path d="M2.66659 3.99998H1.33325V13.3333C1.33325 14.0666 1.93325 14.6666 2.66659 14.6666H11.9999V13.3333H2.66659V3.99998ZM13.3333 1.33331H5.33325C4.59992 1.33331 3.99992 1.93331 3.99992 2.66665V10.6666C3.99992 11.4 4.59992 12 5.33325 12H13.3333C14.0666 12 14.6666 11.4 14.6666 10.6666V2.66665C14.6666 1.93331 14.0666 1.33331 13.3333 1.33331ZM13.3333 10.6666H5.33325V2.66665H13.3333V10.6666ZM9.00658 6.77331C9.27992 6.28665 9.79325 5.99998 10.0933 5.57331C10.4133 5.11998 10.2333 4.27998 9.33325 4.27998C8.74658 4.27998 8.45325 4.72665 8.33325 5.09998L7.41992 4.71998C7.67325 3.97331 8.34658 3.33331 9.32658 3.33331C10.1466 3.33331 10.7133 3.70665 10.9999 4.17331C11.2466 4.57331 11.3866 5.32665 11.0066 5.88665C10.5866 6.50665 10.1866 6.69331 9.96658 7.09331C9.87992 7.25331 9.84659 7.35998 9.84659 7.87998H8.83325C8.83992 7.60665 8.79325 7.15998 9.00658 6.77331ZM8.63325 9.29998C8.63325 8.90665 8.94658 8.60665 9.33325 8.60665C9.72658 8.60665 10.0266 8.90665 10.0266 9.29998C10.0266 9.68665 9.73325 9.99998 9.33325 9.99998C8.94658 9.99998 8.63325 9.68665 8.63325 9.29998Z" fill="#333333" />),
    (<path d="M14.3866 4.79331C14.2333 4.21998 13.7799 3.76665 13.2066 3.61331C12.1666 3.33331 7.99992 3.33331 7.99992 3.33331C7.99992 3.33331 3.83325 3.33331 2.79325 3.61331C2.21992 3.76665 1.76659 4.21998 1.61325 4.79331C1.33325 5.83331 1.33325 7.99998 1.33325 7.99998C1.33325 7.99998 1.33325 10.1666 1.61325 11.2066C1.76659 11.78 2.21992 12.2333 2.79325 12.3866C3.83325 12.6666 7.99992 12.6666 7.99992 12.6666C7.99992 12.6666 12.1666 12.6666 13.2066 12.3866C13.7799 12.2333 14.2333 11.78 14.3866 11.2066C14.6666 10.1666 14.6666 7.99998 14.6666 7.99998C14.6666 7.99998 14.6666 5.83331 14.3866 4.79331ZM6.66658 9.99998V5.99998L10.1333 7.99998L6.66658 9.99998Z" fill="#333333" />),
    (<path d="M14 12.6667V3.33333C14 2.6 13.4 2 12.6667 2H3.33333C2.6 2 2 2.6 2 3.33333V12.6667C2 13.4 2.6 14 3.33333 14H12.6667C13.4 14 14 13.4 14 12.6667ZM5.66667 9L7.33333 11.0067L9.66667 8L12.6667 12H3.33333L5.66667 9Z" fill="#333333" />),
    (<path d="M13.3333 3.99998H10.6666V2.66665C10.6666 1.92665 10.0733 1.33331 9.33325 1.33331H6.66658C5.92659 1.33331 5.33325 1.92665 5.33325 2.66665V3.99998H2.66659C1.92659 3.99998 1.33992 4.59331 1.33992 5.33331L1.33325 12.6666C1.33325 13.4066 1.92659 14 2.66659 14H13.3333C14.0733 14 14.6666 13.4066 14.6666 12.6666V5.33331C14.6666 4.59331 14.0733 3.99998 13.3333 3.99998ZM9.33325 3.99998H6.66658V2.66665H9.33325V3.99998Z" fill="#333333" />), (<g clipPath="url(#clip0_216_32)"> <path d="M14.0334 11.7066L2.05341 12.3333L2.00008 11.3333L13.9867 10.7066L14.0334 11.7066ZM14.0001 12.9866H2.00008V13.9866H14.0001V12.9866ZM15.3334 8.66665V2.66665C15.3334 1.93331 14.7334 1.33331 14.0001 1.33331H2.00008C1.26675 1.33331 0.666748 1.93331 0.666748 2.66665V8.66665C0.666748 9.39998 1.26675 9.99998 2.00008 9.99998H14.0001C14.7334 9.99998 15.3334 9.39998 15.3334 8.66665ZM14.0001 8.66665H2.00008V2.66665H14.0001V8.66665ZM13.3334 3.99998C12.2134 3.99998 11.3067 4.65331 11.1934 5.48665C10.7667 4.99998 9.37341 3.66665 6.83341 3.66665C3.72008 3.66665 2.33341 5.66665 2.33341 5.66665C2.33341 5.66665 3.72008 7.66665 6.83341 7.66665C9.37341 7.66665 10.7667 6.33331 11.1934 5.84665C11.3067 6.67998 12.2134 7.33331 13.3334 7.33331V3.99998Z" fill="#333333" /> <mask id="mask0_216_32" maskUnits="userSpaceOnUse" x="0" y="1" width="16" height="13"> <path d="M14.0334 11.7066L2.05341 12.3333L2.00008 11.3333L13.9867 10.7066L14.0334 11.7066ZM14.0001 12.9866H2.00008V13.9866H14.0001V12.9866ZM15.3334 8.66665V2.66665C15.3334 1.93331 14.7334 1.33331 14.0001 1.33331H2.00008C1.26675 1.33331 0.666748 1.93331 0.666748 2.66665V8.66665C0.666748 9.39998 1.26675 9.99998 2.00008 9.99998H14.0001C14.7334 9.99998 15.3334 9.39998 15.3334 8.66665ZM14.0001 8.66665H2.00008V2.66665H14.0001V8.66665ZM13.3334 3.99998C12.2134 3.99998 11.3067 4.65331 11.1934 5.48665C10.7667 4.99998 9.37341 3.66665 6.83341 3.66665C3.72008 3.66665 2.33341 5.66665 2.33341 5.66665C2.33341 5.66665 3.72008 7.66665 6.83341 7.66665C9.37341 7.66665 10.7667 6.33331 11.1934 5.84665C11.3067 6.67998 12.2134 7.33331 13.3334 7.33331V3.99998Z" fill="#171B24" /> </mask> <g mask="url(#mask0_216_32)"> <path fillRule="evenodd" clipRule="evenodd" d="M0 0H16V16H0V0Z" fill="#333333" /> </g> </g>),
    (<path d="M2 8.00002H7.33333V6.66669H2V8.00002ZM2 10.6667H7.33333V9.33335H2V10.6667ZM2 13.3334H7.33333V12H2V13.3334ZM8.66667 8.00002H14V6.66669H8.66667V8.00002ZM8.66667 10.6667H14V9.33335H8.66667V10.6667ZM8.66667 13.3334H14V12H8.66667V13.3334ZM2 2.66669V5.33335H14V2.66669H2Z" fill="#333333" />),
    (<path d="M2 9.99998H14V8.66665H2V9.99998ZM2 12.6666H14V11.3333H2V12.6666ZM2 7.33331H14V5.99998H2V7.33331ZM2 3.33331V4.66665H14V3.33331H2Z" fill="#333333" />),
    (<path d="M10.8418 6.92279L8.45273 3.23614C8.40171 3.1617 8.33377 3.10127 8.25485 3.06012C8.17593 3.01898 8.08843 2.99837 8 3.0001C7.82545 3.0001 7.65091 3.07878 7.54727 3.24176L5.15818 6.92279H2.54545C2.24545 6.92279 2 7.17568 2 7.48478C2 7.53536 2.00545 7.58594 2.02182 7.63652L3.40727 12.8462C3.53273 13.3182 3.95273 13.6667 4.45455 13.6667H11.5455C12.0473 13.6667 12.4673 13.3182 12.5982 12.8462L13.9836 7.63652L14 7.48478C14 7.17568 13.7545 6.92279 13.4545 6.92279H10.8418ZM6.36364 6.92279L8 4.45003L9.63636 6.92279H6.36364ZM8 11.4187C7.4 11.4187 6.90909 10.9129 6.90909 10.2947C6.90909 9.67654 7.4 9.17075 8 9.17075C8.6 9.17075 9.09091 9.67654 9.09091 10.2947C9.09091 10.9129 8.6 11.4187 8 11.4187Z" fill="#333333" />),
    (<path d="M4.6665 8.66665C5.77317 8.66665 6.6665 7.77331 6.6665 6.66665C6.6665 5.55998 5.77317 4.66665 4.6665 4.66665C3.55984 4.66665 2.6665 5.55998 2.6665 6.66665C2.6665 7.77331 3.55984 8.66665 4.6665 8.66665ZM12.6665 4.66665H7.33317V9.33331H1.99984V3.33331H0.666504V13.3333H1.99984V11.3333H13.9998V13.3333H15.3332V7.33331C15.3332 5.85998 14.1398 4.66665 12.6665 4.66665Z" fill="#333333" />),
    (<> <path d="M7.89765 4.16114C7.87655 4.09603 7.83679 4.03855 7.78331 3.99585C7.72983 3.95314 7.66498 3.92708 7.59681 3.92091L5.6969 3.74845L4.94605 1.99051C4.91912 1.92746 4.87427 1.87371 4.81705 1.83593C4.75984 1.79815 4.69279 1.77802 4.62423 1.77802C4.55567 1.77802 4.48862 1.79815 4.43141 1.83593C4.3742 1.87371 4.32934 1.92746 4.30241 1.99051L3.55146 3.74845L1.65124 3.92093C1.58306 3.92723 1.51822 3.95339 1.46475 3.99615C1.41128 4.03891 1.37151 4.09641 1.35037 4.16154C1.32923 4.22666 1.32763 4.29655 1.34579 4.36257C1.36395 4.42859 1.40106 4.48784 1.45253 4.53299L2.88868 5.7923L2.46525 7.6574C2.44996 7.72421 2.45464 7.79404 2.4787 7.85822C2.50276 7.9224 2.54515 7.97809 2.6006 8.01838C2.65604 8.05867 2.7221 8.08178 2.79058 8.08484C2.85905 8.08791 2.92691 8.07078 2.98573 8.0356L4.62412 7.05603L6.26213 8.0356C6.32098 8.07074 6.38884 8.08783 6.45731 8.08475C6.52578 8.08168 6.59184 8.05857 6.64729 8.0183C6.70275 7.97803 6.74517 7.92236 6.76929 7.85821C6.7934 7.79405 6.79815 7.72423 6.78295 7.6574L6.35945 5.7923L7.79566 4.53299C7.84717 4.48778 7.88428 4.42846 7.9024 4.36237C7.92052 4.29627 7.91886 4.22632 7.89761 4.16116L7.89765 4.16114Z" fill="#333333" /> <path d="M14.6643 6.49128C14.7017 6.22934 14.6775 5.96229 14.5939 5.71127C14.5102 5.46026 14.3692 5.23218 14.1821 5.04508C13.995 4.85798 13.7669 4.717 13.5159 4.63331C13.2649 4.54961 12.9978 4.52549 12.7359 4.56287H8.32665C8.28752 4.6555 8.22794 4.73807 8.15236 4.8044L6.80844 5.9828L6.96035 6.65186H12.7359C12.8637 6.65186 12.9864 6.70266 13.0768 6.79308C13.1672 6.8835 13.218 7.00613 13.218 7.134C13.218 7.26187 13.1672 7.38451 13.0768 7.47493C12.9864 7.56534 12.8637 7.61614 12.7359 7.61614H7.1793L7.20473 7.7281C7.23365 7.85532 7.22459 7.98824 7.17867 8.11036C7.13276 8.23248 7.05201 8.33844 6.94644 8.4151C6.84087 8.49176 6.71512 8.53574 6.58478 8.5416C6.45444 8.54745 6.32525 8.51492 6.21323 8.44804L4.68128 7.53182L4.37951 7.71226V12.9193C4.37947 13.2603 4.24402 13.5872 4.00295 13.8283C3.76188 14.0694 3.43492 14.2048 3.09399 14.2049H12.7359C12.9978 14.2422 13.2649 14.2181 13.5159 14.1344C13.7669 14.0507 13.995 13.9098 14.1821 13.7227C14.3692 13.5356 14.5102 13.3075 14.5939 13.0565C14.6775 12.8054 14.7017 12.5384 14.6643 12.2764V6.49128ZM9.07657 11.9551C9.02744 11.9622 8.97755 11.9622 8.92843 11.9551H6.90104C6.83285 11.9648 6.76342 11.961 6.6967 11.9439C6.62998 11.9268 6.56729 11.8967 6.5122 11.8553C6.45711 11.814 6.4107 11.7622 6.37563 11.7029C6.34055 11.6437 6.3175 11.5781 6.30777 11.5099C6.30093 11.4607 6.30093 11.4109 6.30777 11.3617V9.97727C6.28819 9.83952 6.32409 9.69962 6.40761 9.58833C6.49112 9.47704 6.61541 9.40346 6.75315 9.38376C6.80221 9.37691 6.85198 9.37691 6.90104 9.38376H8.92845C9.0662 9.36418 9.20609 9.40009 9.31738 9.4836C9.42867 9.56711 9.50224 9.6914 9.52194 9.82913C9.52879 9.87828 9.52879 9.92813 9.52194 9.97727V11.3618C9.54153 11.4995 9.50561 11.6394 9.42209 11.7506C9.33857 11.8619 9.21429 11.9354 9.07657 11.9551M12.7359 12.1157H11.4504C11.3863 12.1173 11.3226 12.1062 11.2629 12.0829C11.2031 12.0597 11.1487 12.0247 11.1026 11.9802C11.0566 11.9356 11.0199 11.8823 10.9946 11.8234C10.9694 11.7645 10.9562 11.7012 10.9558 11.6371C10.9553 11.573 10.9676 11.5095 10.992 11.4502C11.0164 11.391 11.0523 11.3372 11.0977 11.292C11.1432 11.2468 11.1971 11.2111 11.2565 11.187C11.3159 11.1629 11.3794 11.1508 11.4435 11.1516H12.7359C12.862 11.1541 12.9822 11.206 13.0705 11.2961C13.1589 11.3863 13.2083 11.5074 13.2083 11.6336C13.2083 11.7598 13.1589 11.881 13.0705 11.9711C12.9822 12.0612 12.862 12.1131 12.7359 12.1157ZM12.7359 10.1872H11.4504C11.3242 10.1847 11.204 10.1328 11.1157 10.0427C11.0274 9.95256 10.9779 9.83139 10.9779 9.7052C10.9779 9.579 11.0274 9.45784 11.1157 9.36771C11.204 9.27759 11.3242 9.22569 11.4504 9.22316H12.7359C12.862 9.22569 12.9822 9.27759 13.0705 9.36771C13.1589 9.45784 13.2083 9.579 13.2083 9.7052C13.2083 9.83139 13.1589 9.95256 13.0705 10.0427C12.9822 10.1328 12.862 10.1847 12.7359 10.1872Z" fill="#333333" /> <path d="M2.80787 8.54261C2.70771 8.54262 2.60884 8.52007 2.51859 8.47662C2.42834 8.43318 2.34904 8.36997 2.28657 8.29168C2.2241 8.21339 2.18007 8.12203 2.15774 8.02439C2.13542 7.92675 2.13538 7.82534 2.15763 7.72768L2.21237 7.48651C2.0851 7.6064 1.98362 7.75099 1.91416 7.91144C1.84469 8.0719 1.80868 8.24484 1.80835 8.41968V12.4391C1.80851 12.5446 1.82945 12.649 1.86998 12.7464C1.91051 12.8439 1.96983 12.9323 2.04455 13.0068C2.11927 13.0813 2.20794 13.1404 2.30548 13.1806C2.40303 13.2208 2.50754 13.2415 2.61305 13.2413C2.71857 13.2412 2.82302 13.2202 2.92044 13.1797C3.01786 13.1392 3.10634 13.0798 3.18084 13.0051C3.25534 12.9304 3.31438 12.8417 3.35461 12.7442C3.39484 12.6466 3.41547 12.5421 3.41531 12.4366V8.28863L3.14895 8.44805C3.04592 8.50989 2.92803 8.54259 2.80787 8.54265" fill="#333333" /></>),
    (<path fillRule="evenodd" clipRule="evenodd" d="M4.35413 1C5.01751 1 5.666 1.19672 6.21758 1.56527C6.76916 1.93383 7.19907 2.45767 7.45294 3.07056C7.7068 3.68344 7.77323 4.35785 7.64381 5.00848C7.51439 5.65912 7.19494 6.25677 6.72585 6.72585C6.25677 7.19494 5.65912 7.51439 5.00848 7.64381C4.35785 7.77323 3.68344 7.7068 3.07056 7.45294C2.45767 7.19907 1.93383 6.76916 1.56527 6.21758C1.19672 5.666 1 5.01751 1 4.35413C0.999997 3.91366 1.08675 3.4775 1.25531 3.07055C1.42387 2.66361 1.67093 2.29385 1.98239 1.98239C2.29385 1.67093 2.66361 1.42387 3.07055 1.25531C3.4775 1.08675 3.91366 0.999997 4.35413 1ZM9.39022 4.76243C9.55541 4.6677 9.75137 4.64219 9.9353 4.69147C10.1192 4.74076 10.2762 4.86083 10.3719 5.02546L13.3198 10.1313C13.4139 10.2963 13.4389 10.4918 13.3892 10.6752C13.3396 10.8586 13.2194 11.0148 13.0549 11.1098C12.8904 11.2048 12.6949 11.2308 12.5113 11.1821C12.3277 11.1334 12.1708 11.0139 12.075 10.8499L9.12719 5.74411C9.03246 5.57892 9.00695 5.38295 9.05623 5.19902C9.10552 5.01508 9.22559 4.85813 9.39022 4.76243ZM6.04076 9.14967L4.83216 9.84739C4.47898 10.0527 4.22139 10.3894 4.11565 10.784C4.00991 11.1786 4.06461 11.599 4.26781 11.9534C4.47311 12.3066 4.80982 12.5641 5.20442 12.6699C5.59901 12.7756 6.01941 12.7209 6.3738 12.5177L7.5824 11.82L6.04076 9.14967ZM11.7991 6.68063L12.6 8.06789C12.7262 7.93789 12.8066 7.77029 12.8289 7.5905C12.8512 7.41071 12.8142 7.22855 12.7236 7.07165C12.6331 6.91476 12.4938 6.79169 12.3269 6.72113C12.1601 6.65056 11.9747 6.63634 11.7991 6.68063ZM6.44417 9.03178L7.88629 11.5296C9.17234 11.0004 10.4314 10.7184 11.5147 10.6961L8.98026 6.30626C8.41929 7.23328 7.54548 8.18263 6.44417 9.03178ZM7.82765 12.15L9.33314 14.1764C9.37925 14.2373 9.40094 14.3132 9.39395 14.3892C9.38696 14.4652 9.35181 14.5359 9.29538 14.5873L8.92831 14.9204C8.89739 14.9493 8.86062 14.9712 8.82049 14.9847C8.78035 14.9981 8.7378 15.0028 8.6957 14.9984C8.65344 14.9954 8.61233 14.9833 8.57522 14.9629C8.53812 14.9424 8.50592 14.9141 8.48086 14.88L6.85871 12.7093L7.82765 12.15ZM8.86538 12.8622L8.92794 12.8165C9.05625 12.7228 9.06045 12.5331 8.9657 12.4055L8.47092 11.7396C8.35571 11.7822 8.24187 11.8261 8.12939 11.8715L8.86538 12.8622ZM13.824 6.67103L14.7164 6.15581C14.7395 6.14251 14.7598 6.12478 14.7761 6.10363C14.7924 6.08249 14.8044 6.05834 14.8114 6.03256C14.8183 6.00679 14.8201 5.9799 14.8167 5.95342C14.8133 5.92695 14.8047 5.90141 14.7914 5.87826C14.778 5.85512 14.7603 5.83482 14.7392 5.81852C14.718 5.80223 14.6939 5.79026 14.6681 5.7833C14.6423 5.77634 14.6154 5.77452 14.589 5.77796C14.5625 5.78139 14.5369 5.79 14.5138 5.8033L13.6214 6.31852C13.5747 6.34539 13.5405 6.38972 13.5264 6.44177C13.5124 6.49382 13.5196 6.54932 13.5464 6.59607C13.5733 6.64282 13.6176 6.67698 13.6697 6.69103C13.7217 6.70509 13.7773 6.6979 13.824 6.67103ZM13.9129 8.39264C13.8587 8.39264 13.8068 8.37113 13.7685 8.33284C13.7302 8.29455 13.7087 8.24262 13.7087 8.18847C13.7087 8.13433 13.7302 8.0824 13.7685 8.04411C13.8068 8.00582 13.8587 7.98431 13.9129 7.98431H14.9999C15.0267 7.98431 15.0532 7.98959 15.078 7.99985C15.1028 8.01011 15.1253 8.02515 15.1442 8.04411C15.1632 8.06307 15.1782 8.08557 15.1885 8.11034C15.1987 8.13511 15.204 8.16166 15.204 8.18847C15.204 8.21528 15.1987 8.24183 15.1885 8.2666C15.1782 8.29137 15.1632 8.31388 15.1442 8.33284C15.1253 8.3518 15.1028 8.36683 15.078 8.37709C15.0532 8.38735 15.0267 8.39264 14.9999 8.39264H13.9129ZM12.5273 5.58538L13.0708 4.64401C13.0978 4.59727 13.1052 4.54168 13.0913 4.48948C13.0774 4.43728 13.0433 4.39275 12.9966 4.36567C12.9499 4.3386 12.8943 4.33121 12.8421 4.34512C12.7899 4.35903 12.7453 4.3931 12.7183 4.43985L12.1748 5.3812C12.1483 5.42791 12.1414 5.48317 12.1554 5.53498C12.1695 5.58678 12.2035 5.63094 12.2499 5.65784C12.2964 5.68475 12.3516 5.69223 12.4035 5.67866C12.4554 5.66509 12.4999 5.63157 12.5273 5.58538ZM4.35413 1.62162C3.72195 1.62159 3.10932 1.84075 2.62062 2.24178C2.13192 2.6428 1.79739 3.20086 1.67403 3.82089C1.55067 4.44091 1.6461 5.08452 1.94408 5.64207C2.24206 6.19961 2.72414 6.63659 3.30818 6.87854C3.89222 7.12049 4.54209 7.15245 5.14705 6.96897C5.75202 6.78548 6.27464 6.39791 6.62589 5.8723C6.97713 5.34668 7.13525 4.71553 7.07332 4.0864C7.01138 3.45726 6.73322 2.86907 6.28622 2.42203C6.03279 2.16791 5.73163 1.96637 5.40005 1.82901C5.06848 1.69165 4.71303 1.62117 4.35413 1.62162ZM5.99753 2.71072C5.61732 2.33049 5.11703 2.09385 4.58191 2.04113C4.04678 1.98841 3.50993 2.12287 3.06283 2.4216C2.61573 2.72033 2.28605 3.16485 2.12995 3.6794C1.97385 4.19396 2.001 4.74673 2.20676 5.24351C2.41253 5.7403 2.78419 6.15037 3.25841 6.40385C3.73263 6.65733 4.28007 6.73854 4.80745 6.63364C5.33484 6.52874 5.80953 6.24422 6.15066 5.82856C6.49178 5.4129 6.67822 4.89182 6.67822 4.3541C6.67861 4.04884 6.61868 3.74651 6.50187 3.46449C6.38505 3.18246 6.21366 2.9263 5.99753 2.71072ZM3.64577 5.4667C3.7456 5.56087 3.83685 5.63659 3.94706 5.69234C4.01266 5.72572 4.08248 5.75004 4.15461 5.76463L4.15875 5.9359C4.15854 5.96316 4.16381 5.99018 4.17424 6.01537C4.18468 6.04055 4.20007 6.06338 4.2195 6.0825C4.23892 6.10163 4.26199 6.11665 4.28734 6.12669C4.31269 6.13672 4.33979 6.14156 4.36704 6.14092C4.3943 6.14028 4.42114 6.13417 4.44599 6.12296C4.47083 6.11175 4.49317 6.09565 4.51168 6.07564C4.53019 6.05563 4.54449 6.0321 4.55373 6.00645C4.56297 5.98081 4.56697 5.95356 4.56548 5.92634L4.56147 5.76076C4.71322 5.7275 4.85394 5.656 4.97026 5.55304C5.05418 5.48133 5.12156 5.39229 5.16776 5.29204C5.21396 5.19179 5.23788 5.08272 5.23788 4.97234C5.23788 4.86196 5.21396 4.75289 5.16776 4.65264C5.12156 4.5524 5.05418 4.46335 4.97026 4.39165C4.80006 4.24192 4.58081 4.15992 4.35413 4.1612C4.22765 4.16317 4.10485 4.11864 4.00903 4.03606C3.9682 4.00222 3.93534 3.9598 3.91279 3.91181C3.89023 3.86383 3.87854 3.81146 3.87854 3.75843C3.87854 3.70541 3.89023 3.65304 3.91279 3.60505C3.93534 3.55706 3.9682 3.51464 4.00903 3.4808C4.10474 3.39796 4.22755 3.35314 4.35413 3.35486C4.42091 3.35486 4.52349 3.38342 4.62054 3.42853C4.69737 3.46426 4.76241 3.50576 4.78729 3.54356C4.81692 3.58862 4.86324 3.62006 4.91605 3.63097C4.96886 3.64188 5.02384 3.63136 5.06889 3.60173C5.11395 3.5721 5.14539 3.52579 5.1563 3.47298C5.16721 3.42017 5.15669 3.36519 5.12706 3.32013C5.05707 3.21362 4.92934 3.12254 4.79123 3.05834C4.71511 3.02308 4.63576 2.99526 4.55428 2.97528L4.54944 2.77238C4.54664 2.71951 4.52336 2.66981 4.48452 2.63383C4.44568 2.59785 4.39435 2.57842 4.34142 2.57966C4.2885 2.5809 4.23814 2.60272 4.20103 2.64049C4.16393 2.67825 4.143 2.72899 4.14269 2.78193L4.14711 2.97037C3.99521 3.00327 3.8543 3.07461 3.73786 3.17756C3.65394 3.24926 3.58656 3.33831 3.54036 3.43856C3.49416 3.5388 3.47024 3.64787 3.47024 3.75825C3.47024 3.86864 3.49416 3.97771 3.54036 4.07795C3.58656 4.1782 3.65394 4.26724 3.73786 4.33895C3.90808 4.48869 4.12736 4.57068 4.35406 4.56937C4.48053 4.56742 4.60333 4.61194 4.69916 4.69449C4.73999 4.72833 4.77285 4.77075 4.7954 4.81874C4.81796 4.86673 4.82965 4.9191 4.82965 4.97212C4.82965 5.02515 4.81796 5.07752 4.7954 5.1255C4.77285 5.17349 4.73999 5.21591 4.69916 5.24975C4.60333 5.33231 4.48053 5.37683 4.35406 5.37487C4.27688 5.37768 4.20017 5.36174 4.1305 5.32841C4.06413 5.29483 3.99943 5.24006 3.92494 5.16978C3.90545 5.15145 3.88253 5.13714 3.8575 5.12766C3.83248 5.11819 3.80583 5.11373 3.77908 5.11456C3.75233 5.11538 3.72601 5.12147 3.70161 5.13246C3.67722 5.14346 3.65523 5.15915 3.63689 5.17865C3.61856 5.19815 3.60425 5.22106 3.59478 5.24609C3.5853 5.27112 3.58085 5.29776 3.58167 5.32451C3.5825 5.35126 3.58858 5.37758 3.59958 5.40198C3.61057 5.42638 3.62627 5.44837 3.64577 5.4667Z" fill="#333333" />),
  ]

  const icon = iconsPath[payload?.index];
  if (!icon) return null;

  return (
    <svg x={x - 7} y={y} width={width} height={width} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      {icon}
    </svg>
  );
};

export const SerpCustomTooltip = ({ active, payload }) => {
  if (active && payload && payload?.length) {
    return (
      <div className="default-tooltip">
        <p className='tooltip-label'>{payload[0]?.payload?.label.replaceAll('_', ' ')}</p>
        <span className="label-value">{`Total : ${payload[0]?.value}`}</span>
      </div>
    );
  }
  return null;
};

const keysToRemove = ['g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency', 'google_property_id', 'google_account_id', 'google_access_token', 'google_search_token', 'google_token', 'gad_refresh_token', 'google_ads_token', 'meta_access', 'meta_accountid', 'fb_insight_token', 'fb_insight_id', 'fbpage_url', 'insta_acc_id', 'gads_access', 'token_customer_id', 'refresh_token', 'site_property', 'linkedin_page_id', 'backlink_status', 'seo_audit_available', 'demo_account', 'pdf_gen_id'];

export const clearLocalStorageItems = () => {
  keysToRemove.forEach(key => localStorage.removeItem(key));
};

const projectKeysToRemove = ['g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency', 'google_property_id', 'google_account_id', 'google_access_token', 'google_search_token', 'siteProperty', 'google_token', 'gad_refresh_token', 'google_ads_token', 'meta_access', 'meta_accountid']

export const clearProjectStorage = () => {
  projectKeysToRemove.forEach(key => localStorage.removeItem(key));
};

const MainMenuList = ['seo', 'ranking', 'performace', 'analytics', 'plans', 'whatsapp_ai', 'coupon', 'socialmedia', 'crm', 'user_permissions'];

export const menuLocalStorageset = () => {
  localStorage.setItem("menu_active", JSON.stringify(MainMenuList));
};

export function getPreviousRange(startDate, endDate) {
  const start = moment(startDate);
  const end = moment(endDate);

  // current selection no duration (inclusive)
  const diff = end.diff(start, "days") + 1;

  // previous period no end → current startDate na pehla no divas
  const previousEnd = start.clone().subtract(1, "day");

  // previous period no start → duration upar thi calculate
  const previousStart = previousEnd.clone().subtract(diff - 1, "days");

  return {
    preStartDate: previousStart.format("YYYY-MM-DD"),
    preEndDate: previousEnd.format("YYYY-MM-DD"),
  };
}

export const getDateRangeByValue = (value) => {
  const todaydate = moment().endOf("day");
  const today = moment().subtract(1, "days").endOf("day");
  let startDate = moment();
  let endDate = today;
  let preStartDate = null;
  let preEndDate = null;

  switch (value) {
    case "today":
      startDate = moment();
      endDate = todaydate;
      break;
    case "yesterday":
      startDate = moment().subtract(1, "days");
      endDate = moment().subtract(1, "days");
      break;
    case "last_week":
      startDate = moment().subtract(1, "weeks").startOf("isoWeek");
      endDate = moment().subtract(1, "weeks").endOf("isoWeek");
      break;
    case "last_month":
      startDate = moment().subtract(1, "months").startOf("month");
      endDate = moment().subtract(1, "months").endOf("month");
      break;
    case "last_2_days":
      startDate = moment().subtract(2, "days"); // 🛠️ 2 days means 1 day before today
      break;
    case "last_7_days":
      startDate = moment().subtract(7, "days");
      break;
    case "last_14_days":
      startDate = moment().subtract(14, "days");
      break;
    case "last_28_days":
      startDate = moment().subtract(28, "days");
      break;
    case "last_30_days":
      startDate = moment().subtract(30, "days");
      break;
    case "last_60_days":
      startDate = moment().subtract(60, "days");
      break;
    case "last_90_days":
      startDate = moment().subtract(90, "days");
      break;
    case "past_6_months":
      startDate = moment().subtract(6, "months");
      break;
    case "past_12_months":
      startDate = moment().subtract(12, "months");
      break;
    case "3_months":
      startDate = moment().subtract(2, "months").startOf("month");
      endDate = moment().endOf("month");
      break;
    case "6_months":
      startDate = moment().subtract(5, "months").startOf("month");
      endDate = moment().endOf("month");
      break;
    case "12_months":
      startDate = moment().subtract(11, "months").startOf("month");
      endDate = moment().endOf("month");
      break;
    case "custom":
      startDate = null;
      endDate = null;
      preStartDate = null;
      preEndDate = null;
      break;
    default:
      startDate = moment();
      endDate = today;
      break;
  }

  // Call previousRange only if both startDate & endDate exist
  if (startDate && endDate) {
    const previousRange = getPreviousRange(startDate, endDate);
    preStartDate = previousRange.preStartDate;
    preEndDate = previousRange.preEndDate;
  }
  return {
    startDate: startDate ? startDate.startOf("day").format("YYYY-MM-DD") : null,
    endDate: endDate ? endDate.format("YYYY-MM-DD") : null,
    preStartDate,
    preEndDate,
  };
};

export const reportPeriodData = [
  { value: 'today', label: 'Today' },
  { value: "yesterday", label: "Yesterday" },
  { value: "last_week", label: "Last Week" },
  { value: "last_month", label: "Last month" },
  { value: "last_2_days", label: "Last 2 days" },
  { value: "last_7_days", label: "Last 7 days" },
  { value: "last_14_days", label: "Last 14 days" },
  { value: "last_30_days", label: "Last 30 days" },
  { value: "last_60_days", label: "Last 60 days" },
  { value: "last_90_days", label: "Last 90 days" },
  { value: "past_6_months", label: "Last 6 months" },
  { value: "past_12_months", label: "Last 12 months" },
  { value: "custom", label: "Custom" },
]

export const rankingPeriodData = [
  { value: 'today', label: 'Today' },
  { value: "yesterday", label: "Yesterday" },
  { value: "last_week", label: "Last Week" },
  { value: "last_month", label: "Last month" },
  { value: "last_2_days", label: "Last 2 days" },
  { value: "last_7_days", label: "Last 7 days" },
  { value: "last_14_days", label: "Last 14 days" },
  { value: "last_30_days", label: "Last 30 days" },
  { value: "custom", label: "Custom" },
]

export const periodDataList = reportPeriodData?.map(item => {
  const { startDate, endDate, preStartDate, preEndDate } = getDateRangeByValue(item?.value);
  return {
    ...item,
    startDate,
    endDate,
    preStartDate,
    preEndDate
  };
});

export const rankingPeriodDateList = rankingPeriodData?.map(item => {
  const { startDate, endDate } = getDateRangeByValue(item?.value);
  return {
    ...item,
    startDate,
    endDate,
  };
});

export const getGA4ComparisonRange = (currentFrom, currentTo, compareTo) => {
  const from = moment(currentFrom);
  const to = moment(currentTo);

  switch (compareTo) {
    case 'previous_period': {
      const diff = to.diff(from, 'days') + 1;
      const prevTo = from.clone().subtract(1, 'days');
      const prevFrom = prevTo.clone().subtract(diff - 1, 'days');
      return {
        startDate: prevFrom.format('YYYY-MM-DD'),
        endDate: prevTo.format('YYYY-MM-DD'),
      };
    }

    case 'previous_month': {
      const prevFrom = from.clone().subtract(1, 'months');
      const prevTo = to.clone().subtract(1, 'months');
      return {
        startDate: prevFrom.format('YYYY-MM-DD'),
        endDate: prevTo.format('YYYY-MM-DD'),
      };
    }

    case 'previous_year': {
      return {
        startDate: from.clone().subtract(1, 'years').format('YYYY-MM-DD'),
        endDate: to.clone().subtract(1, 'years').format('YYYY-MM-DD'),
      };
    }

    default:
      return {
        startDate: from.format('YYYY-MM-DD'),
        endDate: to.format('YYYY-MM-DD'),
      };
  }
};

export const getDefaultPeriod = () => {
  const startDate = moment().subtract(7, "days").format("YYYY-MM-DD");
  const endDate = moment().subtract(1, "day").format("YYYY-MM-DD");
  return { startDate, endDate };
};

export const defaultsSelectedReportItem = (section, { label, reportData } = {}) => {
  const baseSectionKeys = ["text", "table_contents", "title", "image", "break_page"];
  if (baseSectionKeys.includes(section?.key)) return { ...section };

  const prevItems = section?.items || {};
  const useReportProject = !section.project_id || section.project_id === reportData?.project_id;
  const useReportPeriod = !section.time_period || section.time_period === reportData?.time_period;
  const isDefaultData = section?.defultData === true;

  const isAllKeyword = section?.key === "all_keyword";
  const isGoogleAds = section?.parent_key === "google_ads" && section?.key !== "gads_overview";

  const removePeriodList = ['last_60_days', 'last_90_days', 'past_6_months', 'past_12_months'];
  const periodTime = isAllKeyword ? prevItems.time_period : reportData?.report_period
  const isKeywordPeriod = removePeriodList.includes(periodTime);

  const targetPeriod = isKeywordPeriod ? 'last_30_days' : reportData?.report_period;
  const rankingDate = rankingPeriodDateList?.find(el => el?.value === targetPeriod);

  const period_from = isAllKeyword && isKeywordPeriod ? rankingDate?.startDate : isDefaultData ? prevItems?.period_from : useReportPeriod ? reportData?.report_date_from : section?.report_date_from;
  const period_to = isAllKeyword && isKeywordPeriod ? rankingDate?.endDate : isDefaultData ? prevItems?.period_to : useReportPeriod ? reportData?.report_date_to : section?.report_date_to;

  const compareDate = getGA4ComparisonRange(period_from, period_to, prevItems?.pre_time_period ?? "previous_period");
  return {
    ...section,
    items: {
      ...prevItems,
      title: prevItems?.title ?? label,
      url: prevItems?.url ?? reportData?.url,
      project_id: isDefaultData ? prevItems?.project_id : useReportProject ? reportData?.project_id : section.project_id,
      time_period: isAllKeyword && isKeywordPeriod ? 'last_30_days' : isDefaultData ? prevItems?.time_period : useReportPeriod ? reportData?.report_period : section.report_period,
      period_from: period_from,
      period_to: period_to,
      // ...(['ranking'].includes(section?.parent_key) && {
      //   regions: prevItems?.regions ? prevItems.regions : regionList?.length > 2 ? [regionList[0], regionList[1]] : regionList?.length === 1 && [regionList[0]]
      // }),
      ...(isAllKeyword && {
        view_mode: prevItems?.view_mode ?? "list",
        sort_by: prevItems?.sort_by ? prevItems?.sort_by : "ranking",
        sort_mode: prevItems?.sort_mode ? prevItems?.sort_mode : "asc",
        columns_display: prevItems?.columns_display ? prevItems?.columns_display : [
          { value: "search_volume", label: "Search Vol." },
          { value: 'ranking', label: 'Ranking' },
          { value: "difficulties", label: "Difficulties" },
        ],
      }),
      ...(isGoogleAds && {
        row_limit: prevItems?.row_limit ?? "10",
      }),
      ...(['campaigns', 'gads_overview'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { value: "impressions", label: "Impressions" },
          { value: "clicks", label: "Clicks" },
          { value: "conv", label: "Conversion" },
          { value: "cost", label: "Cost" }
        ]
      }),
      ...(['devices', 'cities', 'keywords'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { value: "impressions", label: "Impressions" },
          { value: "clicks", label: "Clicks" },
          { value: "conversions", label: "Conversion" },
          { value: "cost", label: "Cost" }
        ]
      }),
      ...(['campaigns', 'keywords'].includes(section?.key) && {
        sort_by: prevItems?.sort_by ?? "impressions",
        sort_mode: prevItems?.sort_mode ?? "desc",
        status: prevItems?.status ?? "All"
      }),
      ...(['meta_ads_reports'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { value: 'campaign_name', label: 'Campaign' },
          { value: 'impressions', label: 'Impressions' },
          { value: 'clicks', label: 'Clicks' },
          { value: 'ctr', label: 'CTR' },
          { value: 'cpc', label: 'Avg. CPC' },
        ]
      }),
      ...(['metaads_overview', 'meta_campaigns'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { value: 'impressions', label: 'Impressions' },
          { value: 'clicks', label: 'Clicks' },
          { value: 'ctr', label: 'CTR' },
          { value: 'cpc', label: 'Avg. CPC' },
        ]
      }),
      ...(['meta_devices'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { value: 'impressions', label: 'Impressions' },
          { value: 'clicks', label: 'Clicks' }
        ]
      }),
      ...(['meta_ads_demographics'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : { value: 'impressions', label: 'Impressions' }
      }),
      ...(['meta_campaigns'].includes(section?.key) && {
        sort_by: prevItems?.sort_by ?? "impressions",
        sort_mode: prevItems?.sort_mode ?? "desc",
        row_limit: prevItems?.row_limit ?? "10"
      }),
      ...(['ga4_traffic'].includes(section?.key) && {
        metric: prevItems?.metric ? prevItems?.metric : { value: "sessions", label: "Sessions" },
        show_charts: prevItems?.show_charts ?? true,
        show_table: prevItems?.show_table ?? true,
        compare: prevItems?.compare ?? true,
        pre_period_from: compareDate?.startDate,
        pre_period_to: compareDate?.endDate,
        pre_time_period: prevItems?.pre_time_period ?? "previous_period"
      }),
      ...(['ga4_overview'].includes(section?.key) && {
        metric: prevItems?.metric ? prevItems?.metric : [
          { value: "totalUsers", label: "Total Users" },
          { value: "sessions", label: "Sessions" },
          { value: "bounceRate", label: "Bounce Rate" },
          { value: "totalRevenue", label: "Total Revenue" },
        ]
      }),
      ...(['ga4_pages'].includes(section?.key) && {
        metric: prevItems?.metric ? prevItems?.metric : [
          { value: "screenPageViews", label: "Views" },
          { value: "activeUsers", label: "Active Users" },
          { value: "screenPageViewsPerUser", label: "Views Per User" },
          { value: "conversions", label: "Conversions" },
          { value: "eventCount", label: "Event Count" },
          { value: "totalRevenue", label: "Total Revenue" },
          { value: "averageSessionDuration", label: "Avg. Sess. Time" },
        ],
        compare: prevItems?.compare ?? true,
        pre_period_from: compareDate?.startDate,
        pre_period_to: compareDate?.endDate,
        pre_time_period: prevItems?.pre_time_period ?? "previous_period"
      }),
      ...(['ga4_conversions'].includes(section?.key) && {
        show_charts: prevItems?.show_charts ?? true,
        show_table: prevItems?.show_table ?? true,
        compare: prevItems?.compare ?? true,
        pre_period_from: compareDate?.startDate,
        pre_period_to: compareDate?.endDate,
        pre_time_period: prevItems?.pre_time_period ?? "previous_period",
      }),
      ...(['ga4_audience'].includes(section?.key) && {
        metric: prevItems?.metric ? prevItems?.metric : { value: "sessions", label: "Sessions" },
        show_charts: prevItems?.show_charts ?? true,
        show_table: prevItems?.show_table ?? true,
        compare: prevItems?.compare ?? true,
        pre_period_from: compareDate?.startDate,
        pre_period_to: compareDate?.endDate,
        pre_time_period: prevItems?.pre_time_period ?? "previous_period"
      }),
      ...(['fb_overview'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Total Views', value: 'total_views' },
          { label: 'Impressions', value: 'impressions' },
          { label: 'Content Interactions', value: 'content_interactions' },
          { label: 'Total Post', value: 'total_post' },
        ]
      }),
      ...(['fb_country_cities', 'ig_location_insights', 'li_location'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Top Countries', value: 'top_countries' },
          { label: 'Top Cities', value: 'top_cities' },
        ]
      }),
      ...(['fb_page_engagement'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Page Views', value: 'page_views' },
          { label: 'Engagement', value: 'engagement' },
          { label: 'Reach', value: 'impression' },
          { label: 'Follower', value: 'follower' },
        ]
      }),
      ...(['fb_follow_unfollow'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Follower', value: 'follower' },
          { label: 'UnFollower', value: 'unfollower' }
        ]
      }),
      ...(['fb_impressions'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Organic', value: 'organic_impressions' },
          { label: 'Paid', value: 'paid_impressions' }
        ]
      }),
      ...(['fb_posts'].includes(section?.key) && {
        row_limit: prevItems?.row_limit ?? "10",
      }),
      ...(['ig_overview'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: "Total Reached", value: "reached" },
          { label: "Views", value: "views" },
          { label: "Content Interactions", value: "content_interactions" },
          { label: "Total Post", value: "total_post" }
        ]
      }),
      ...(['li_overview'].includes(section?.key) && {
        tabs: prevItems?.tabs ? prevItems?.tabs : [
          { label: 'Visitors', value: 'visitors' },
          { label: 'Followers', value: 'followers' },
          { label: 'Engagement Rate', value: 'engagement_rate' },
          { label: 'Unique Visitors', value: 'unique_visitors' },
        ]
      }),
      ...(['ig_posts', 'li_posts'].includes(section?.key) && {
        number_row: prevItems?.number_row ?? "10",
      }),
      ...(['li_visitor_metrics'].includes(section?.key) && {
        metrics_tab: prevItems?.metrics_tab ? prevItems?.metrics_tab : 'staff_count_range_data',
      }),
    },
  };
};

export const getOrderedColumns = ({ columns = [], currentItem = {}, staticColumns = [] }) => {
  const visibleFields = currentItem?.tabs?.map(el => el?.value) || [];

  return [
    // Always-visible static columns
    ...columns.filter(col => staticColumns.includes(col.dataField)),

    // Dynamically visible fields sorted by visibleFields order
    ...columns
      .filter(col => !staticColumns.includes(col.dataField) && visibleFields.includes(col.dataField))
      .sort((a, b) => visibleFields.indexOf(a.dataField) - visibleFields.indexOf(b.dataField)),
  ];
};

export const updateSectionToggle = (sections, index, fieldToDelete, isChecked) => {
  return sections?.map((section, i) => {
    if (i !== index) return section;
    const updated = { ...section };
    if (!isChecked && updated.items) {
      delete updated.items[fieldToDelete];
    }
    return updated;
  });
};

export const navigateApiCall = (navigate, customflags = {}, delay = 100) => {
  const currentPath = window.location.pathname;
  // Merge both flag objects, customflags overrides flags if same key exists
  const defaultFlags = { checkplanservices: 1, checkconnectionflag: 1 };
  const finalFlags = { ...defaultFlags, ...customflags };
  const queryString = new URLSearchParams(finalFlags).toString();

  navigate(`${currentPath}?${queryString}`);

  setTimeout(() => {
    navigate(currentPath);
  }, delay);
};

export const useClickOutside = (ref, handler, enabled = true) => {
  useEffect(() => {
    if (!enabled) return;

    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        handler();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, handler, enabled]);
};

export const Skeleton = ({ width = '100%', height = '20px', borderRadius = '4px' }) => {
  return (
    <div className="skeleton" style={{ width, height, borderRadius, }} ></div>
  );
};

export const getHostnameFromProject = (projectDataList, projectId) => {
  const selectProject = projectDataList?.find(el => el?.project_id === projectId);

  let hostname = '';
  if (selectProject?.url) {
    const normalizedUrl = selectProject.url.startsWith('http') ? selectProject.url : `https://${selectProject.url}`;
    hostname = new URL(normalizedUrl).hostname;
  }
  return { selectProject, hostname };
};

export const MaintenanceCard = () => {
  return (
    <div className="text-center">
      <div className="maintenance-card">
        <div className="logo">
          <LogoSvg />
        </div>
        <h1>We're Currently Under Maintenance</h1>
        <p>We're performing some essential updates to improve your experience.<br />Our online tools are temporarily unavailable.</p>
        <div className="contact">
          Please check back soon. For urgent help, contact us at <a href="mailto:support@dmcockpit.com">support@dmcockpit.com</a>
        </div>
      </div>
    </div>
  )
};

export const LoadingMessage = ({ message = 'Fetching your data... It can take a few seconds.', className = '' }) => (
  <div className={`google-loading ${className}`}>
    {message} <Spinner animation="border" variant="secondary" size="sm" />
  </div>
);

export const ReportLoadingMessage = ({ message = <>Please wait while the data is being uploaded. This may <br /> take a couple of minutes.</>, className = '' }) => (
  <div className={`report-page-loading ${className}`}>
    <Spinner animation="border" variant="secondary" size="sm" className="mb-2" />
    {message}
  </div>
);

export const ImagePath = ({ iconName }) => (
  <img src={require(`../assets/images/${iconName}`)} alt="" />
);

export const BreadcrumbList = ({ className = '', pageName, color = '0, 0, 0, 0.9' }) => {
  const { id } = useParams();
  const { userPermissions, role } = useSelector((state) => state?.user);

  return (
    <div className={`breadcrumb ${className ? className : ''}`}>
      <li><Link to={(role !== 'client' || userPermissions?.includes('agency_dashboard')) ? "/projects-dashboard" : window.location.pathname}><HomesIcons /></Link></li>
      <li style={{ "--color": pageName ? '' : color }}><Link to={id ? `/project/${id}/client-dashboard` : '/projects-dashboard'}>Dashboard</Link></li>
      {pageName ? <li className="text-capitalize" style={{ "--color": color }}>{pageName}</li> : ''}
    </div>
  )
};
export const engineIconsList = [
  { value: '1', label: <span><GoogleIcons width={18} />Google</span> },
  { value: '2', label: <span><GoogleMobileIcons width={18} />Google Mobile</span> },
  { value: '3', label: <span><BingIcons width={18} />Bing</span> },
  { value: '4', label: <span><BingMobileIcons width={18} />Bing Mobile</span> }
]

export const getSearchEngineIcon = (engine) => {
  const icons = {
    1: <GoogleIcons width={18} />,
    2: <GoogleMobileIcons width={18} />,
    3: <BingIcons width={18} />,
    4: <BingMobileIcons width={18} />
  };
  return icons[engine] || null;
};

export const SearchEngineList = ({ data = {} }) => {
  return (
    <div className="project-item">
      {getSearchEngineIcon(data?.search_engine)}
      <ReactCountryFlag countryCode={data?.countryCode} svg title={data?.countryCode}
        style={{
          width: "16px",
          height: "16px",
        }}
      />
      <span>{data?.region?.split(',').join(', ')}</span>
    </div>
  )
};

// export const generateSlug = (text = "") =>
//   text?.toLowerCase()?.replace(/[^\w\s-]/g, '-')?.replace(/^-+|-+$/g, '')?.replace(/\s+/g, '-').replace(/-+/g, '-')?.replace(/-$/, "");

export const generateSlug = (text = "") => text?.toLowerCase()?.replace(/[^\w\s-]/g, '')?.replace(/\s+/g, '-')?.replace(/-+/g, '-')

export const errorToast = (error) => {
  const status = error?.response?.status;
  const message = error?.response?.data?.message;

  if (status !== 401) {
    toast.error(message);
  }
};

export const renderDuration = (val) => val ? convertSecondsToMinutes(val) : '0s';

export const renderBounceRate = (val) => {
  if (!val) return '-';
  const percentage = (val * 100).toFixed(1);
  const cleaned = percentage.endsWith('.0') ? percentage.slice(0, -2) : percentage;
  return <>{cleaned}%</>;
};

export const renderFixedValue = (val) => val ? Number(val)?.toFixed(1) : '';

export const renderCell = (val) => val ? formatCash(val) : 0;

export const formatPeriod = (from, to) => `${moment(from).format("DD-MMM YYYY")} - ${moment(to).format("DD-MMM YYYY")}`;

export const PlanFeatureslist = {
  project: 'Projects',
  team: "Team members",
  keywordRange: "Keywords",
  compAnalysis: "Competitive Analysis",
  backlink: "Backlinks per Month",
  websiteAudit: "Website Audit Pages per Month",
  fbInsight: "Facebook",
  instagram: "Instagram",
  linkedIn: "LinkedIn",
  planner: "Social Media Planner",
  googleAds: "Google Ads",
  fbAds: "Facebook Ads",
  youtube: "Youtube",
};

export const htmlDataTag = (htmlString = "") => {
  if (!htmlString) return "";
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");
  doc.querySelectorAll("table").forEach((table) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("table-responsive");
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });
  return doc.body.innerHTML;
};

export const formatLabel = (label = "") => label?.replaceAll('_', ' ');

export const cleanHTML = (html) => {
  return html
    .replace(/<[^>]*>/g, "")   // remove tags
    .replace(/&nbsp;/g, " ")   // remove non-breaking spaces
    .trim();                   // final trim
};

export const Mandatory = () => {
  return <span className="text-danger">*</span>
};

export const getShortName = (fullName = "") => {
  if (!fullName) return "";
  const words = fullName.trim().split(" ");

  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
};

export const handleScrollSection = (targetId) => {
  if (!targetId) return;
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

export const ImageFileUpload = ({ file, setFile, inputId, onRemove, className = "" }) => {
  // Helper to resolve preview source
  const getPreviewSrc = () => {
    if (!file) return AvatarImg;

    // Case 1: FileList or Array of File objects
    if (file instanceof FileList || Array.isArray(file)) {
      return file.length > 0 ? URL.createObjectURL(file[0]) : AvatarImg;
    }

    // Case 2: Already a string URL
    if (typeof file === "string") {
      return file;
    }

    return AvatarImg;
  };

  return (
    <div className={`attachment-input company-logo-block ${className}`}>
      <div className="attachment-icon">
        <img className="profile-user-img" src={getPreviewSrc()} alt="preview" />
      </div>

      {file ? (
        <button type="button" className="form-label" onClick={onRemove}>
          <i className="ri-close-fill"></i>
        </button>
      ) : (
        <label htmlFor={inputId} className="form-label mb-0">
          <i className="ri-pencil-fill"></i>
        </label>
      )}

      <input
        className="form-control"
        id={inputId}
        type="file"
        name="attachment"
        accept="image/*"
        onChange={(e) => setFile(e.target.files)}
        hidden
      />
    </div>
  );
};


export const safeBtoa = (str) => {
  return window.btoa(unescape(encodeURIComponent(str || '')));
};

export const safeAtob = (str) => {
  return decodeURIComponent(escape(window.atob(str || '')));
};

export const normalizeText = (str = '') => str?.replace(/[\u200B-\u200D\uFEFF]/g, '')?.toLowerCase()?.trim();

export const AddHttpsURLMissing = (url) => {
  if (!url) return "";

  let formattedUrl = url.trim();

  // If starts with http:// or https://, keep it
  if (/^https?:\/\//i.test(formattedUrl)) {
    return formattedUrl;
  }

  // Otherwise, prepend https://
  return `https://${formattedUrl}`;
};

export const CommonSearchBar = ({ searchProps, placeholder = "Search", className }) => {
  const { SearchBar } = Search;
  return (
    <div className={`searchbar-block search-with-icon ${className ? className : ''}`}>
      <SearchBar placeholder={placeholder} {...searchProps} />
      <button type="button" onClick={searchProps?.onClear} style={{ opacity: searchProps?.searchText?.length > 0 ? 1 : 0 }} className="search-clear-btn" >
        <i className="ri-close-line"></i>
      </button>
    </div>
  );
};


export const CLIENT_ID = "340559761784-idud04vfn4vuusm54jgoj5c2b8fr8m1t.apps.googleusercontent.com";
export const API_KEY = "AIzaSyCargC1PgJsMnOAagJvZySD8QHEJjSWgwk";
export const SHEET_ID = "194fNMQ0GgltC9xJGyNVM_M1sCzSMV0cjS-P_hBvUeuk";
export const SCOPES = "https://www.googleapis.com/auth/spreadsheets";

export const GetConnectedProject = (projects) => {
  if (!projects?.length) return null;

  const connected = projects.filter(p => p?.project_con_token);
  return connected.length > 0 ? connected[0] : projects[0];
}