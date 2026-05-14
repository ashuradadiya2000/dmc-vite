import { PdfIcon } from "../../components/icons/icons"
import { ProjectDropdown } from "../AgencyDashboard/components/project-chart/common-chart"
import SearchSelect from "../../components/select"
import ReactCountryFlag from "react-country-flag"
import { convertSecondsToMinutes, errorToast, formatCash, getFaviconUrl, getHostnameFromProject, getPercentage, getSearchEngineIcon, ReportLoadingMessage } from "../../helper";
import { useSelector } from "react-redux";
import { Form, Spinner } from "react-bootstrap";
import moment from "moment";
import { REPORT_DATA_INFO } from "../../redux/constants/actionTypes";
import { useEffect, useState } from "react";

export const dateTimeData = [
  { value: 'alltime', label: 'All time' },
  { value: "yesterday", label: "Yesterday" },
  { value: "lastmonth", label: "Last month" },
  { value: "past6months", label: "6 months" },
  { value: "thisyear", label: "This year" },
]

export const sortByData = [
  { value: 'az', label: 'A - Z' },
  { value: "ad", label: "A - D" },
  { value: "as", label: "A - S" },
  { value: "ag", label: "A - G" },
  { value: "an", label: "A - N" },
]

export const reportTableData = [
  { title: 'GBIM-Report', updated: 'Feb-06 2025', amount: 0, language: 'English', report_period: 'Jan-27 2025 - Feb-02 2025', status: 'Scheduled' },
  { title: 'Metamorphosis-Report', updated: 'Feb-06 2025', amount: 0, language: 'English', report_period: 'Jan-27 2025 - Feb-02 2025', status: 'Incomplete' },
  { title: 'Skinature-Report', updated: 'Feb-06 2025', amount: 0, language: 'English', report_period: 'Jan-27 2025 - Feb-02 2025', status: 'Incomplete' },
  { title: 'Hilter-Report', updated: 'Feb-06 2025', amount: 0, language: 'English', report_period: 'Jan-27 2025 - Feb-02 2025', status: 'Scheduled' }
]

export const exportFormatData = [
  { value: 'pdf', label: 'PDF', icons: <PdfIcon /> },
  // { value: "xls", label: "XLS", icons: <XlsxIcon /> },
  // { value: "html", label: "HTML", icons: <HtmlIcon /> }
]

export const formattingData = [
  { parent_key: 'cover_page', key: 'cover_page', label: 'Cover page' },
  { parent_key: 'table_contents', key: 'table_contents', label: 'Table of contents' },
  { parent_key: 'title', key: 'title', label: 'Title' },
  { parent_key: 'text', key: 'text', label: 'Text' },
  { parent_key: 'image', key: 'image', label: 'Image' },
  { parent_key: 'break_page', key: 'break_page', label: 'Break Page' },
]

export const rank_tracker = localStorage.getItem('rank_tracker');
export const ga_or_gsc = localStorage.getItem('ga_or_gsc');
export const paid_ads = localStorage.getItem('paid_ads');
export const social_media_profiles = localStorage.getItem("social_media_profiles");

