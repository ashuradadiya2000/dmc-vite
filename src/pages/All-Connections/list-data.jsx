export const connectionsData = [
  {
    category: 'SEO',
    bgColor: '#F6E0FF',
    color: '#45025e',
    iconSrc: 'keyword-bg.png',
    imgSrc: 'ranking.webp',
    title: 'Ranking',
    status_name: 'keyword_setup',
    permissions: 'keyword_ranking',
    view_permissions: 'view_keyword_ranking',
    dec: "Check keyword rankings & monitor search visibility across multiple platforms."
  },
  {
    category: 'Ads & Analytics',
    bgColor: '#FFF2E4',
    color: '#F48105',
    iconSrc: 'analytics-icon.png',
    imgSrc: 'google-analytics.webp',
    title: 'Google Analytics',
    status_name: 'google_analytics',
    permissions: 'google_analytics',
    dec: "Track and analyze website traffic to better understand your audience & improve user experience."
  },
  {
    category: 'Ads & Analytics',
    bgColor: '#E6F1FF',
    color: '#085692',
    iconSrc: 'console-icon.png',
    imgSrc: 'google-console.webp',
    title: 'Google Search Console',
    status_name: 'google_console',
    permissions: 'gsc',
    dec: "Monitor your website’s performance in Google Search & fix issues to enhance visibility."
  },
  {
    category: 'SEO',
    bgColor: '#FFF0E4',
    color: '#EA1445',
    iconSrc: 'audit-bg.png',
    imgSrc: 'website-audit.webp',
    title: 'Website Audit',
    status_name: 'website_audit',
    permissions: 'website_audit',
    view_permissions: 'view_website_audit',
    dec: "Identify & fix SEO issues on your website to boost rankings & user experience."
  },
  {
    category: 'Ads & Analytics',
    bgColor: '#D7FDE1',
    color: '#34A852',
    iconSrc: 'google-ads-icon.png',
    imgSrc: 'google-ads.webp',
    title: 'Google Ads',
    status_name: 'google_ads',
    permissions: 'google_ads',
    dec: "Manage & optimize your paid advertising campaigns directly from your dashboard."
  },
  {
    category: 'Ads & Analytics',
    bgColor: '#E2F0FF',
    color: '#125CDE',
    iconSrc: 'meta-icon.png',
    imgSrc: 'meta-ads.webp',
    title: 'Meta Ads',
    status_name: 'meta_ads',
    permissions: 'facebook_ads',
    dec: "Connect your Facebook & Instagram ad accounts to track performance & manage campaigns."
  },
  {
    category: 'Social Media',
    bgColor: '#EAEEFF',
    color: '#233DBF',
    iconSrc: 'facebook-bg.png',
    imgSrc: 'facebook.webp',
    title: 'Facebook',
    status_name: 'facebook',
    permissions: 'facebook',
    dec: "Engage with your audience, schedule posts, & analyze performance from one place."
  },
  {
    category: 'Social Media',
    bgColor: '#FFE8EA',
    color: '#F10143',
    iconSrc: 'instagram-bg.png',
    imgSrc: 'instagram.webp',
    title: 'Instagram',
    status_name: 'instagram',
    permissions: 'instagram',
    dec: "Connect to analyze content, schedule posts, & track follower growth & engagement."
  },
  {
    category: 'Social Media',
    bgColor: '#BEE1F3',
    color: '#0077B5',
    iconSrc: 'linkedin-bg.png',
    imgSrc: 'linkedin.webp',
    title: 'Linkedin',
    status_name: 'linkedin',
    permissions: 'linkedin',
    dec: "Monitor company page insights & ad performance to optimize your LinkedIn presence."
  },
  {
    category: 'Social Media',
    bgColor: '#ffe0e0',
    color: '#FD0100',
    iconSrc: 'youtube-bg.png',
    imgSrc: 'youtube.webp',
    title: 'YouTube',
    status_name: 'youtube',
    permissions: 'youtube',
    dec: "Track video performance, audience behavior, & engagement metrics to grow your channel."
  },
  {
    category: 'SEO',
    bgColor: "#BAEDE4",
    color: "#18B298",
    iconSrc: 'backlink-bg.png',
    imgSrc: 'backlink.webp',
    title: 'Backlink',
    status_name: 'backlink',
    permissions: 'backlinks',
    view_permissions: 'view_backlinks',
    dec: "Analyze your backlink profile & track referring domains to strengthen SEO authority."
  },
  // {
  //   category: 'SEO',
  //   bgColor: "#BAEDE4",
  //   color: "#18B298",
  //   iconSrc: 'backlink-icon.png',
  //   imgSrc: 'backlink.webp',
  //   title: 'DM Captain AI',
  //   status_name: 'chatbot',
  //   permissions: 'wp_ai_chatbot',
  //   view_permissions: 'view_wp_ai_chatbot',
  //   dec:"Leverage AI-powered insights to enhance your digital marketing strategy & reporting."
  // }
];

export const tabsData = [
  {
    key: 'seo',
    title: 'SEO',
    gradient: '213deg, #FFFFFF 0%, #F6E0FF 100%',
    // icon: require("../../assets/images/connections/icons/seo.png"),
    permissions: ['keyword_ranking', 'view_keyword_ranking', 'website_audit', 'view_website_audit', 'backlinks', 'view_backlinks'],
    categories: ['SEO'],
  },
  {
    key: 'analytics_traffic',
    title: 'Analytics & Traffic',
    gradient: '213deg, #FFFFFF 0%, #D9F5FF 100%',
    // icon: require("../../assets/images/connections/icons/analytics-traffic.png"),
    permissions: ['google_analytics', 'gsc'],
    categories: ['ANALYTICS TRAFFIC'],
  },
  {
    key: 'ads',
    title: 'Ads',
    gradient: '214deg, #FFFFFF 0%, #FFFCD2 100%',
    // icon: require("../../assets/images/connections/icons/ads.png"),
    permissions: ['google_ads', 'facebook_ads'],
    categories: ['ADS'],
  },
  {
    key: 'social_media',
    title: 'Social Media',
    gradient: '210deg, #FFFFFF 0%, #FFDBF0 100%',
    // icon: require("../../assets/images/connections/icons/social-media.png"),
    permissions: ['facebook', 'instagram', 'linkedin', 'youtube'],
    categories: ['SOCIAL MEDIA'],
  },
];