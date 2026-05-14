import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { errorToast, isArrayValid, modifyExportAllMainTableData } from '../../helper';
import { DownloadIcon } from '../icons/icons';
import ExportModal from '../export-modal';
import { url as globalurl } from '../../global';
import { useParams } from 'react-router-dom';
import { useSelector } from "react-redux";

const ExportAllTableData = ({ exceldata, csvdata }) => {
  let { id } = useParams();
  const [auditList, setAuditList] = useState([]);
  const [showExport, setShowExport] = useState(false);
  const [filetype, setFiletype] = useState(null);
  const { user } = useSelector((state) => state);
  const { userPermissions } = useSelector((state) => state?.user);
  const handleClose = () => {
    setShowExport(false);
    setFiletype(null);
    setAuditList([]);
  }
  const handleShow = () => setShowExport(true);

  useEffect(() => {
    if (showExport) {
      setAuditList([]);
      if (filetype === 'excel') {
        const dataList = [];
        const addData = (title, data, updatedDate) => {
          if (data) {
            const formattedData = isArrayValid(data)?.map((item) => (typeof item === 'string' ? { url: item } : item));
            dataList.push({ title, data: formattedData, updated_date: updatedDate });
          }
        };
        const orphanList = isArrayValid(exceldata?.sitemapData?.orphan_url_notice_json)?.map(item => ({
          url: item,
        }));

        const dataMappings = [
          {
            data: exceldata?.titleData,
            fields: [
              { key: 'title_miss_error_json', title: "Missing Meta Title" },
              { key: 'title_dup_error_json', title: "Duplicate Meta Title" },
              { key: 'title_over_sixty_char_war_json', title: "Meta Title Over 60 Characters" },
              { key: 'title_below_thirty_char_war_json', title: "Meta Title Below 30 Characters" },
              { key: 'title_same_h1_war_json', title: "Meta Title Same As H1" },
              { key: 'title_pass_json', title: "Meta Title Same As H1" },
            ],
          },
          {
            data: exceldata?.descriptionData,
            fields: [
              { key: 'desc_miss_error_json', title: "Missing Meta Description" },
              { key: 'desc_dup_error_json', title: "Duplicate Meta Description" },
              { key: 'desc_below_seventy_char_war_json', title: "Meta Description Over 70 Characters" },
              { key: 'desc_over_one_fifty_five_char_war_json', title: "Meta Description Below 155 Characters" },
              { key: 'irrelevant_desc_sug_json', title: "Irrelevant Desc" },
            ],
          },
          {
            data: exceldata?.hTagsData,
            fields: [
              { key: 'h1_miss_error_json', title: "H1 Tag Missing" },
              { key: 'h1_dup_error_json', title: "H1 Tag Duplicate" },
              { key: 'h1_multi_error_json', title: "Multiple H1 Tag" },
              { key: 'h1_char_over_war_json', title: "H1 Tag Over 70 Characters" },
              { key: 'h1_identical_sug_json', title: "Identical Title and H1 tags" },
            ],
          },
          {
            data: exceldata?.imagesData,
            fields: [
              { key: 'img_broken_error_json', title: "Broken Image" },
              { key: 'img_five_xx_error_json', title: "5xx images" },
              { key: 'img_alt_miss_error_json', title: "Missing images Alt text" },
              { key: 'img_large_size_war_json', title: "Large image size" },
              { key: 'img_alt_long_char_war_json', title: "Long images Alt Text" },
              { key: 'img_title_miss_war_json', title: "Missing Image Title" },
            ],
          },
          {
            data: exceldata?.intLinksData,
            fields: [
              { key: 'broken_int_link_error_json', title: "Broken internal links" },
              { key: 'int_link_only_one_sug_json', title: "Pages with only one internal links" },
              { key: 'int_link_no_text_sug_json', title: "Links with no anchor text" },
              { key: 'int_link_non_desc_text_sug_json', title: "Links with non-descriptive anchor text" },
              { key: 'int_link_outgoing_sug_json', title: "Nofollow attributes in outgoing internal links" },
              { key: 'int_link_no_inbound_notice_json', title: "No inbound links" },
            ],
          },
          {
            data: exceldata?.extLinksData,
            fields: [
              { key: 'broken_ext_link_error_json', title: "Broken external links" },
              { key: 'ext_link_miss_text_war_json', title: "External links missing anchor" },
              { key: 'ext_link_nofollow_sug_json', title: "Nofollow external link" },
            ],
          },
          {
            data: exceldata?.cssData,
            fields: [
              { key: 'css_to_big_war_json', title: "CSS Too Big" },
              { key: 'css_not_cachable_war_json', title: "CSS not cached" },
              { key: 'css_not_minified_war_json', title: "CSS not minified" },
            ],
          },
          {
            data: exceldata?.lordTimeData,
            fields: [
              { key: 'load_time_error_json', title: "Slow load speed" },
            ],
          },
          {
            data: exceldata?.wordContentData,
            fields: [
              { key: 'lorem_ipsum_error_json', title: "Lorem Ipsum Placeholder Content" },
              { key: 'grammar_error_json', title: "Grammer Issue Content" },
              { key: 'dup_content_war_json', title: "Duplicate Content" },
              { key: 'title_consistency_notice_json', title: "Consistency Content" },
              { key: 'low_content_notice_json', title: "Low Content Pages" },
              { key: 'readability_score_notice_json', title: "Readability Score Content" },
              { key: 'desc_consistency_notice_json', title: "Consistency Content" },
            ],
          },
          {
            data: exceldata?.scriptData,
            fields: [
              { key: 'script_not_minified_war_json', title: "Javascript not minified" },
              { key: 'script_is_broken_war_json', title: "broken internal javascript files" },
              { key: 'script_not_cachable_war_json', title: "Javascript not cached" },
            ],
          },
          {
            data: exceldata?.statusData,
            fields: [
              { key: 'status_two_xx_pass_json', title: "2xx Status" },
              { key: 'status_three_xx_war_json', title: "3xx Status" },
              { key: 'status_fore_xx_error_json', title: "4xx Status" },
              { key: 'status_five_xx_error_json', title: "5xx Status" },
              { key: 'canonical_fore_xx_error_json', title: "Canonical 4xx Status" },
              { key: 'canonical_five_xx_error_json', title: "Canonical 5xx Status" },
              { key: 'canonical_miss_error_json', title: "Canonical Missing Status" },
            ],
          },
          {
            data: exceldata?.directiveData,
            fields: [
              { key: 'dir_miss_error_json', title: "dir Missing" },
              { key: 'dir_outside_error_json', title: "dir Outside" },
              { key: 'dir_noarchive_sug_json', title: "dir NoArchive" },
              { key: 'dir_noindex_sug_json', title: "dir NoIndex" },
              { key: 'dir_nofollow_sug_json', title: "dir NoFollow" },
              { key: 'dir_nosnippet_sug_json', title: "dir NoSnippet" },
              { key: 'dir_noopd_sug_json', title: "dir NoODP" },
              { key: 'dir_noydir_sug_json', title: "dir NoYDIR" },
              { key: 'dir_noimage_sug_json', title: "dir NoImage" },
              { key: 'dir_notranslate_sug_json', title: "dir NoTranslate" },
            ],
          },
          {
            data: exceldata?.usabilityData,
            fields: [
              { key: 'usability_favicon_miss_sug_json', title: "Usability Favicon Missing" },
              { key: 'usability_twitter_card_miss_sug_json', title: "Usability Twitter Card Missing" },
              { key: 'usability_og_tags_miss_sug_json', title: "Usability OG Tags Missing" },
            ],
          },
          {
            data: exceldata?.crawlabilityData,
            fields: [
              { key: 'url_long_error_json', title: "(Good) All good" },
              { key: 'blocked_by_robots_txt', title: " crawlability Blocked By Robots.txt" },
              { key: 'noindex_notice_json', title: "crawlability Blocked by Meta robots" },
            ],
          },
          {
            data: { url_long_error_json: orphanList, updated_at: exceldata?.sitemapData?.updated_at },
            fields: [
              { key: 'url_long_error_json', title: "Orphan URLs" },
            ],
          },
          {
            data: exceldata?.redirectData,
            fields: [
              { key: 'redirect_chain_error_json ', title: "Redirect Chain" },
              { key: 'redirect_loop_error_json', title: "Redirect Loop" },
              { key: 'redirect_for_five_xx_error_json', title: "Redirect to 4xx and 5xx" },
              { key: 'meta_refresh_redirect_error_json', title: "Meta refresh redirect" },
            ],
          },
          {
            data: exceldata?.coreWebData,
            fields: [
              { key: 'redirect_chain_error_json ', title: "Redirect Chain" },
              { key: 'redirect_loop_error_json', title: "Redirect Loop" },
              { key: 'redirect_for_five_xx_error_json', title: "Redirect to 4xx and 5xx" },
              { key: 'meta_refresh_redirect_error_json', title: "Meta refresh redirect" },
            ],
          },
        ];

        dataMappings.forEach(({ data, fields }) => {
          const updatedDate = data?.updated_at || "-";
          fields.forEach(({ key, title }) => {
            addData(title, data?.[key], updatedDate);
          });
        });

        if (exceldata?.securityData) {
          const tableData = exceldata?.securityData
          if (tableData?.ssl_cert_expires) {
            dataList.push({ title: "SSL Certificate Expires", security_key: moment(tableData?.ssl_cert_expires).format("DD MMM YYYY (hh:mm)"), data: [], updated_date: tableData?.updated_at, date: tableData?.updated_at });
          }
          if (tableData?.ssl_validation) {
            dataList.push({ title: "SSL Validation", security_key: tableData?.ssl_validation, data: [], updated_date: tableData?.updated_at, date: tableData?.updated_at });
          }
        }

        const processedData = { titleData: [], descriptionData: [], hTagsData: [], imagesData: [], intLinksData: [], extLinksData: [], cssData: [], lordTimeData: [], wordContentData: [], scriptData: [], statusData: [], directiveData: [], usabilityData: [], securityData: [], crawlabilityData: [], sitemapData: [], redirectData: [] };

        dataList?.length > 0 && dataList.forEach(({ title, security_key, data, updated_date }) => {
          if (isArrayValid(data)) {
            const obj = {
              updated_date,
              meta_title: title,
              security_key: security_key ? security_key : "-",
              items: data,
            };
            if (title.toLowerCase().includes("title")) {
              processedData.titleData.push(obj);
            } else if (title.toLowerCase().includes("description")) {
              processedData.descriptionData.push(obj);
            } else if (title.toLowerCase().includes("h1")) {
              processedData.hTagsData.push(obj);
            } else if (title.toLowerCase().includes("image")) {
              processedData.imagesData.push(obj);
            } else if (title.toLowerCase().includes("links")) {
              processedData.intLinksData.push(obj);
            } else if (title.toLowerCase().includes("external")) {
              processedData.extLinksData.push(obj);
            } else if (title.toLowerCase().includes("css")) {
              processedData.cssData.push(obj);
            } else if (title.toLowerCase().includes("load")) {
              processedData.lordTimeData.push(obj);
            } else if (title.toLowerCase().includes("content") || title.toLowerCase().includes("consistency")) {
              processedData.wordContentData.push(obj);
            } else if (title.toLowerCase().includes("javascript")) {
              processedData.scriptData.push(obj);
            } else if (title.toLowerCase().includes("status")) {
              processedData.statusData.push(obj);
            } else if (title.toLowerCase().includes("dir")) {
              processedData.directiveData.push(obj);
            } else if (title.toLowerCase().includes("usability")) {
              processedData.usabilityData.push(obj);
            } else if (title.toLowerCase().includes("ssl")) {
              processedData.securityData.push(obj);
            } else if (title.toLowerCase().includes("crawlability")) {
              processedData.crawlabilityData.push(obj);
            } else if (title.toLowerCase().includes("orphan")) {
              processedData.sitemapData.push(obj);
            } else if (title.toLowerCase().includes("redirect")) {
              processedData.redirectData.push(obj);
            }
          }
        });

        setAuditList({
          title_list: modifyExportAllMainTableData(processedData.titleData, 'excel'),
          desc_list: modifyExportAllMainTableData(processedData.descriptionData, 'excel'),
          h1_list: modifyExportAllMainTableData(processedData.hTagsData, 'excel'),
          img_list: modifyExportAllMainTableData(processedData.imagesData, 'excel'),
          intlink_list: modifyExportAllMainTableData(processedData.intLinksData, 'excel'),
          extlinks_list: modifyExportAllMainTableData(processedData.extLinksData, 'excel'),
          css_list: modifyExportAllMainTableData(processedData.cssData, 'excel'),
          lordTime_list: modifyExportAllMainTableData(processedData.lordTimeData, 'excel'),
          wordContent_list: modifyExportAllMainTableData(processedData.wordContentData, 'excel'),
          script_list: modifyExportAllMainTableData(processedData.scriptData, 'excel'),
          status_list: modifyExportAllMainTableData(processedData.statusData, 'excel'),
          directive_list: modifyExportAllMainTableData(processedData.directiveData, 'excel'),
          usability_list: modifyExportAllMainTableData(processedData.usabilityData, 'excel'),
          security_list: modifyExportAllMainTableData(processedData.securityData, 'excel'),
          crawlability_list: modifyExportAllMainTableData(processedData.crawlabilityData, 'excel'),
          sitemap_list: modifyExportAllMainTableData(processedData.sitemapData, 'excel'),
          redirect_list: modifyExportAllMainTableData(processedData.redirectData, 'excel'),
        });
      } else if (Object.keys(csvdata)?.length > 0 ? csvdata : '') {
        setAuditList([]);
        const dataList = [];
        if (csvdata) {
          dataList.push({ title: "Website Security", data: [], updated_date: '' });
        }
        if (csvdata?.ssl_cert_expires) {
          dataList.push({ title: "SSL Certificate Expires", security_key: moment(csvdata?.ssl_cert_expires).format("DD MMM YYYY (hh:mm)"), data: [], updated_date: csvdata?.updated_at, date: csvdata?.updated_at });
        }
        if (csvdata?.ssl_validation) {
          dataList.push({ title: "SSL Validation", security_key: csvdata?.ssl_validation, data: [], updated_date: csvdata?.updated_at, date: csvdata?.updated_at });
        }
        if (csvdata?.ssl_cert_issuer) {
          dataList.push({ title: "SSL Certificate issuer", security_key: csvdata?.ssl_cert_issuer, data: [], updated_date: csvdata?.updated_at, date: csvdata?.updated_at });
        }
        if (csvdata?.title_miss_error_json) {
          const arrList = isArrayValid(csvdata?.title_miss_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Missing Meta Title", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_dup_error_json) {
          dataList.push({ title: "Duplicate Meta Title", data: csvdata?.title_dup_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_over_sixty_char_war_json) {
          dataList.push({ title: "Meta Title Over 60 Characters", data: csvdata?.title_over_sixty_char_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_same_h1_war_json) {
          dataList.push({ title: "Meta Title Same As H1", data: csvdata?.title_same_h1_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_below_thirty_char_war_json) {
          dataList.push({ title: "Meta Title Below 30 Characters", data: csvdata?.title_below_thirty_char_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.h1_miss_error_json) {
          dataList.push({ title: "H1 Tag Missing", data: csvdata?.h1_miss_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.h1_dup_error_json) {
          dataList.push({ title: "H1 Tag Duplicate", data: csvdata?.h1_dup_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.h1_multi_error_json) {
          dataList.push({ title: "Multiple H1 Tag", data: csvdata?.h1_multi_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.h1_char_over_war_json) {
          dataList.push({ title: "H1 Tag Over 70 Characters", data: csvdata?.h1_char_over_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.h1_identical_sug_json) {
          dataList.push({ title: "Identical Title and H1 tags", data: csvdata?.h1_identical_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.irrelevant_title_sug_json) {
          dataList.push({ title: "Irrelevant title", data: csvdata?.irrelevant_title_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_pass_json) {
          dataList.push({ title: "Passed", data: csvdata?.title_pass_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.desc_miss_error_json) {
          const arrList = isArrayValid(csvdata?.desc_miss_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Missing Meta Description", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.desc_dup_error_json) {
          dataList.push({ title: "Duplicate Meta Description", data: csvdata?.desc_dup_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.desc_below_seventy_char_war_json) {
          dataList.push({ title: "Meta Description Over 70 Characters", data: csvdata?.desc_below_seventy_char_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.desc_over_one_fifty_five_char_war_json) {
          dataList.push({ title: "Meta Description Below 155 Characters", data: csvdata?.desc_over_one_fifty_five_char_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.irrelevant_desc_sug_json) {
          dataList.push({ title: "Irrelevant Desc", data: csvdata?.irrelevant_desc_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.broken_int_link_error_json) {
          dataList.push({ title: "Broken internal links", data: csvdata?.broken_int_link_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_only_one_sug_json) {
          dataList.push({ title: "Pages with only one internal link", data: csvdata?.int_link_only_one_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_no_text_sug_json) {
          dataList.push({ title: "Links with no anchor text", data: csvdata?.int_link_no_text_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_non_desc_text_sug_json) {
          const arrList = isArrayValid(csvdata?.int_link_non_desc_text_sug_json)?.map(item => ({
            text: item?.intNonDesText,
            ...item
          }));
          dataList.push({ title: "Links with non-descriptive anchor text", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_outgoing_sug_json) {
          dataList.push({ title: "Nofollow attributes in outgoing internal links", data: csvdata?.int_link_outgoing_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_no_inbound_notice_json) {
          const arrList = isArrayValid(csvdata?.int_link_no_inbound_notice_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "No Inbound Links", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.broken_ext_link_error_count) {
          dataList.push({ title: "Broken external links", data: csvdata?.broken_ext_link_error_count, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ext_link_miss_text_war_json) {
          dataList.push({ title: "External links missing anchor", data: csvdata?.ext_link_miss_text_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ext_link_nofollow_sug_json) {
          dataList.push({ title: "Nofollow external link", data: csvdata?.ext_link_nofollow_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_broken_error_json) {
          dataList.push({ title: "Broken Image", data: csvdata?.img_broken_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_five_xx_error_json) {
          dataList.push({ title: "5xx images", data: csvdata?.img_five_xx_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_alt_miss_error_json) {
          dataList.push({ title: "Missing Alt text", data: csvdata?.img_alt_miss_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_large_size_war_json) {
          dataList.push({ title: "Large image size", data: csvdata?.img_large_size_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_alt_long_char_war_json) {
          dataList.push({ title: "Long Alt Text", data: csvdata?.img_alt_long_char_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.img_title_miss_war_json) {
          dataList.push({ title: "Missing Image Title", data: csvdata?.img_title_miss_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.broken_int_link_error_json) {
          dataList.push({ title: "Broken internal links", data: csvdata?.broken_int_link_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_only_one_sug_json) {
          dataList.push({ title: "Pages with only one internal link", data: csvdata?.int_link_only_one_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_no_text_sug_json) {
          dataList.push({ title: "Links with no anchor text", data: csvdata?.int_link_no_text_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_non_desc_text_sug_json) {
          dataList.push({ title: "Links with non-descriptive anchor text", data: csvdata?.int_link_non_desc_text_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.int_link_outgoing_sug_json) {
          dataList.push({ title: "Nofollow attributes in outgoing internal links", data: csvdata?.int_link_outgoing_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.css_to_big_war_json) {
          dataList.push({ title: "CSS Too Big", data: csvdata?.css_to_big_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.css_not_cachable_war_json) {
          dataList.push({ title: "CSS not cached", data: csvdata?.css_not_cachable_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.css_not_minified_war_json) {
          dataList.push({ title: "CSS not minified", data: csvdata?.css_not_minified_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.script_not_minified_war_json) {
          dataList.push({ title: "Javascript not minified", data: csvdata?.script_not_minified_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.script_is_broken_war_json) {
          dataList.push({ title: "broken internal javascript files", data: csvdata?.script_is_broken_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.script_not_cachable_war_json) {
          dataList.push({ title: "Javascript not cached", data: csvdata?.script_not_cachable_war_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.load_time_error_json) {
          dataList.push({ title: "Slow load speed", data: csvdata?.load_time_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.word_error_json) {
          dataList.push({ title: "Low Word Count", data: csvdata?.word_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noarchive_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noarchive_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoArchive", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noindex_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noindex_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoIndex", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_nofollow_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_nofollow_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoFollow", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_nosnippet_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_nosnippet_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoSnippet", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noopd_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noopd_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoODP", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noydir_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noydir_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoYDIR", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_noimage_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_noimage_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoImage", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_notranslate_sug_json) {
          const arrList = isArrayValid(csvdata?.dir_notranslate_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoTranslate", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_miss_error_json) {
          const arrList = isArrayValid(csvdata?.dir_miss_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "NoTranslate", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dir_outside_error_json) {
          const arrList = isArrayValid(csvdata?.dir_outside_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Outside", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.status_two_xx_pass_json) {
          var finalArr = [];
          for (const item of csvdata?.status_two_xx_pass_json) {
            if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
              for (const sub of item?.ref_pages) {
                var obj2 = {
                  "url": item?.url || "-",
                  "status_code": item?.status_code || "-",
                  "ref_url": sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "2xx", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.status_three_xx_war_json) {
          var finalArr = [];
          for (const item of csvdata?.status_three_xx_war_json) {
            if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
              for (const sub of item?.ref_pages) {
                var obj2 = {
                  "url": item?.url || "-",
                  "status_code": item?.status_code || "-",
                  "ref_url": sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "3xx", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.status_fore_xx_error_json) {
          var finalArr = [];
          for (const item of csvdata?.status_fore_xx_error_json) {
            if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
              for (const sub of item?.ref_pages) {
                var obj2 = {
                  "url": item?.url || "-",
                  "status_code": item?.status_code || "-",
                  "ref_url": sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "4xx", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.status_five_xx_error_json) {
          var finalArr = [];
          for (const item of csvdata?.status_five_xx_error_json) {
            if (item?.ref_pages && Array.isArray(item?.ref_pages) && item?.ref_pages?.length > 0) {
              for (const sub of item?.ref_pages) {
                var obj2 = {
                  "url": item?.url || "-",
                  "status_code": item?.status_code || "-",
                  "ref_url": sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "5xx", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.canonical_fore_xx_error_json) {
          const arrList = isArrayValid(csvdata?.canonical_fore_xx_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Canonical 4xx", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.canonical_five_xx_error_json) {
          const arrList = isArrayValid(csvdata?.canonical_five_xx_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Canonical 5xx", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.canonical_miss_error_json) {
          const arrList = isArrayValid(csvdata?.canonical_miss_error_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Canonical Missing", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.usability_favicon_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_favicon_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Favicon Missing", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.usability_twitter_card_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_twitter_card_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Twitter Card Missing", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.usability_og_tags_miss_sug_json) {
          const arrList = isArrayValid(csvdata?.usability_og_tags_miss_sug_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "OG Tags Missing", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.lorem_ipsum_error_json) {
          dataList.push({ title: "Lorem Ipsum Placeholder", data: csvdata?.lorem_ipsum_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.grammar_error_json) {
          dataList.push({ title: "Grammer Issue", data: csvdata?.grammar_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.dup_content_war_json) {
          var finalArr = [];
          for (const item of csvdata?.dup_content_war_json) {
            if (item?.reference && Array.isArray(item?.reference) && item?.reference?.length > 0) {
              for (const sub of item?.reference) {
                var obj2 = {
                  "url": item?.url || "-",
                  "ref_url": sub?.url || "-",
                  "similarity": sub?.similarity || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "Duplicate Content", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.desc_consistency_notice_json) {
          dataList.push({ title: "Title Consistency Content", data: csvdata?.desc_consistency_notice_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.low_content_notice_json) {
          dataList.push({ title: "Low Content Pages", data: csvdata?.low_content_notice_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.readability_score_notice_json) {
          dataList.push({ title: "Readability Score", data: csvdata?.readability_score_notice_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.title_consistency_notice_json) {
          dataList.push({ title: "Description Consistency Content", data: csvdata?.title_consistency_notice_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.lcp_done_json || csvdata?.lcp_sug_json || csvdata?.lcp_error_json) {
          dataList.push({ title: "Largest Contentful Paint (LCP)", data: [], updated_date: csvdata?.updated_at });
        }
        if (csvdata?.lcp_done_json) {
          dataList.push({ title: "(Good) All good", data: csvdata?.lcp_done_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.lcp_sug_json) {
          dataList.push({ title: "Need Improvement", data: csvdata?.lcp_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.lcp_error_json) {
          dataList.push({ title: "Poor", data: csvdata?.lcp_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.cls_done_json || csvdata?.cls_sug_json || csvdata?.cls_error_json) {
          dataList.push({ title: "Largest Contentful Paint (LCP)", data: [], updated_date: csvdata?.updated_at });
        }
        if (csvdata?.cls_done_json) {
          dataList.push({ title: "Good", data: csvdata?.cls_done_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.cls_sug_json) {
          dataList.push({ title: "Need Improvement", data: csvdata?.cls_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.cls_error_json) {
          dataList.push({ title: "Poor", data: csvdata?.cls_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.fid_done_json || csvdata?.fid_sug_json || csvdata?.fid_error_json) {
          dataList.push({ title: "Largest Contentful Paint (LCP)", data: [], updated_date: csvdata?.updated_at });
        }
        if (csvdata?.fid_done_json) {
          dataList.push({ title: "Good", data: csvdata?.fid_done_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.fid_sug_json) {
          dataList.push({ title: "Need Improvement", data: csvdata?.fid_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.fid_error_json) {
          dataList.push({ title: "Poor", data: csvdata?.fid_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ttfb_done_json || csvdata?.ttfb_sug_json || csvdata?.ttfb_error_json) {
          dataList.push({ title: "Largest Contentful Paint (LCP)", data: [], updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ttfb_done_json) {
          dataList.push({ title: "Good", data: csvdata?.ttfb_done_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ttfb_sug_json) {
          dataList.push({ title: "Need Improvement", data: csvdata?.ttfb_sug_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.ttfb_error_json) {
          dataList.push({ title: "Poor", data: csvdata?.ttfb_error_json, updated_date: csvdata?.updated_at });
        }

        dataList.push({ title: "Robots.txt file not found", data: [], robots_txt: csvdata?.is_robots_txt, updated_date: csvdata?.updated_at, date: csvdata?.updated_at });
        if (csvdata?.url_long_error_json) {
          dataList.push({ title: "URL too long", data: csvdata?.url_long_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.blocked_by_robots_txt) {
          const arrList = isArrayValid(csvdata?.blocked_by_robots_txt)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Blocked By Robots.txt", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.noindex_notice_json) {
          const arrList = isArrayValid(csvdata?.noindex_notice_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Blocked by Meta robots", data: arrList, updated_date: csvdata?.updated_at });
        }

        dataList.push({ title: "XML sitemap missing", data: [], robots_txt: csvdata?.is_sitemap, updated_date: csvdata?.updated_at, date: csvdata?.updated_at });
        if (csvdata?.orphan_url_notice_json) {
          const arrList = isArrayValid(csvdata?.orphan_url_notice_json)?.map(item => ({
            url: item,
          }));
          dataList.push({ title: "Orphan URLs", data: arrList, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.redirect_chain_error_json) {
          var finalArr = [];
          for (const item of csvdata?.redirect_chain_error_json) {
            if (item?.redirect_urls && Array.isArray(item?.redirect_urls) && item?.redirect_urls?.length > 0) {
              for (const sub of item?.redirect_urls) {
                var obj2 = {
                  url: item?.url || "-",
                  ref_url: sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "Redirect Chain", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.redirect_loop_error_json) {
          var finalArr = [];
          for (const item of csvdata?.redirect_loop_error_json) {
            if (item?.redirect_urls && Array.isArray(item?.redirect_urls) && item?.redirect_urls?.length > 0) {
              for (const sub of item?.redirect_urls) {
                var obj2 = {
                  url: item?.url || "-",
                  ref_url: sub || "-",
                };
                finalArr.push(obj2);
              }
            }
          }
          dataList.push({ title: "Redirect Loop", data: finalArr, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.redirect_for_five_xx_error_json) {
          dataList.push({ title: "Redirect to 4xx and 5xx", data: csvdata?.redirect_for_five_xx_error_json, updated_date: csvdata?.updated_at });
        }
        if (csvdata?.meta_refresh_redirect_error_json) {
          dataList.push({ title: "Meta refresh redirect", data: csvdata?.meta_refresh_redirect_error_json, updated_date: csvdata?.updated_at });
        }
        const processedData = [];
        for (let i = 0; i < dataList?.length; i++) {
          const { title, security_key, robots_txt, date, data, updated_date } = dataList[i];
          if (isArrayValid(data)) {
            const obj = {
              updated_date: updated_date ? updated_date : "-",
              meta_title: title,
              security_key: security_key ? security_key : "-",
              robots_txt: robots_txt ?? '',
              date_key: date ? date : "",
              items: data
            };
            processedData.push(obj);
          }
        }
        let data = processedData;
        let sheet_data = modifyExportAllMainTableData(data, 'csv');
        if (data?.length > 0) {
          setAuditList(sheet_data)
        }
      }
    }
  }, [csvdata, exceldata, showExport, filetype]);

  const handleChangeFile = (name) => {
    setFiletype(name)
  }

  const downloadExcel = () => {
    const titleData = auditList.title_list || [];
    const descriptionData = auditList.desc_list || [];
    const headingData = auditList.h1_list || [];
    const imagesData = auditList.img_list || [];
    const intData = auditList.intlink_list || [];
    const extData = auditList.extlinks_list || [];
    const cssData = auditList.css_list || [];
    const lordTimeData = auditList.lordTime_list || [];
    const wordContentData = auditList.wordContent_list || [];
    const scriptData = auditList.script_list || [];
    const statusData = auditList.status_list || [];
    const directiveData = auditList.directive_list || [];
    const usabilityData = auditList.usability_list || [];
    const securityData = auditList.security_list || [];
    const crawlabilityData = auditList.crawlability_list || [];
    const sitemapData = auditList.sitemap_list || [];
    const redirectData = auditList.redirect_list || [];
    const workbook = XLSX.utils.book_new();
    const addSheet = (data, sheetName, noDataLabel) => {
      if (data?.length === 0) return;

      const worksheet = XLSX.utils.json_to_sheet(data);
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    };

    // Add sheets to the workbook
    addSheet(titleData, "Title Data", "No Title Data");
    addSheet(descriptionData, "Description Data", "No Description Data");
    addSheet(headingData, "Heading Data", "No Heading Data");
    addSheet(imagesData, "Images Data", "No Images Data");
    addSheet(intData, "Internal Links Data", "No Internal Links Data");
    addSheet(extData, "Ext Links Data", "No Ext Links Data");
    addSheet(cssData, "css Data", "No css Data");
    addSheet(lordTimeData, "lordTime Data", "No lordTime Data");
    addSheet(wordContentData, "wordContent Data", "No wordContent Data");
    addSheet(scriptData, "Script Data", "No Script Data");
    addSheet(statusData, "Status Data", "No Status Data");
    addSheet(directiveData, "Directive Data", "No Directive Data");
    addSheet(usabilityData, "Usability Data", "No Usability Data");
    addSheet(securityData, "Security Data", "No Security Data");
    addSheet(crawlabilityData, "Crawlability Data", "No Crawlability Data");
    addSheet(sitemapData, "Sitemap Data", "No Sitemap Data");
    addSheet(redirectData, "Redirect Data", "No Redirect Data");

    // Save the workbook
    XLSX.writeFile(workbook, `audit_all_${moment().format("DD-MM-YYYY")}.xlsx`);

    // Clear audit data and reset states
    setAuditList([]);
    localStorage.removeItem("table_key");
    setShowExport(false);
    setFiletype(null);
  };

  const auditPdfDownload = async () => {
    try {
      if (user.demo) {
        var url = globalurl + `/export-demo-seo-audit-pdf`;
        window.open(url, '_blank');
      } else {
        var url = globalurl + `/seo-audit-report-pdf/` + atob(id);
        window.open(url, '_blank');
      }
      setShowExport(false);
      setFiletype(null);
    } catch (error) {
      errorToast(error);
    }
  };

  return (
    <>
      <button className='btn btn-primary btn-task' disabled={!userPermissions.includes('website_audit')} onClick={handleShow}>
        <DownloadIcon fillColor='#2D023D' /> Export
      </button>
      <ExportModal
        hideUp={handleClose}
        filetype={filetype}
        modal_show={showExport}
        handleChangeFile={handleChangeFile}
        downloadExcel={downloadExcel}
        dataList={auditList?.length > 0 ? auditList : []}
        auditPdfDownload={auditPdfDownload}
        page_name={'audit_all'}
      />
    </>
  )
}

export default ExportAllTableData