export const sectionsDataList = [
  ...(rank_tracker === 'true' ? [{
    sections_title: 'Ranking',
    parent_key: "ranking",
    flag_key: "is_ranking_setup",
    ai_title: 'Ranking AI Summary',
    itemList: [
      { key: 'keyword_metrics', label: 'Keyword Ranking Metrics', title: 'Keyword Ranking Metrics' },
      // { key: 'ranking_fluctuation', label: 'Ranking Fluctuation', title: 'Ranking Fluctuation' },
      // { key: 'distribution', label: 'Distribution of Top Positions', title: 'Distribution of Top Positions' },
      { key: 'all_keyword', label: 'All keyword ranking', title: 'All keyword ranking' },
      // { key: 'serp', label: 'Search visibility (SERP)', title: 'Search visibility (SERP)' },
      // { key: 'geo_specific', label: 'Geo-specific ranking reports', title: 'Geo-specific ranking reports' },
      // { key: 'keyword_engagement', label: 'Keyword Engagement Metrics', title: 'Keyword Engagement Metrics' },
      // { key: 'competitor_ranking', label: 'Competitor ranking comparison', title: 'Competitor ranking comparison' },
      // { key: 'keyword_analysis', label: 'Keyword Cannibalisation Analysis', title: 'Keyword Cannibalisation Analysis' },
      // { key: 'ranking_urls', label: 'Ranking URLs', title: 'Ranking URLs' },
    ]
  }] : ''),
  ...(ga_or_gsc === 'true' ? [{
    sections_title: 'Analytics',
    parent_key: "analytics",
    flag_key: "is_ga4",
    ai_title: 'Analytics AI Summary',
    itemList: [
      { key: 'ga4_overview', label: 'Overview', title: 'Analytics - Overview' },
      { key: 'ga4_traffic', label: 'Traffic', title: 'Analytics - Traffic' },
      { key: 'ga4_pages', label: 'Pages', title: 'Analytics - Pages' },
      { key: 'ga4_conversions', label: 'Conversions', title: 'Analytics - Conversions' },
      { key: 'ga4_audience', label: 'Audience', title: 'Analytics - Audience' }
    ]
  },
    // {
    //   sections_title: 'Google Search Console',
    //   parent_key: "gsc",
    //   flag_key: "is_gsc",
    //   ai_title: 'Analytics AI Summary',
    //   itemList: [
    //     { key: 'gsc_metrics', label: 'Search Performance Metrics', title: 'Google Search Console - Search Performance Metrics' },
    //     { key: 'gsc_pages', label: 'Top Performing Pages', title: 'Google Search Console - Top Performing Pages' },
    //     { key: 'gsc_keywords', label: 'Top Performing Keywords', title: 'Google Search Console - Top Performing Keywords' },
    //     { key: 'gsc_location', label: 'Top Location', title: 'Google Search Console - Top Location' },
    //   ]
    // }
  ] : ''),
  ...(social_media_profiles === 'true' ? [{
    sections_title: 'Social Media',
    parent_key: "social_media",
    ai_title: 'Social AI Summary',
    itemList: [
      {
        key: 'facebook',
        flag_key: "is_insight_fb",
        parent_key: "is_facebook",
        label: 'Facebook',
        items: [
          { key: 'fb_overview', label: 'Overview', title: 'Facebook - Overview' },
          { key: 'fb_page_engagement', label: 'Page Engagement', title: 'Facebook - Page Engagement' },
          // { key: 'fb_country_cities', label: 'Top Country and Cities', title: 'Facebook - Top Country and Cities' },
          { key: 'fb_follow_unfollow', label: 'Follow & Unfollow', title: 'Facebook - Follow & Unfollow' },
          { key: 'fb_impressions', label: 'Impressions', title: 'Facebook - Impressions' },
          { key: 'fb_posts', label: 'Posts', title: 'Facebook - Posts' },
        ]
      },
      {
        key: 'instagram',
        flag_key: "is_insight_insta",
        parent_key: "is_instagram",
        label: 'Instagram',
        items: [
          { key: 'ig_overview', label: 'Overview', title: 'Instagram - Overview' },
          { key: 'ig_insights', label: 'Insights', title: 'Instagram - Insights' },
          { key: 'ig_location_insights', label: 'Top Country and Cities', title: 'Instagram - Top Country and Cities' },
          { key: 'ig_age_gender_engaged', label: 'Age & Gender of Engaged Audience', title: 'Instagram - Age & Gender of Engaged Audience' },
          { key: 'ig_top_content', label: 'Top Content', title: 'Instagram - Top Content' },
          { key: 'ig_tagged', label: 'Tagged', title: 'Instagram - Tagged' },
          { key: 'ig_posts', label: 'Posts', title: 'Instagram - Posts' },
        ]
      },
      {
        key: 'linkedin',
        flag_key: "is_linkedin",
        parent_key: "is_linkedin",
        label: 'LinkedIn',
        items: [
          { key: 'li_overview', label: 'Overview', title: 'LinkedIn - Overview' },
          { key: 'li_insights', label: 'Insights', title: 'LinkedIn - Insights' },
          { key: 'li_location', label: 'Top Country and Cities', title: 'LinkedIn - Top Country and Cities' },
          { key: 'li_visitor_demographics', label: 'Visitor Demographics', title: 'LinkedIn - Visitor Demographics' },
          { key: 'li_visitor_metrics', label: 'visitor metrics', title: 'LinkedIn - visitor metrics' },
          { key: 'li_posts', label: 'Posts', title: 'LinkedIn - Posts' },
        ]
      },
    ]
  }] : ''),
  ...(paid_ads === 'true' ? [{
    sections_title: 'Google Ads',
    parent_key: "google_ads",
    flag_key: "is_g_ads",
    ai_title: 'Google Ads AI Summary',
    itemList: [
      { key: 'gads_overview', label: 'Overview', title: 'Google Ads - Overview' },
      { key: 'campaigns', label: 'Campaigns', title: 'Google Ads - Campaigns' },
      { key: 'keywords', label: 'Keywords', title: 'Google Ads - Keywords' },
      { key: 'cities', label: 'Cities', title: 'Google Ads - Cities' },
      { key: 'devices', label: 'Devices', title: 'Google Ads - Devices' }
    ]
  },
  {
    sections_title: 'Meta Ads',
    parent_key: "meta_ads",
    flag_key: "is_fb_ads",
    ai_title: 'Meta Ads AI Summary',
    itemList: [
      { key: 'metaads_overview', label: 'Overview', title: 'Meta Ads - Overview' },
      { key: 'meta_campaigns', label: 'Campaigns', title: 'Meta Ads - Campaigns' },
      { key: 'meta_ads_reports', label: 'Ads Reports', title: 'Meta Ads - Reports' },
      { key: 'meta_ads_demographics', label: 'Audience Demographics', title: 'Meta Ads - Audience Demographics' },
      { key: 'meta_devices', label: 'Devices', title: 'Meta Ads - Devices' }
    ]
  },] : ''),
  // {
  //   sections_title: 'Leads',
  //   parent_key: "leads",
  //   ai_title: 'Leads AI Summary',
  //   itemList: [
  //     { key: 'leads_table', label: 'Leads', title: 'Leads' }
  //   ]
  // },
]

export const filterByData = [
  { value: 'no', label: 'No' },
  { value: 'tags', label: 'By tags' },
  { value: 'groups', label: 'By groups' },
]

export const tagsData = [
  { value: 'imp', label: 'IMP' },
]
export const groupsData = [
  { value: 'general', label: 'General' },
  { value: 'removed', label: 'Removed Keywords' },
  { value: 'extra', label: 'Extra keywords' },
]

export const CustomizeData = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '6', label: '6' },
  { value: '7', label: '7' },
]

export const sortByDataList = [
  { value: 'jumped_positions', label: 'By the number of jumped positions' },
  { value: 'dropped_positions', label: 'By the number of dropped positions' },
]

export const sortKeywordList = [
  { value: 'keyword', label: 'Keywords' },
  { value: 'search_volume', label: 'Search vol.' },
  { value: 'ranking', label: 'Positions' },
  // { value: 'default', label: 'default' },
  // { value: 'competition', label: 'Competition' },
  // { value: 'results', label: 'Results' },
]

export const sortModeList = [
  // { value: 'default', label: 'default' },
  { value: 'asc', label: 'Ascending' },
  { value: 'desc', label: 'Descending' },
]

export const groupByList = [
  { value: 'group', label: 'By group' },
  { value: 'list', label: 'By list' },
  { value: 'tag', label: 'By tag' },
  { value: 'target_url', label: 'By target URL' },
  { value: 'date', label: 'By date' },
  { value: 'url_serp', label: 'By URL in SERP' },
]

export const rowLimitData = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
  { value: '250', label: '250' },
  { value: '500', label: '500' },
]

export const metaAdsRowData = [
  { value: '10', label: '10' },
  { value: '20', label: '20' },
  { value: '50', label: '50' },
  { value: '100', label: '100' }
]

export const competitorsData = [
  { value: 'muval.com.au', label: 'muval.com.au' },
]

export const columnsData = [
  // { value: 'serp_feature', label: 'SERP Feature' },
  { value: 'search_volume', label: 'Search Vol.' },
  { value: 'ranking', label: 'Ranking' },
  { value: 'url', label: 'URL' },
  { value: 'difficulties', label: 'Difficulties' },
]

export const datesDisplayData = [
  { value: 'current_date', label: 'Current date' },
  { value: 'each_day', label: 'Each day in the period' },
  { value: 'first_last', label: 'First and last day of the period' },
]


export const SectionInputBox = ({ value, onChange, toggleVisibility, isHidden }) => {
  return (
    <div className='form-group'>
      <label className="form-label"><span>Section:</span></label>
      <div className='select-widget-settings'>
        <div className='input-group'>
          <input
            type="text"
            className="form-control"
            value={value}
            onChange={onChange}
            placeholder="Section Title"
            maxLength="150"
          />
          {/* <span className="eye-icons input-group-text" onClick={toggleVisibility}>
            {isHidden ? (<i className="ri-eye-off-line"></i>) : (<i className="ri-eye-line"></i>)}
          </span> */}
        </div>
      </div>
    </div>
  );
};

export const ProjectSelectDropdown = ({ projectData, onChange, value, isHidden, toggleVisibility }) => {
  return (
    <div className='form-group'>
      <label className="form-label"> <span>Project:</span> <span className="text-danger">*</span></label>
      <div className='select-widget-settings'>
        <ProjectDropdown
          projectData={projectData}
          value={value ?? ''}
          onChange={onChange}
        />
        {/* <span className="eye-icons" onClick={toggleVisibility}>
          {isHidden ? (<i className="ri-eye-off-line"></i>) : (<i className="ri-eye-line"></i>)}
        </span> */}
      </div>
    </div>
  )
}


export const SearchEngineDropdown = ({ options, onChange, value, errors, isLoading }) => {
  return (
    <div className='form-group'>
      <label className="form-label"> <span>Search Engine:</span> <span className="text-danger">*</span></label>
      <div className='select-widget-settings'>
        <SearchSelect
          isMulti
          closeMenuOnSelect={false}
          options={options || []}
          getOptionLabel={(opt) => opt.region}
          getOptionValue={(opt) => opt.uniqueId}
          value={value}
          placeholder="Not selected"
          onChange={onChange}
          className="project-dropdown-menu"
          formatOptionLabel={options => (
            <div className="project-item">
              {getSearchEngineIcon(options?.search_engine)}
              <ReactCountryFlag countryCode={options?.country_code} svg title={options?.country_code}
                style={{
                  width: "16px",
                  height: "16px",
                }}
              />
              <span>{options?.location?.split(',').join(', ')}</span>
            </div>
          )}
          isLoading={isLoading}
        />
        {errors && (<small className="text-danger">{errors?.regions}</small>)}
      </div>
    </div>
  )
}

export const CommonSelectDropdown = ({ label, options = [], value, onChange, placeholder = "Select Option", isMulti, mandatory, formatOptionLabel, isLoading, errors, taberror }) => {

  return (
    <div className="form-group">
      <label className="form-label"> <span>{label}</span> {mandatory ? <span className="text-danger">*</span> : ''}</label>
      <div className="select-widget-settings">
        {taberror ? taberror : ''}
        <SearchSelect
          isMulti={isMulti ? isMulti : ''}
          closeMenuOnSelect={isMulti ? false : true}
          options={options}
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value || opt.id}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          formatOptionLabel={
            formatOptionLabel
              ? formatOptionLabel
              : (obj) => <div className="project-item text-capitalize">{obj?.label}</div>
          }
          className="project-dropdown-menu"
          isLoading={isLoading}
        />
        {errors && (<small className="text-danger">{errors?.tabs ?? errors?.metric}</small>)}
      </div>
    </div>
  );
};

export const CommonSwitchToggle = ({ label, id, isChecked, onChange, }) => (
  <div className="form-group description-input">
    <label className="form-label">
      <span>{label}</span>
    </label>
    <div className="select-widget-settings">
      <Form.Check
        type="switch"
        id={id}
        checked={isChecked}
        onChange={onChange}
      />
    </div>
  </div>
);

export const MetricLabelMap = {
  impressions: "Impressions", clicks: "Clicks", conv: "Conversion", conversions: "Conversion", conversion_value: "Conversion Value", conv_value: "Conversion Val.", cost: "Cost", cost_per_conv: "Cost Conversion", cost_per_conversion: "Cost Conversion", cpc: "Avg. CPC", avg_cpc: "CPC", ctr: "CTR", cpv: "CPV", avg_cpv: "CPV", cpm: "CPM", avg_cpm: "CPM", cpp: "CPP", roas: "Roas", interactions: "Interactions", interaction_rate: "Interactions Rate", reach: "Reach", spend: "Spend", link_clicks: "Link Clicks", name: "AD", campaign_name: "Campaign", adset_name: "ADSET", cost_per_link_clicks: "Cost per Link Click", budget_value: "Budget", effective_status: "Status", lead: "Leads", lead_grouped: "Cost per Lead", cost_per_link_click: "Cost per Link Click", link_click_ctr: "Link Click CTR", page_views: "Page Views", engagement: "Engagement", impression: "Reach", follower: "Follower", organic_impressions: "Organic Impressions", reached: "Total Reached", views: "Views", content_interactions: "Content Interactions", total_post: "Total Post", total_interactions: "interactions", schedule_posts: "Schedule Posts", comments: "Comments", likes: "Likes", shares: "Shares", total_followers: "Total Followers", saves: "Saves", subscriber_gained: "subscriber_gained", watch_time: "Watch Time (hours)", dislikes: "Dislikes", subscriber_lost: "Subscriber Lost"
};

export const buildMetricArray = (keys = []) => keys?.map((key) => ({ value: key, label: MetricLabelMap[key] || key }));

export const YoutubeTabsdata = buildMetricArray(['views', 'shares', 'likes', 'comments', 'subscriber_gained', 'watch_time', 'dislikes', 'subscriber_lost']);

export const GadsTabsData = buildMetricArray(['impressions', 'clicks', 'conv', 'conv_value', 'cost', 'cost_per_conv', 'cpc', 'ctr', 'roas', 'interactions', 'interaction_rate']);

export const GadsTableData = buildMetricArray(['impressions', 'clicks', 'conv', 'cost', 'cost_per_conv', 'ctr', 'cpc', 'cpv', 'cpm']);

export const GadsKeywordTabData = buildMetricArray(['impressions', 'clicks', 'conversions', 'cost', 'cost_per_conversion', 'avg_cpc', 'avg_cpv', 'avg_cpm']);

export const GadscommonTabData = buildMetricArray(['clicks', 'impressions', 'ctr', 'avg_cpc', 'cost', 'interactions', 'interaction_rate', 'conversions', 'cost_per_conversion', 'roas', 'conversion_value']);

export const MetaOverviewTabsdata = buildMetricArray(['reach', 'impressions', 'link_clicks', 'clicks', 'ctr', 'cpc', 'reach', 'cpp', 'spend']);

export const FacebookTabsdata = buildMetricArray(['engagement', 'impression', 'schedule_posts', 'follower', 'organic_impressions', 'page_views']);

export const InstaTabsdata = buildMetricArray(['reach', 'views', 'comments', 'likes', 'shares', 'total_followers', 'saves', 'schedule_posts']);

export const MetaCampaignsTabsdata = buildMetricArray(['effective_status', 'budget_value', 'spend', 'reach', 'impressions', 'cpm', 'ctr', 'cpc', 'link_clicks', 'lead']);

export const MetaReportsTabsdata = buildMetricArray(['name', 'campaign_name', 'adset_name', 'reach', 'cost_per_link_clicks', 'clicks', 'impressions', 'cpc', 'ctr', 'spend', 'cpm', 'cpp']);

export const MetaAudienceTabsdata = buildMetricArray(['clicks', 'cpc', 'link_clicks', 'ctr', 'cost_per_link_click', 'impressions', 'reach', 'spend']);

export const MetaDevicesTabsdata = buildMetricArray(['clicks', 'cost_per_link_click', 'cpc', 'ctr', 'impressions', 'link_click_ctr', 'link_clicks', 'reach', 'spend']);

export const FbEngagementTabsdata = buildMetricArray(['engagement', 'impression', 'follower', 'organic_impressions', 'page_views']);

export const InstaOverviewTabsdata = buildMetricArray(['reached', 'views', 'content_interactions', 'total_post']);

export const InstaTopContentTabsdata = buildMetricArray(['total_interactions', 'reach']);

export const LinkedinOverview = [
  { label: 'Visitors', value: 'visitors' },
  { label: 'Followers', value: 'followers' },
  { label: 'Engagement Rate', value: 'engagement_rate' },
  { label: 'Unique Visitors', value: 'unique_visitors' },
]

export const FbOverview = [
  { label: 'Total Views', value: 'total_views' },
  { label: 'Impressions', value: 'impressions' },
  { label: 'Content Interactions', value: 'content_interactions' },
  { label: 'Total Post', value: 'total_post' },
]

export const FbImpressions = [
  { label: 'Organic', value: 'organic_impressions' },
  { label: 'Paid', value: 'paid_impressions' }
]

export const FbFollowertabsData = [
  { label: 'Follower', value: 'follower' },
  { label: 'UnFollower', value: 'unfollower' }
]

export const FbCitiesCountries = [
  { label: 'Top Countries', value: 'top_countries' },
  { label: 'Top Cities', value: 'top_cities' },
]

export const LinkedinMetricsTab = [
  { value: 'staff_count_range_data', label: 'Company Size' },
  { value: 'industry_data', label: 'Industry' },
  { value: 'function_data', label: 'Job Function' },
  { value: 'region_data', label: 'Location' },
  { value: 'seniority_data', label: 'Seniority' }
]

export const MetricCards = ({ title, currentValue, previousValue, icon, description, value, currencyCode }) => {
  const percentage = (currentValue ?? 0) - (previousValue ?? 0);
  const totalPerVal = getPercentage(currentValue, previousValue);
  const color = totalPerVal >= 0 || percentage >= 0 ? '#5adf81' : '#dc3545';

  const bounceRate = value === "bounceRate" && currentValue ? Number(currentValue * 100)?.toFixed(2) : 0
  const sessionDuration = value === "averageSessionDuration" ? convertSecondsToMinutes(currentValue) : '';
  return (
    <div className="metrics-card-block">
      <div className="card-title-count">
        <div className="left-block">
          <h6 className="text-capitalize">{title}</h6>
          <h4>
            {value === "totalRevenue" ? currencyCode : ''}{sessionDuration ? sessionDuration : bounceRate ? bounceRate : currentValue ? formatCash(currentValue) : 0}
            {totalPerVal ? previousValue !== 0 && <span className={`parentage-count ${totalPerVal >= 0 ? 'success' : 'danger'}`} style={{ '--color': color, '--bg-color': color + 33 }}><i className={`ri-arrow-${totalPerVal >= 0 ? 'up' : 'down'}-line`}></i> {Math.abs(totalPerVal.toFixed(1))}%</span>
              : previousValue == 0 ? '' : previousValue !== 0 && <span className={`parentage-count ${percentage >= 0 ? 'success' : 'danger'}`} style={{ '--color': color, '--bg-color': color + 33 }}>
                <i className={`ri-arrow-${percentage >= 0 ? 'up' : 'down'}-line`}></i>{percentage}
              </span>}
          </h4>
        </div>
        <div className="icons-block">
          <img src={icon} alt={title} />
        </div>
      </div>
      <div className="card-dec">{description}</div>
    </div>
  );
};

export const GadsCampaignStatus = [
  { value: 'All', label: "All" },
  { value: 'Active', label: "All Active" },
  { value: 'Removed', label: "All But Removed" }
]
export const GadsKeywordStatus = [
  { value: 'All', label: "All" },
  { value: 'PAUSED', label: "Paused" },
  { value: 'ENABLED', label: "Enabled" }
]

export const CardTitleUrl = ({ activeSections, index, customText }) => {
  const { projectDataList } = useSelector((state) => state?.projectListItem);
  const { selectProject, hostname } = getHostnameFromProject(projectDataList, activeSections[index]?.items?.project_id);
  return (
    <div className='preview-title-block'>
      <h3>{activeSections[index]?.items?.title ? activeSections[index]?.items?.title : ''} {customText}</h3>
      {(selectProject?.url || selectProject?.title || hostname) && (
        <div className='select-project-name'>
          <div className="project-item">
            {selectProject?.url && (
              <img src={getFaviconUrl(selectProject?.url)} title={selectProject?.url} width={16} alt={selectProject?.url} />
            )}
            {(hostname || selectProject?.title) && (<span>{hostname ? hostname : selectProject?.title}</span>)}
          </div>
        </div>
      )}
    </div>
  );
};

export const CardNotes = ({ data }) => {
  if (!data) return;
  return (
    <div className='preview-note-block' dangerouslySetInnerHTML={{ __html: data }}></div>
  );
};

export const DurationCard = ({ currentItem, currentKey }) => {
  return (
    <div className='date-duration-block ms-auto'>
      {!currentKey && <strong>Duration:</strong>}
      <span className="me-2">{currentItem?.time_period ? <>{currentItem?.time_period?.replaceAll('_', ' ')}</> : ''}</span>
      <span>({moment(currentItem?.period_from).format("DD MMM YYYY")}
        {currentItem?.period_to && currentItem?.period_from !== currentItem?.period_to && (
          <> - {moment(currentItem?.period_to).format("DD MMM YYYY")}</>
        )})</span>
      {currentItem?.compare && currentItem?.pre_time_period ? <strong className="mx-2"><i className="ri-arrow-up-down-fill"></i></strong> : ''}
      {currentItem?.compare && <span>
        {currentItem?.pre_time_period ? <>{currentItem?.pre_time_period?.replaceAll('_', ' ')}</> : ''} ({moment(currentItem?.pre_period_from).format("DD MMM YYYY")} - {moment(currentItem?.pre_period_to).format("DD MMM YYYY")})
      </span>
      }
    </div>
  );
};

export const LocationCard = ({ engineKey, selectedLocation }) => {
  const countryCode = selectedLocation?.country ?? selectedLocation?.country_code
  const countryName = selectedLocation?.region ?? selectedLocation?.location
  return (
    <div className='location-name'>
      <div className='google-icon'>
        {getSearchEngineIcon(engineKey)}
      </div>
      <div className='country-flag'>
        <div className="se-flag">
          <ReactCountryFlag countryCode={countryCode} svg title={countryCode}
            style={{
              width: "18px",
              height: "18px",
            }}
          />
        </div>
      </div>
      <div className='engine-description'>
        {engineKey == 1 ? "Google" : engineKey == 2 ? "Google Mobile" : engineKey == 3 ? "Bing" : engineKey == 4 ? "Bing Mobile" : ''} ({countryName?.split(',').join(', ')})
      </div>
    </div>
  );
};

export const CommonSubmitButton = ({ onClick, loading, label = "Save", className = "btn btn-primary", disabled }) => {
  return (
    <button className={className} onClick={onClick} disabled={disabled || loading} >
      {label} {loading && <Spinner size="sm" className="ms-2" />}
    </button>
  );
};

export const ErrorMessages = ({ messageText }) => {
  return (
    messageText ? <div className='project-token-error'>
      <i className="ri-information-line"></i>
      Connect {messageText ? messageText : ''} to get more information
    </div> : ''
  );
};

export const NotConnectMessages = ({ messageText }) => {
  return (
    messageText ? <div className='no-connected-project'>
      This project is not connect with {messageText ? messageText : ''}
    </div> : ''
  );
};

export const handleCommonSubmit = async ({
  index,
  showForMatch,
  activeSections,
  setActiveSections,
  setLoading,
  setSelectedKeys,
  apiFunc,
  onSuccessDataSet,
  toast
}) => {
  try {
    const section = activeSections[index];
    let errors = {};
    if (section?.parent_key === "ranking") {
      const regions = section?.items?.regions;
      if (!Array.isArray(regions) || regions?.length === 0) {
        errors.regions = 'Please select at least one region.';
      }
    }
    if (section?.parent_key === "google_ads") {
      if (!Array.isArray(section?.items?.tabs) || section.items.tabs.length === 0) {
        errors.tabs = 'Please select at least one.';
      }
    }

    const { errors: existingErrors, defultData, ...restItems } = section.items;
    const updatedSections = [...activeSections];

    updatedSections[index] = {
      ...section,
      items: {
        ...restItems,
        ...(Object.keys(errors).length > 0 && { errors }),
      },
    };

    setActiveSections(updatedSections);

    if (Object.keys(errors).length > 0) return;

    setLoading(true);

    const payload = { ...updatedSections[index]?.items };

    const { data, status } = await apiFunc(payload);

    if (status === 200) {
      onSuccessDataSet(data?.data, index, section?.key);
      setSelectedKeys((prev) =>
        prev.map((item, i) =>
          i === index ? { ...item, showClass: showForMatch, defultData: false } : item
        )
      );

      updatedSections[index] = {
        ...updatedSections[index],
        defultData: true,
        items: {
          ...updatedSections[index].items,
          errors: {},
        },
      };

      setActiveSections(updatedSections);
    }

    setLoading(false);
  } catch (error) {
    console.error('error', error);
    setLoading(false);
    errorToast(error);
  }
};

export const ga4CompareData = [
  { value: 'previous_period', label: 'Previous period' },
  { value: 'previous_month', label: 'Previous month' },
  { value: 'previous_year', label: 'Previous year' },
]

export const Ga4LabelMap = {
  totalUsers: "Total Users", sessions: "Sessions", engagedSessions: "Eng. Sessions", conversions: "Conversions", averageSessionDuration: "Avg. Sess. Time", bounceRate: "Bounce Rate", totalRevenue: "Total Revenue", eventCount: "Event Count", activeUsers: "Active Users", screenPageViews: "Views", screenPageViewsPerUser: "Views Per User"
};
export const Ga4MetricArray = (keys = []) => keys?.map((key) => ({ value: key, label: Ga4LabelMap[key] || key }));

export const ga4MetricData = Ga4MetricArray(['totalUsers', 'sessions', 'engagedSessions', 'conversions', 'averageSessionDuration', 'bounceRate', 'totalRevenue', 'eventCount']);

export const ga4PagesData = Ga4MetricArray(["screenPageViews", "activeUsers", "screenPageViewsPerUser", "conversions", "eventCount", "totalRevenue", "averageSessionDuration"]);

export const ga4AudienceData = Ga4MetricArray(['sessions', 'conversions', 'totalUsers', 'activeUsers', 'bounceRate', 'averageSessionDuration', 'eventCount', 'totalRevenue']);

export const gscMetricData = [
  { value: "clicks", label: "Clicks" },
  { value: "ctr", label: "Average CTR" },
  { value: "impressions", label: "Impressions" },
  { value: "position", label: "Average Position" }
]

export const ga4SectionDataList = [
  { value: 'all', label: 'All' },
]

export const gscSearchTypeData = [
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
]

export const ga4ChartMode = [
  { value: 'country', label: 'Country' },
]

export const ga4ServicesData = [
  { value: 'google_analytics', label: 'Google Analytics' },
]

export const pageOfNumberData = [
  { value: 'all', label: 'All' },
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
  { value: '250', label: '250' },
  { value: '500', label: '500' },
]

export const instaOverviewData = [
  { label: 'Total Views', value: 'total_views' },
  { label: 'Impressions', value: 'insta_impressions' },
  { label: 'Content Interactions', value: 'content_interactions' },
  { label: 'Total Post', value: 'total_post' }
];

export const inquiryData = [
  { label: "All Inquiry", value: "all_inquiry", colour: "#2d023b" },
  { label: "Qualified", value: "qualified", colour: "#42A5F5" },
  { label: "Prospect", value: "prospect", colour: "#FDC830" },
  { label: "Deal", value: "deal", colour: "#34b15b" },
  { label: "Unqualified", value: "unqualified", colour: "#9E9E9E" },
  { label: "Lost Deal", value: "lost_deal", colour: "#F44336" },
  { label: "Junk", value: "junk", colour: "#FF7043" }
]

export const inquiryTabsData = [
  { label: "Date", value: "date" },
  { label: "Name", value: "name" },
  { label: "Email ID", value: "email_id" },
  { label: "Phone No", value: "phone_no" },
  { label: "Website URL", value: "website_url" },
  { label: "How Did You Hear", value: "how_did_you_hear" },
  { label: "Service", value: "service" }
]

export const metricsCards = [
  {
    key: 'average_positions',
    title: 'Average Positions',
    icon: require('../../assets/images/report-builder/average-positions.png'),
    description: 'The average ranking of your webpage in search engine results for selected keywords.'
  },
  {
    key: 'traffic_forecast',
    title: 'Traffic Forecast',
    icon: require('../../assets/images/report-builder/traffic-forecast.png'),
    description: 'An estimate of the expected website visits based on keyword performance and search trends.'
  },
  {
    key: 'top_ten',
    title: '% in top 10',
    icon: require('../../assets/images/report-builder/top-10.png'),
    description: 'The percentage of your keywords that rank within the first 10 search results on Google.'
  },
  {
    key: 'serp_feature',
    title: 'SERP Features',
    icon: require('../../assets/images/report-builder/traffic-forecast.png'),
    description: 'Special elements in Google search results like featured snippets, local packs, or videos that go beyond standard listings.'
  }
];

export function validateSectionsWithScroll(sections, sectionRefs = null) {
  const sectionErrors = {};
  let firstInvalidIndex = null;

  const validatedSections = sections?.map((section, index) => {
    const skipKeys = ["table_contents", "text", "break_page", "image", "title"];

    if (skipKeys.includes(section?.key)) return section;

    // Validate Google Ads,Meta Ads related tabs
    if (["google_ads"].includes(section?.parent_key) || ["metaads_overview", "meta_campaigns", "meta_ads_reports", "meta_devices", "fb_overview", "fb_country_cities", "fb_page_engagement", "fb_follow_unfollow", "fb_impressions", "ins_overview", "ig_location_insights", "li_overview", "li_location"].includes(section?.key)) {
      const hasValidTabs = Array.isArray(section.items?.tabs) && section?.items?.tabs?.length > 0;
      if (!hasValidTabs) {
        if (firstInvalidIndex === null) firstInvalidIndex = index;

        sectionErrors[index] = { tabs: "Please select at least one." };
        return {
          ...section,
          items: {
            ...section.items,
            errors: sectionErrors[index],
          },
        };
      }
    }
    if (!['ga4_traffic', 'ga4_pages', 'ga4_audience'].includes(section?.key) && ["analytics"].includes(section?.parent_key)) {
      const hasValidTabs = Array.isArray(section.items?.metric) && section?.items?.metric?.length > 0;
      if (!hasValidTabs) {
        if (firstInvalidIndex === null) firstInvalidIndex = index;

        sectionErrors[index] = { metric: "Please select at least one." };
        return {
          ...section,
          items: {
            ...section.items,
            errors: sectionErrors[index],
          },
        };
      }
    }
    // Validate Ranking related region
    if (['ranking'].includes(section?.parent_key)) {
      const hasValidRegions = Array.isArray(section.items?.regions) && section?.items?.regions?.length > 0;
      if (!hasValidRegions) {
        if (firstInvalidIndex === null) firstInvalidIndex = index;

        sectionErrors[index] = { regions: "Please select at least one region." };
        return {
          ...section,
          items: {
            ...section.items,
            errors: sectionErrors[index],
          },
        };
      }
    }

    // Remove previous errors if valid
    const { errors, ...restItems } = section.items;
    return {
      ...section,
      items: restItems,
    };
  });

  // Scroll to first invalid section
  if (firstInvalidIndex !== null && sectionRefs?.current?.[firstInvalidIndex]) {
    sectionRefs.current[firstInvalidIndex].scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "start",
    });
  }

  return { validatedSections, sectionErrors };
}

export const isVisible = (list, key) => Array.isArray(list) && list.some(el => el?.value === key);

export const commonDispatch = (dispatch, data = {}, index, key) => {
  dispatch({
    type: REPORT_DATA_INFO,
    payload: {
      key,
      index,
      data,
    },
  });
};

export const RenderSection = ({ loading, hasData, messageText, children }) => {
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (!hasData && !loading) {
      const timer = setTimeout(() => {
        setShowError(true);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setShowError(false);
    }
  }, [hasData, loading]);

  if (loading) return <ReportLoadingMessage />;
  if (!hasData && !showError) return <ReportLoadingMessage />;
  if (!hasData && showError) return <NotConnectMessages messageText={messageText} />;

  if (Array.isArray(hasData) && hasData?.length === 0) {
    return <div className='no-connected-project'>No data found</div>;
  } else if (typeof hasData === "object" && Object.keys(hasData)?.length === 0) {
    return <div className='no-connected-project'>No data found</div>;
  }

  return children;
};
