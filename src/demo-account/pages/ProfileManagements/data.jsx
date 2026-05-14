export const userProfileData = {
  "id": "b2e86950-deba-4e55",
  "first_name": "Adam",
  "last_name": "D",
  "email": "adam@dmcockpit.com",
  "phone": "9898999999",
  "phone_code": "91",
  "profile_picture": "20241014041015.jpg",
  "is_active": 1,
  "parent_id": null,
  "email_verified_at": "2023-08-17 06:42:22",
  "country_id": 2356,
  "address": "4047, Sliver point, Motavarachha",
  "gst": "29GGGGG1314R9Z6",
  "city": "surat",
  "pincode": "395006",
  "state_id": 20457,
  "company_name": "prime",
  "mail_status": 1,
  "mail_notification": 1,
  "api_key": "dm_api_key_1zJLg3Li9hHE3Y76yiWFZMW5LDZHeE",
  "stripe_customer_id": "cus_OSxifFe6ymKyiH",
  "profile_url": "https://dev.dmcockpit.com/backend/uploads/user/20241014041015.jpg",
  "country": {
    "google_id": 2356,
    "name": "India"
  },
  "roles": [
    {
      "id": 661537,
      "name": "admin",
      "guard_name": "web",
      "created_at": "2023-08-08T08:30:27.000000Z",
      "updated_at": "2023-08-08T08:30:27.000000Z",
      "pivot": {
        "model_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
        "role_id": "661537ca-09f7-419e-bf08-cbf10639105c",
        "model_type": "App\\Models\\User"
      }
    }
  ],
  "user_sub_details": [
    {
      "id": 10,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 250,
      "sub_cat_id": 1,
      "is_active": 0,
      "subscription_id": 78,
      "sub_expiry_date": "2024-09-05 04:02:02",
      "subscription_json": "{\"id\": 78, \"name\": \"First Class 2024\", \"price\": 0, \"default\": 0, \"is_hide\": 0, \"validity\": \"1\", \"created_at\": \"2024-02-01T13:52:09.000000Z\", \"product_id\": \"prod_PTydXOlAfomRNf\", \"updated_at\": \"2024-06-05T04:02:10.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_PTydXOlAfomRNf\\\", \\\"url\\\": null, \\\"name\\\": \\\"First Class 2024\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1706795530, \\\"updated\\\": 1707368695, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": null, \"keyword_range\": {\"id\": 128, \"aed\": \"900\", \"aud\": \"375\", \"cad\": \"325\", \"eur\": \"225\", \"gbp\": \"200\", \"inr\": \"20750\", \"sgd\": \"338\", \"usd\": \"250\", \"price\": 250, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-06-05T04:02:10.000000Z\", \"stripe_json\": {\"id\": \"price_1Of0gYSEf2SJnWHqdlCcVD5T\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1706795530, \"product\": \"prod_PTydXOlAfomRNf\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"interval\": \"month\", \"usage_type\": \"licensed\", \"interval_count\": 1, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 25000, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"25000\"}, \"keyword_range\": 5000, \"subscription_id\": 78, \"is_stripe_default\": true}, \"validity_type\": \"monthly\", \"is_sub_special\": 0, \"is_stripe_default\": true, \"subscription_feature\": [{\"id\": 560, \"json\": null, \"name\": \"Rank Tracker\", \"default\": 1, \"position\": 1, \"default_name\": \"rank_tracker\", \"feature_items\": [{\"id\": 1160, \"type\": \"input\", \"label\": \"Check Frequency\", \"value\": \"Daily\", \"default\": 1, \"tooltip\": \"Test\", \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"check_frequency\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1161, \"type\": \"input\", \"label\": \"Search engines (targets)\", \"value\": \"30\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"search_engines\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1162, \"type\": \"checkbox\", \"label\": \"Keyword Metrics\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"keyword_metrics\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1163, \"type\": \"checkbox\", \"label\": \"Keyword Grouping\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"keyword_grouping\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1164, \"type\": \"checkbox\", \"label\": \"Segmentation With Tags\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"segmentation_with_tags\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1165, \"type\": \"input\", \"label\": \"Competitor Tracking\", \"value\": \"20\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"competitor_tracking\", \"sub_feature_id\": 560, \"subscription_id\": 78}, {\"id\": 1166, \"type\": \"checkbox\", \"label\": \"Keyword Research Tools\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"keyword_research_tools\", \"sub_feature_id\": 560, \"subscription_id\": 78}], \"subscription_id\": 78}, {\"id\": 561, \"json\": null, \"name\": \"Teams\", \"default\": 1, \"position\": 2, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1167, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"20\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 561, \"subscription_id\": 78}, {\"id\": 1172, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 563, \"subscription_id\": 78}, {\"id\": 1174, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 563, \"subscription_id\": 78}, {\"id\": 1175, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 563, \"subscription_id\": 78}], \"subscription_id\": 78}, {\"id\": 562, \"json\": null, \"name\": \"On Page / Website Audit\", \"default\": 1, \"position\": 3, \"default_name\": \"on_page_website_audit\", \"feature_items\": [{\"id\": 1169, \"type\": \"input\", \"label\": \"Pages to crawl per month\", \"value\": \"25000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"pages_to_crawl_per_month\", \"sub_feature_id\": 562, \"subscription_id\": 78}, {\"id\": 1170, \"type\": \"input\", \"label\": \"Pages to crawl per project\", \"value\": \"1000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"pages_to_crawl_per_project\", \"sub_feature_id\": 562, \"subscription_id\": 78}], \"subscription_id\": 78}, {\"id\": 564, \"json\": null, \"name\": \"Reporting\", \"default\": 1, \"position\": 6, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1176, \"type\": \"checkbox\", \"label\": \"Daily Keywords Tracking Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"daily_keywords_tracking_reports\", \"sub_feature_id\": 564, \"subscription_id\": 78}, {\"id\": 1177, \"type\": \"checkbox\", \"label\": \"Daily Google Ads Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"daily_google_ads_reports\", \"sub_feature_id\": 564, \"subscription_id\": 78}, {\"id\": 1178, \"type\": \"checkbox\", \"label\": \"Daily Social Media Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"daily_social_media_reports\", \"sub_feature_id\": 564, \"subscription_id\": 78}, {\"id\": 1179, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 564, \"subscription_id\": 78}, {\"id\": 1171, \"type\": \"checkbox\", \"label\": \"Google Analytics & Search Console Integration\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"ga_or_gsc\", \"sub_feature_id\": 563, \"subscription_id\": 78}, {\"id\": 1173, \"type\": \"checkbox\", \"label\": \"Custom Report in PDF / XLS\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"custom_report_in_pdf_xls\", \"sub_feature_id\": 563, \"subscription_id\": 78}], \"subscription_id\": 78}, {\"id\": 566, \"json\": null, \"name\": \"Free Subscription test demo\", \"default\": 0, \"position\": 7, \"default_name\": \"free_subscription_test_demo\", \"feature_items\": [{\"id\": 1182, \"type\": \"checkbox\", \"label\": \"Segmentation with Tags demo dfg\", \"value\": \"0\", \"default\": 0, \"tooltip\": \"zbc\", \"created_at\": \"2024-02-01T13:52:10.000000Z\", \"updated_at\": \"2024-02-08T05:04:54.000000Z\", \"default_label\": \"segmentation_with_tags_demo_dfg\", \"sub_feature_id\": 566, \"subscription_id\": 78}], \"subscription_id\": 78}]}",
      "sub_category": {
        "id": 1,
        "default_name": "seo",
        "name": "SEO"
      }
    },
    {
      "id": 66,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 99,
      "sub_cat_id": 1,
      "is_active": 1,
      "subscription_id": 90,
      "sub_expiry_date": "2024-11-20 05:24:23",
      "subscription_json": "{\"id\": 90, \"name\": \"Business Class\", \"price\": 0, \"default\": 0, \"is_free\": 0, \"is_hide\": 0, \"validity\": \"1\", \"created_at\": \"2024-07-22T11:16:15.000000Z\", \"product_id\": \"prod_QWMx0ZqPlSno0j\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-20T05:24:31.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_QWMx0ZqPlSno0j\\\", \\\"url\\\": null, \\\"name\\\": \\\"Business Class\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1721646975, \\\"updated\\\": 1721646975, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"marketing_features\\\": [], \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": {\"list\": [{\"value\": \"Management of all your brands’ social media accounts.\", \"tooltip\": \"Management of all your brands’ social media accounts.\", \"checkbox\": true}], \"label\": \"Economy Features Plus+\"}, \"sub_category\": {\"id\": 1, \"name\": \"SEO\", \"created_at\": null, \"updated_at\": null, \"default_name\": \"seo\"}, \"keyword_range\": {\"id\": 140, \"aed\": null, \"aud\": null, \"cad\": null, \"eur\": null, \"gbp\": null, \"inr\": \"7500\", \"sgd\": null, \"usd\": \"99\", \"price\": 99, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-08-20T05:24:32.000000Z\", \"stripe_json\": {\"id\": \"price_1PnJ1NSEf2SJnWHqSIR45FgM\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1723548973, \"product\": \"prod_QWMx0ZqPlSno0j\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"meter\": null, \"interval\": \"month\", \"usage_type\": \"licensed\", \"interval_count\": 1, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 9900, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"9900\"}, \"keyword_range\": 5000, \"subscription_id\": 90, \"is_stripe_default\": true}, \"validity_type\": \"monthly\", \"is_sub_special\": 0, \"is_stripe_default\": true, \"subscription_feature\": [{\"id\": 733, \"json\": null, \"name\": \"Teams & Integrations\", \"default\": 1, \"position\": 7, \"sub_cat_id\": 1, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1737, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 733, \"subscription_id\": 90}, {\"id\": 1738, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 733, \"subscription_id\": 90}, {\"id\": 1739, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 733, \"subscription_id\": 90}, {\"id\": 1740, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 733, \"subscription_id\": 90}], \"subscription_id\": 90}, {\"id\": 734, \"json\": null, \"name\": \"Website Audit & On-Page Checker\", \"default\": 1, \"position\": 3, \"sub_cat_id\": 1, \"default_name\": \"on_page_website_audit\", \"feature_items\": [{\"id\": 1741, \"type\": \"input\", \"label\": \"Pages per account for Website Audit\", \"value\": \"7500\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"pages_to_crawl_per_month\", \"sub_feature_id\": 734, \"subscription_id\": 90}, {\"id\": 1742, \"type\": \"input\", \"label\": \"Pages per project for Website audit\", \"value\": \"1000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"pages_to_crawl_per_project\", \"sub_feature_id\": 734, \"subscription_id\": 90}, {\"id\": 1743, \"type\": \"input\", \"label\": \"Pages per project for On Page\", \"value\": \"1000\", \"default\": 0, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"pages_per_project_for_on_page\", \"sub_feature_id\": 734, \"subscription_id\": 90}], \"subscription_id\": 90}, {\"id\": 735, \"json\": null, \"name\": \"Analytics & Reporting\", \"default\": 1, \"position\": 6, \"sub_cat_id\": 1, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1744, \"type\": \"checkbox\", \"label\": \"Daily Keywords Tracking Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"daily_keywords_tracking_reports\", \"sub_feature_id\": 735, \"subscription_id\": 90}, {\"id\": 1745, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 735, \"subscription_id\": 90}, {\"id\": 1746, \"type\": \"checkbox\", \"label\": \"Google Analytics & Search Console Integration\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"ga_or_gsc\", \"sub_feature_id\": 735, \"subscription_id\": 90}, {\"id\": 1747, \"type\": \"checkbox\", \"label\": \"Custom Report in PDF / XLS\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"custom_report_in_pdf_xls\", \"sub_feature_id\": 735, \"subscription_id\": 90}], \"subscription_id\": 90}, {\"id\": 736, \"json\": null, \"name\": \"Rank Tracker\", \"default\": 1, \"position\": 2, \"sub_cat_id\": 1, \"default_name\": \"rank_tracker\", \"feature_items\": [{\"id\": 1748, \"type\": \"input\", \"label\": \"Check Frequency\", \"value\": \"Daily\", \"default\": 1, \"tooltip\": \"Test\", \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"check_frequency\", \"sub_feature_id\": 736, \"subscription_id\": 90}, {\"id\": 1749, \"type\": \"input\", \"label\": \"Search engines (targets)\", \"value\": \"10\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"search_engines\", \"sub_feature_id\": 736, \"subscription_id\": 90}, {\"id\": 1750, \"type\": \"checkbox\", \"label\": \"Keyword Metrics\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"keyword_metrics\", \"sub_feature_id\": 736, \"subscription_id\": 90}, {\"id\": 1751, \"type\": \"checkbox\", \"label\": \"Keyword Grouping\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"keyword_grouping\", \"sub_feature_id\": 736, \"subscription_id\": 90}, {\"id\": 1752, \"type\": \"checkbox\", \"label\": \"Segmentation With Tags\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"segmentation_with_tags\", \"sub_feature_id\": 736, \"subscription_id\": 90}, {\"id\": 1753, \"type\": \"input\", \"label\": \"Competitor Tracking\", \"value\": \"10\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-22T11:16:16.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"competitor_tracking\", \"sub_feature_id\": 736, \"subscription_id\": 90}], \"subscription_id\": 90}, {\"id\": 773, \"json\": null, \"name\": \"Account features\", \"default\": 1, \"position\": 1, \"sub_cat_id\": 1, \"default_name\": \"account_features\", \"feature_items\": [{\"id\": 1882, \"type\": \"input\", \"label\": \"Projects\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-08T04:59:51.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"projects\", \"sub_feature_id\": 773, \"subscription_id\": 90}, {\"id\": 1883, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-08T04:59:51.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 773, \"subscription_id\": 90}], \"subscription_id\": 90}, {\"id\": 797, \"json\": null, \"name\": \"Backlink Checker and Monitor\", \"default\": 1, \"position\": 4, \"sub_cat_id\": 1, \"default_name\": \"backlink\", \"feature_items\": [{\"id\": 1949, \"type\": \"input\", \"label\": \"Backlinks monitored per account\", \"value\": \"30000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"backlinks_per_account\", \"sub_feature_id\": 797, \"subscription_id\": 90}, {\"id\": 1950, \"type\": \"input\", \"label\": \"Backlinks monitored per project\", \"value\": \"10000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"backlinks_per_project\", \"sub_feature_id\": 797, \"subscription_id\": 90}, {\"id\": 1951, \"type\": \"checkbox\", \"label\": \"Backlink Checker / Backlink Gap Analyzer: backlinks analyzed per report\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-08-13T11:36:12.000000Z\", \"default_label\": \"backlinks_checker\", \"sub_feature_id\": 797, \"subscription_id\": 90}], \"subscription_id\": 90}]}",
      "sub_category": {
        "id": 1,
        "default_name": "seo",
        "name": "SEO"
      }
    },
    {
      "id": 99,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 45,
      "sub_cat_id": 2,
      "is_active": 0,
      "subscription_id": 99,
      "sub_expiry_date": "2024-10-12 11:48:01",
      "subscription_json": "{\"id\": 99, \"name\": \"Business Class\", \"price\": 0, \"default\": 0, \"is_free\": 0, \"is_hide\": 0, \"validity\": \"1\", \"created_at\": \"2024-08-13T11:28:25.000000Z\", \"product_id\": \"prod_Qec8CmAlayFxd6\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-12T11:48:01.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_Qec8CmAlayFxd6\\\", \\\"url\\\": null, \\\"name\\\": \\\"Business Class\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1723548505, \\\"updated\\\": 1723548505, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"marketing_features\\\": [], \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": {\"list\": [{\"value\": \"test\", \"tooltip\": \"test\", \"checkbox\": true}], \"label\": \"Business Class Features Plus+\"}, \"sub_category\": {\"id\": 2, \"name\": \"Social and ads\", \"created_at\": null, \"updated_at\": null, \"default_name\": \"social_and_ads\"}, \"keyword_range\": {\"id\": 147, \"aed\": null, \"aud\": null, \"cad\": null, \"eur\": null, \"gbp\": null, \"inr\": \"4500\", \"sgd\": null, \"usd\": \"45\", \"price\": 45, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-09-12T11:48:02.000000Z\", \"stripe_json\": {\"id\": \"price_1PnIunSEf2SJnWHqjhbbJ7D4\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1723548565, \"product\": \"prod_Qec8CmAlayFxd6\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"meter\": null, \"interval\": \"month\", \"usage_type\": \"licensed\", \"interval_count\": 1, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 4500, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"4500\"}, \"keyword_range\": null, \"subscription_id\": 99, \"is_stripe_default\": true}, \"validity_type\": \"monthly\", \"is_sub_special\": 0, \"is_stripe_default\": true, \"subscription_feature\": [{\"id\": 800, \"json\": null, \"name\": \"Analytics & Reporting\", \"default\": 1, \"position\": 6, \"sub_cat_id\": 2, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1958, \"type\": \"checkbox\", \"label\": \"Daily Google Ads Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"daily_google_ads_reports\", \"sub_feature_id\": 800, \"subscription_id\": 99}, {\"id\": 1959, \"type\": \"checkbox\", \"label\": \"Daily Social Media Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"daily_social_media_reports\", \"sub_feature_id\": 800, \"subscription_id\": 99}, {\"id\": 1960, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 800, \"subscription_id\": 99}], \"subscription_id\": 99}, {\"id\": 801, \"json\": null, \"name\": \"paid ads\", \"default\": 1, \"position\": 5, \"sub_cat_id\": 2, \"default_name\": \"paid_ads\", \"feature_items\": [{\"id\": 1961, \"type\": \"input\", \"label\": \"Facebook Ads\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"facebook_ads\", \"sub_feature_id\": 801, \"subscription_id\": 99}, {\"id\": 1962, \"type\": \"input\", \"label\": \"Google Ads\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"google_ads\", \"sub_feature_id\": 801, \"subscription_id\": 99}], \"subscription_id\": 99}, {\"id\": 802, \"json\": null, \"name\": \"Planner\", \"default\": 1, \"position\": 9, \"sub_cat_id\": 2, \"default_name\": \"planner\", \"feature_items\": [{\"id\": 1963, \"type\": \"input\", \"label\": \"Planner\", \"value\": \"5000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"planner\", \"sub_feature_id\": 802, \"subscription_id\": 99}, {\"id\": 1964, \"type\": \"checkbox\", \"label\": \"Post Limit per month\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"post_Limit_per_month\", \"sub_feature_id\": 802, \"subscription_id\": 99}], \"subscription_id\": 99}, {\"id\": 803, \"json\": null, \"name\": \"Teams & Integrations\", \"default\": 1, \"position\": 7, \"sub_cat_id\": 2, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1965, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 803, \"subscription_id\": 99}, {\"id\": 1966, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 803, \"subscription_id\": 99}, {\"id\": 1967, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 803, \"subscription_id\": 99}, {\"id\": 1968, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 803, \"subscription_id\": 99}], \"subscription_id\": 99}, {\"id\": 804, \"json\": null, \"name\": \"Social Media Profiles\", \"default\": 1, \"position\": 10, \"sub_cat_id\": 2, \"default_name\": \"social_media_profiles\", \"feature_items\": [{\"id\": 1969, \"type\": \"input\", \"label\": \"Brands\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"brands\", \"sub_feature_id\": 804, \"subscription_id\": 99}, {\"id\": 1970, \"type\": \"input\", \"label\": \"Facebook\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"facebook\", \"sub_feature_id\": 804, \"subscription_id\": 99}, {\"id\": 1971, \"type\": \"input\", \"label\": \"Instagram\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"instagram\", \"sub_feature_id\": 804, \"subscription_id\": 99}, {\"id\": 1972, \"type\": \"input\", \"label\": \"LinkedIn\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"linked_in\", \"sub_feature_id\": 804, \"subscription_id\": 99}], \"subscription_id\": 99}, {\"id\": 805, \"json\": null, \"name\": \"Account features\", \"default\": 1, \"position\": 1, \"sub_cat_id\": 2, \"default_name\": \"account_features\", \"feature_items\": [{\"id\": 1973, \"type\": \"input\", \"label\": \"Projects\", \"value\": \"15\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"projects\", \"sub_feature_id\": 805, \"subscription_id\": 99}, {\"id\": 1974, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:28:26.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-08-13T11:29:24.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 805, \"subscription_id\": 99}], \"subscription_id\": 99}]}",
      "sub_category": {
        "id": 2,
        "default_name": "social_and_ads",
        "name": "Social and ads"
      }
    },
    {
      "id": 101,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 139,
      "sub_cat_id": 2,
      "is_active": 1,
      "subscription_id": 100,
      "sub_expiry_date": "2024-11-16 04:25:48",
      "subscription_json": "{\"id\": 100, \"name\": \"First Class\", \"price\": 0, \"default\": 0, \"is_free\": 0, \"is_hide\": 0, \"validity\": \"1\", \"created_at\": \"2024-08-13T11:30:07.000000Z\", \"product_id\": \"prod_Qec9Dt0O0xPrMu\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-16T04:25:56.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_Qec9Dt0O0xPrMu\\\", \\\"url\\\": null, \\\"name\\\": \\\"First Class\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1723548608, \\\"updated\\\": 1723548608, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"marketing_features\\\": [], \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": {\"list\": [{\"value\": \"test\", \"tooltip\": \"test\", \"checkbox\": true}], \"label\": \"Business Class Features Plus+\"}, \"sub_category\": {\"id\": 2, \"name\": \"Social and ads\", \"created_at\": null, \"updated_at\": null, \"default_name\": \"social_and_ads\"}, \"keyword_range\": {\"id\": 148, \"aed\": null, \"aud\": null, \"cad\": null, \"eur\": null, \"gbp\": null, \"inr\": \"13900\", \"sgd\": null, \"usd\": \"139\", \"price\": 139, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-09-16T04:25:57.000000Z\", \"stripe_json\": {\"id\": \"price_1PnIx8SEf2SJnWHqf4RHXi5z\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1723548710, \"product\": \"prod_Qec9Dt0O0xPrMu\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"meter\": null, \"interval\": \"month\", \"usage_type\": \"licensed\", \"interval_count\": 1, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 13900, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"13900\"}, \"keyword_range\": null, \"subscription_id\": 100, \"is_stripe_default\": true}, \"validity_type\": \"monthly\", \"is_sub_special\": 0, \"is_stripe_default\": true, \"subscription_feature\": [{\"id\": 806, \"json\": null, \"name\": \"Analytics & Reporting\", \"default\": 1, \"position\": 6, \"sub_cat_id\": 2, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1975, \"type\": \"checkbox\", \"label\": \"Daily Google Ads Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"daily_google_ads_reports\", \"sub_feature_id\": 806, \"subscription_id\": 100}, {\"id\": 1976, \"type\": \"checkbox\", \"label\": \"Daily Social Media Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"daily_social_media_reports\", \"sub_feature_id\": 806, \"subscription_id\": 100}, {\"id\": 1977, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 806, \"subscription_id\": 100}], \"subscription_id\": 100}, {\"id\": 807, \"json\": null, \"name\": \"paid ads\", \"default\": 1, \"position\": 5, \"sub_cat_id\": 2, \"default_name\": \"paid_ads\", \"feature_items\": [{\"id\": 1978, \"type\": \"input\", \"label\": \"Facebook Ads\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"facebook_ads\", \"sub_feature_id\": 807, \"subscription_id\": 100}, {\"id\": 1979, \"type\": \"input\", \"label\": \"Google Ads\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"google_ads\", \"sub_feature_id\": 807, \"subscription_id\": 100}], \"subscription_id\": 100}, {\"id\": 808, \"json\": null, \"name\": \"Planner\", \"default\": 1, \"position\": 9, \"sub_cat_id\": 2, \"default_name\": \"planner\", \"feature_items\": [{\"id\": 1980, \"type\": \"input\", \"label\": \"Planner\", \"value\": \"10000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"planner\", \"sub_feature_id\": 808, \"subscription_id\": 100}, {\"id\": 1981, \"type\": \"checkbox\", \"label\": \"Post Limit per month\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"post_Limit_per_month\", \"sub_feature_id\": 808, \"subscription_id\": 100}], \"subscription_id\": 100}, {\"id\": 809, \"json\": null, \"name\": \"Teams & Integrations\", \"default\": 1, \"position\": 7, \"sub_cat_id\": 2, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1982, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"20\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 809, \"subscription_id\": 100}, {\"id\": 1983, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 809, \"subscription_id\": 100}, {\"id\": 1984, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 809, \"subscription_id\": 100}, {\"id\": 1985, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 809, \"subscription_id\": 100}], \"subscription_id\": 100}, {\"id\": 810, \"json\": null, \"name\": \"Social Media Profiles\", \"default\": 1, \"position\": 10, \"sub_cat_id\": 2, \"default_name\": \"social_media_profiles\", \"feature_items\": [{\"id\": 1986, \"type\": \"input\", \"label\": \"Brands\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"brands\", \"sub_feature_id\": 810, \"subscription_id\": 100}, {\"id\": 1987, \"type\": \"input\", \"label\": \"Facebook\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"facebook\", \"sub_feature_id\": 810, \"subscription_id\": 100}, {\"id\": 1988, \"type\": \"input\", \"label\": \"Instagram\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"instagram\", \"sub_feature_id\": 810, \"subscription_id\": 100}, {\"id\": 1989, \"type\": \"input\", \"label\": \"LinkedIn\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"linked_in\", \"sub_feature_id\": 810, \"subscription_id\": 100}, {\"id\": 1998, \"type\": \"input\", \"label\": \"YouTube\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-09-13T04:19:27.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"youtube\", \"sub_feature_id\": 810, \"subscription_id\": 100}], \"subscription_id\": 100}, {\"id\": 811, \"json\": null, \"name\": \"Account features\", \"default\": 1, \"position\": 1, \"sub_cat_id\": 2, \"default_name\": \"account_features\", \"feature_items\": [{\"id\": 1990, \"type\": \"input\", \"label\": \"Projects\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"projects\", \"sub_feature_id\": 811, \"subscription_id\": 100}, {\"id\": 1991, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"20\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T11:30:08.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-09-13T04:27:13.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 811, \"subscription_id\": 100}], \"subscription_id\": 100}]}",
      "sub_category": {
        "id": 2,
        "default_name": "social_and_ads",
        "name": "Social and ads"
      }
    },
    {
      "id": 313,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 0,
      "sub_cat_id": 1,
      "is_active": 1,
      "subscription_id": 94,
      "sub_expiry_date": "2024-10-24 09:07:51",
      "subscription_json": "{\"id\": 94, \"name\": \"Free SEO Trail\", \"price\": 0, \"default\": 0, \"is_free\": 1, \"is_hide\": 0, \"sub_type\": \"user\", \"validity\": \"7\", \"created_at\": \"2024-07-29T12:27:20.000000Z\", \"product_id\": \"prod_QZ0hjRcZTyHPNe\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_QZ0hjRcZTyHPNe\\\", \\\"url\\\": null, \\\"name\\\": \\\"Free SEO Trail\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1722256041, \\\"updated\\\": 1722256041, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"marketing_features\\\": [], \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": {\"list\": [{\"value\": \"test\", \"tooltip\": \"test\", \"checkbox\": true}], \"label\": \"Custom Report\"}, \"keyword_range\": {\"id\": 144, \"aed\": null, \"aud\": null, \"cad\": null, \"eur\": null, \"gbp\": null, \"inr\": \"0\", \"sgd\": null, \"usd\": \"0\", \"price\": 0, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-08-14T05:54:58.000000Z\", \"stripe_json\": {\"id\": \"price_1PnaAgSEf2SJnWHqgWoMJ2fn\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1723614898, \"product\": \"prod_QZ0hjRcZTyHPNe\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"meter\": null, \"interval\": \"day\", \"usage_type\": \"licensed\", \"interval_count\": 7, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 0, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"0\"}, \"keyword_range\": 100, \"subscription_id\": 94, \"is_stripe_default\": 0}, \"validity_type\": \"days\", \"is_sub_special\": 0, \"is_stripe_default\": 0, \"subscription_feature\": [{\"id\": 748, \"json\": null, \"name\": \"Teams & Integrations\", \"default\": 1, \"position\": 8, \"sub_cat_id\": 1, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1818, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"2\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 748, \"subscription_id\": 94}, {\"id\": 1819, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 748, \"subscription_id\": 94}, {\"id\": 1820, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 748, \"subscription_id\": 94}, {\"id\": 1821, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 748, \"subscription_id\": 94}], \"subscription_id\": 94}, {\"id\": 749, \"json\": null, \"name\": \"Website Audit & On-Page Checker\", \"default\": 1, \"position\": 3, \"sub_cat_id\": 1, \"default_name\": \"on_page_website_audit\", \"feature_items\": [{\"id\": 1822, \"type\": \"input\", \"label\": \"Pages per account for Website Audit\", \"value\": \"10000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"pages_to_crawl_per_month\", \"sub_feature_id\": 749, \"subscription_id\": 94}, {\"id\": 1823, \"type\": \"input\", \"label\": \"Pages per project for Website audit\", \"value\": \"500\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"pages_to_crawl_per_project\", \"sub_feature_id\": 749, \"subscription_id\": 94}, {\"id\": 1824, \"type\": \"input\", \"label\": \"Pages per project for On Page\", \"value\": \"500\", \"default\": 0, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"pages_per_project_for_on_page\", \"sub_feature_id\": 749, \"subscription_id\": 94}], \"subscription_id\": 94}, {\"id\": 750, \"json\": null, \"name\": \"Analytics & Reporting\", \"default\": 1, \"position\": 9, \"sub_cat_id\": 1, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1825, \"type\": \"checkbox\", \"label\": \"Daily Keywords Tracking Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"daily_keywords_tracking_reports\", \"sub_feature_id\": 750, \"subscription_id\": 94}, {\"id\": 1826, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 750, \"subscription_id\": 94}, {\"id\": 1827, \"type\": \"checkbox\", \"label\": \"Google Analytics & Search Console Integration\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"ga_or_gsc\", \"sub_feature_id\": 750, \"subscription_id\": 94}, {\"id\": 1828, \"type\": \"checkbox\", \"label\": \"Custom Report in PDF / XLS\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"custom_report_in_pdf_xls\", \"sub_feature_id\": 750, \"subscription_id\": 94}], \"subscription_id\": 94}, {\"id\": 751, \"json\": null, \"name\": \"Rank Tracker\", \"default\": 1, \"position\": 2, \"sub_cat_id\": 1, \"default_name\": \"rank_tracker\", \"feature_items\": [{\"id\": 1829, \"type\": \"input\", \"label\": \"Check Frequency\", \"value\": \"Daily\", \"default\": 1, \"tooltip\": \"Test\", \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"check_frequency\", \"sub_feature_id\": 751, \"subscription_id\": 94}, {\"id\": 1830, \"type\": \"input\", \"label\": \"Search engines (targets)\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"search_engines\", \"sub_feature_id\": 751, \"subscription_id\": 94}, {\"id\": 1831, \"type\": \"checkbox\", \"label\": \"Keyword Metrics\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"keyword_metrics\", \"sub_feature_id\": 751, \"subscription_id\": 94}, {\"id\": 1832, \"type\": \"checkbox\", \"label\": \"Keyword Grouping\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"keyword_grouping\", \"sub_feature_id\": 751, \"subscription_id\": 94}, {\"id\": 1833, \"type\": \"checkbox\", \"label\": \"Segmentation With Tags\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"segmentation_with_tags\", \"sub_feature_id\": 751, \"subscription_id\": 94}, {\"id\": 1834, \"type\": \"input\", \"label\": \"Competitor Tracking\", \"value\": \"2\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-07-29T12:27:21.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"competitor_tracking\", \"sub_feature_id\": 751, \"subscription_id\": 94}], \"subscription_id\": 94}, {\"id\": 776, \"json\": null, \"name\": \"Account features\", \"default\": 1, \"position\": 1, \"sub_cat_id\": 1, \"default_name\": \"account_features\", \"feature_items\": [{\"id\": 1888, \"type\": \"input\", \"label\": \"Projects\", \"value\": \"4\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-08T04:59:51.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"projects\", \"sub_feature_id\": 776, \"subscription_id\": 94}, {\"id\": 1889, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"4\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-08T04:59:51.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 776, \"subscription_id\": 94}], \"subscription_id\": 94}, {\"id\": 799, \"json\": null, \"name\": \"Backlink Checker and Monitor\", \"default\": 1, \"position\": 4, \"sub_cat_id\": 1, \"default_name\": \"backlink\", \"feature_items\": [{\"id\": 1955, \"type\": \"input\", \"label\": \"Backlinks monitored per account\", \"value\": \"10000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"backlinks_per_account\", \"sub_feature_id\": 799, \"subscription_id\": 94}, {\"id\": 1956, \"type\": \"input\", \"label\": \"Backlinks monitored per project\", \"value\": \"1000\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"backlinks_per_project\", \"sub_feature_id\": 799, \"subscription_id\": 94}, {\"id\": 1957, \"type\": \"checkbox\", \"label\": \"Backlink Checker / Backlink Gap Analyzer: backlinks analyzed per report\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:55:59.000000Z\", \"sub_cat_id\": 1, \"updated_at\": \"2024-10-17T05:03:35.000000Z\", \"default_label\": \"backlinks_checker\", \"sub_feature_id\": 799, \"subscription_id\": 94}], \"subscription_id\": 94}]}",
      "sub_category": {
        "id": 1,
        "default_name": "seo",
        "name": "SEO"
      }
    },
    {
      "id": 314,
      "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
      "amount": 0,
      "sub_cat_id": 2,
      "is_active": 1,
      "subscription_id": 98,
      "sub_expiry_date": "2024-10-24 09:19:14",
      "subscription_json": "{\"id\": 98, \"name\": \"Free Social and Ads Plan\", \"price\": 0, \"default\": 0, \"is_free\": 1, \"is_hide\": 0, \"sub_type\": \"user\", \"validity\": \"7\", \"created_at\": \"2024-08-13T10:54:20.000000Z\", \"product_id\": \"prod_Qeba1BDeAJTQJB\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"stripe_json\": \"{\\\"id\\\": \\\"prod_Qeba1BDeAJTQJB\\\", \\\"url\\\": null, \\\"name\\\": \\\"Free trial social and ads\\\", \\\"type\\\": \\\"service\\\", \\\"active\\\": true, \\\"images\\\": [], \\\"object\\\": \\\"product\\\", \\\"created\\\": 1723546460, \\\"updated\\\": 1723546461, \\\"features\\\": [], \\\"livemode\\\": false, \\\"metadata\\\": [], \\\"tax_code\\\": null, \\\"shippable\\\": null, \\\"attributes\\\": [], \\\"unit_label\\\": null, \\\"description\\\": null, \\\"default_price\\\": null, \\\"marketing_features\\\": [], \\\"package_dimensions\\\": null, \\\"statement_descriptor\\\": null}\", \"feature_list\": {\"list\": [{\"value\": \"Test\", \"tooltip\": null, \"checkbox\": true}], \"label\": \"Business Class Features Plus+\"}, \"keyword_range\": {\"id\": 146, \"aed\": null, \"aud\": null, \"cad\": null, \"eur\": null, \"gbp\": null, \"inr\": \"0\", \"sgd\": null, \"usd\": \"0\", \"price\": 0, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"is_default\": 0, \"updated_at\": \"2024-10-17T04:59:51.000000Z\", \"stripe_json\": {\"id\": \"price_1QAloQSEf2SJnWHqqY4HTVJT\", \"type\": \"recurring\", \"active\": true, \"object\": \"price\", \"created\": 1729141190, \"product\": \"prod_Qeba1BDeAJTQJB\", \"currency\": \"usd\", \"livemode\": false, \"metadata\": [], \"nickname\": null, \"recurring\": {\"meter\": null, \"interval\": \"day\", \"usage_type\": \"licensed\", \"interval_count\": 7, \"aggregate_usage\": null, \"trial_period_days\": null}, \"lookup_key\": null, \"tiers_mode\": null, \"unit_amount\": 0, \"tax_behavior\": \"unspecified\", \"billing_scheme\": \"per_unit\", \"custom_unit_amount\": null, \"transform_quantity\": null, \"unit_amount_decimal\": \"0\"}, \"keyword_range\": null, \"subscription_id\": 98, \"is_stripe_default\": 0}, \"validity_type\": \"days\", \"is_sub_special\": 0, \"is_stripe_default\": 0, \"subscription_feature\": [{\"id\": 777, \"json\": null, \"name\": \"Analytics & Reporting\", \"default\": 1, \"position\": 9, \"sub_cat_id\": 2, \"default_name\": \"reporting\", \"feature_items\": [{\"id\": 1890, \"type\": \"checkbox\", \"label\": \"Daily Google Ads Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"daily_google_ads_reports\", \"sub_feature_id\": 777, \"subscription_id\": 98}, {\"id\": 1891, \"type\": \"checkbox\", \"label\": \"Daily Social Media Reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"daily_social_media_reports\", \"sub_feature_id\": 777, \"subscription_id\": 98}, {\"id\": 1892, \"type\": \"checkbox\", \"label\": \"Scheduled reports\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"scheduled_reports\", \"sub_feature_id\": 777, \"subscription_id\": 98}, {\"id\": 2361, \"type\": \"checkbox\", \"label\": \"Google Analytics & Search Console Integration\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-10-16T00:00:00.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"ga_or_gsc\", \"sub_feature_id\": 777, \"subscription_id\": 98}, {\"id\": 2362, \"type\": \"checkbox\", \"label\": \"Custom Report in PDF / XLS\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-10-16T00:00:00.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"custom_report_in_pdf_xls\", \"sub_feature_id\": 777, \"subscription_id\": 98}], \"subscription_id\": 98}, {\"id\": 778, \"json\": null, \"name\": \"Paid ads\", \"default\": 1, \"position\": 5, \"sub_cat_id\": 2, \"default_name\": \"paid_ads\", \"feature_items\": [{\"id\": 1893, \"type\": \"input\", \"label\": \"Facebook Ads\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"facebook_ads\", \"sub_feature_id\": 778, \"subscription_id\": 98}, {\"id\": 1894, \"type\": \"input\", \"label\": \"Google Ads\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"google_ads\", \"sub_feature_id\": 778, \"subscription_id\": 98}], \"subscription_id\": 98}, {\"id\": 779, \"json\": null, \"name\": \"Planner\", \"default\": 1, \"position\": 6, \"sub_cat_id\": 2, \"default_name\": \"planner\", \"feature_items\": [{\"id\": 1895, \"type\": \"input\", \"label\": \"Planner\", \"value\": \"50\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"planner\", \"sub_feature_id\": 779, \"subscription_id\": 98}, {\"id\": 1896, \"type\": \"checkbox\", \"label\": \"Post Limit per month\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"post_Limit_per_month\", \"sub_feature_id\": 779, \"subscription_id\": 98}], \"subscription_id\": 98}, {\"id\": 780, \"json\": null, \"name\": \"Teams & Integrations\", \"default\": 1, \"position\": 8, \"sub_cat_id\": 2, \"default_name\": \"teams\", \"feature_items\": [{\"id\": 1897, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 780, \"subscription_id\": 98}, {\"id\": 1898, \"type\": \"checkbox\", \"label\": \"White Label\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"white_label\", \"sub_feature_id\": 780, \"subscription_id\": 98}, {\"id\": 1899, \"type\": \"checkbox\", \"label\": \"Team Training\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"team_training\", \"sub_feature_id\": 780, \"subscription_id\": 98}, {\"id\": 1900, \"type\": \"checkbox\", \"label\": \"API\", \"value\": \"0\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"api\", \"sub_feature_id\": 780, \"subscription_id\": 98}], \"subscription_id\": 98}, {\"id\": 781, \"json\": null, \"name\": \"Social Media Profiles\", \"default\": 1, \"position\": 7, \"sub_cat_id\": 2, \"default_name\": \"social_media_profiles\", \"feature_items\": [{\"id\": 1901, \"type\": \"input\", \"label\": \"Brands\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"brands\", \"sub_feature_id\": 781, \"subscription_id\": 98}, {\"id\": 1902, \"type\": \"input\", \"label\": \"Facebook\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"facebook\", \"sub_feature_id\": 781, \"subscription_id\": 98}, {\"id\": 1903, \"type\": \"input\", \"label\": \"Instagram\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"instagram\", \"sub_feature_id\": 781, \"subscription_id\": 98}, {\"id\": 1904, \"type\": \"input\", \"label\": \"LinkedIn\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"linked_in\", \"sub_feature_id\": 781, \"subscription_id\": 98}, {\"id\": 1996, \"type\": \"input\", \"label\": \"YouTube\", \"value\": \"5\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-09-13T04:19:27.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"youtube\", \"sub_feature_id\": 781, \"subscription_id\": 98}], \"subscription_id\": 98}, {\"id\": 782, \"json\": null, \"name\": \"Account features\", \"default\": 1, \"position\": 1, \"sub_cat_id\": 2, \"default_name\": \"account_features\", \"feature_items\": [{\"id\": 1905, \"type\": \"input\", \"label\": \"Projects\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"projects\", \"sub_feature_id\": 782, \"subscription_id\": 98}, {\"id\": 1906, \"type\": \"input\", \"label\": \"Team members\", \"value\": \"1\", \"default\": 1, \"tooltip\": null, \"created_at\": \"2024-08-13T10:54:21.000000Z\", \"sub_cat_id\": 2, \"updated_at\": \"2024-10-17T05:03:54.000000Z\", \"default_label\": \"team_members\", \"sub_feature_id\": 782, \"subscription_id\": 98}], \"subscription_id\": 98}]}",
      "sub_category": {
        "id": 2,
        "default_name": "social_and_ads",
        "name": "Social and ads"
      }
    }
  ]
}

export const stateDataList = [
  {
    "id": 20462,
    "name": "Maharashtra",
    "country_code": "IN"
  },
  {
    "id": 20460,
    "name": "Karnataka",
    "country_code": "IN"
  },
  {
    "id": 20469,
    "name": "Tamil Nadu",
    "country_code": "IN"
  },
  {
    "id": 20471,
    "name": "Uttar Pradesh",
    "country_code": "IN"
  },
  {
    "id": 9061642,
    "name": "Telangana",
    "country_code": "IN"
  },
  {
    "id": 20472,
    "name": "West Bengal",
    "country_code": "IN"
  },
  {
    "id": 20457,
    "name": "Gujarat",
    "country_code": "IN"
  },
  {
    "id": 20468,
    "name": "Rajasthan",
    "country_code": "IN"
  },
  {
    "id": 20464,
    "name": "Madhya Pradesh",
    "country_code": "IN"
  },
  {
    "id": 20458,
    "name": "Haryana",
    "country_code": "IN"
  },
  {
    "id": 20455,
    "name": "Bihar",
    "country_code": "IN"
  },
  {
    "id": 20461,
    "name": "Kerala",
    "country_code": "IN"
  },
  {
    "id": 20466,
    "name": "Punjab",
    "country_code": "IN"
  },
  {
    "id": 20453,
    "name": "Andhra Pradesh",
    "country_code": "IN"
  },
  {
    "id": 20454,
    "name": "Assam",
    "country_code": "IN"
  },
  {
    "id": 20465,
    "name": "Odisha",
    "country_code": "IN"
  },
  {
    "id": 21341,
    "name": "Uttarakhand",
    "country_code": "IN"
  },
  {
    "id": 21336,
    "name": "Jharkhand",
    "country_code": "IN"
  },
  {
    "id": 21334,
    "name": "Chhattisgarh",
    "country_code": "IN"
  },
  {
    "id": 21335,
    "name": "Himachal Pradesh",
    "country_code": "IN"
  },
  {
    "id": 20459,
    "name": "Jammu and Kashmir",
    "country_code": "IN"
  },
  {
    "id": 21268,
    "name": "Goa",
    "country_code": "IN"
  },
  {
    "id": 20463,
    "name": "Meghalaya",
    "country_code": "IN"
  },
  {
    "id": 21337,
    "name": "Manipur",
    "country_code": "IN"
  },
  {
    "id": 21338,
    "name": "Mizoram",
    "country_code": "IN"
  },
  {
    "id": 20470,
    "name": "Tripura",
    "country_code": "IN"
  },
  {
    "id": 21339,
    "name": "Nagaland",
    "country_code": "IN"
  },
  {
    "id": 21289,
    "name": "Arunachal Pradesh",
    "country_code": "IN"
  },
  {
    "id": 21340,
    "name": "Sikkim",
    "country_code": "IN"
  }
]

export const countryDataList = [
  {
    "id": 2840,
    "name": "United States",
    "country_code": "US"
  },
  {
    "id": 2826,
    "name": "United Kingdom",
    "country_code": "GB"
  },
  {
    "id": 2036,
    "name": "Australia",
    "country_code": "AU"
  },
  {
    "id": 2356,
    "name": "India",
    "country_code": "IN"
  },
  {
    "id": 2702,
    "name": "Singapore",
    "country_code": "SG"
  },
  {
    "id": 2784,
    "name": "United Arab Emirates",
    "country_code": "AE"
  },
  {
    "id": 2004,
    "name": "Afghanistan",
    "country_code": "AF"
  },
  {
    "id": 2008,
    "name": "Albania",
    "country_code": "AL"
  },
  {
    "id": 2012,
    "name": "Algeria",
    "country_code": "DZ"
  },
  {
    "id": 2016,
    "name": "American Samoa",
    "country_code": "AS"
  },
  {
    "id": 2020,
    "name": "Andorra",
    "country_code": "AD"
  },
  {
    "id": 2024,
    "name": "Angola",
    "country_code": "AO"
  },
  {
    "id": 2660,
    "name": "Anguilla",
    "country_code": "AI"
  },
  {
    "id": 2010,
    "name": "Antarctica",
    "country_code": "AQ"
  },
  {
    "id": 2028,
    "name": "Antigua and Barbuda",
    "country_code": "AG"
  },
  {
    "id": 2032,
    "name": "Argentina",
    "country_code": "AR"
  },
  {
    "id": 2051,
    "name": "Armenia",
    "country_code": "AM"
  },
  {
    "id": 2533,
    "name": "Aruba",
    "country_code": "AW"
  },
  {
    "id": 2040,
    "name": "Austria",
    "country_code": "AT"
  },
  {
    "id": 2031,
    "name": "Azerbaijan",
    "country_code": "AZ"
  },
  {
    "id": 2048,
    "name": "Bahrain",
    "country_code": "BH"
  },
  {
    "id": 2050,
    "name": "Bangladesh",
    "country_code": "BD"
  },
  {
    "id": 2052,
    "name": "Barbados",
    "country_code": "BB"
  },
  {
    "id": 2112,
    "name": "Belarus",
    "country_code": "BY"
  },
  {
    "id": 2056,
    "name": "Belgium",
    "country_code": "BE"
  },
  {
    "id": 2084,
    "name": "Belize",
    "country_code": "BZ"
  },
  {
    "id": 2204,
    "name": "Benin",
    "country_code": "BJ"
  },
  {
    "id": 2060,
    "name": "Bermuda",
    "country_code": "BM"
  },
  {
    "id": 2064,
    "name": "Bhutan",
    "country_code": "BT"
  },
  {
    "id": 2068,
    "name": "Bolivia",
    "country_code": "BO"
  },
  {
    "id": 2070,
    "name": "Bosnia and Herzegovina",
    "country_code": "BA"
  },
  {
    "id": 2072,
    "name": "Botswana",
    "country_code": "BW"
  },
  {
    "id": 2074,
    "name": "Bouvet Island",
    "country_code": "BV"
  },
  {
    "id": 2076,
    "name": "Brazil",
    "country_code": "BR"
  },
  {
    "id": 2086,
    "name": "British Indian Ocean Territory",
    "country_code": "IO"
  },
  {
    "id": 2092,
    "name": "British Virgin Islands",
    "country_code": "VG"
  },
  {
    "id": 2096,
    "name": "Brunei",
    "country_code": "BN"
  },
  {
    "id": 2100,
    "name": "Bulgaria",
    "country_code": "BG"
  },
  {
    "id": 2854,
    "name": "Burkina Faso",
    "country_code": "BF"
  },
  {
    "id": 2108,
    "name": "Burundi",
    "country_code": "BI"
  },
  {
    "id": 2116,
    "name": "Cambodia",
    "country_code": "KH"
  },
  {
    "id": 2120,
    "name": "Cameroon",
    "country_code": "CM"
  },
  {
    "id": 2124,
    "name": "Canada",
    "country_code": "CA"
  },
  {
    "id": 2132,
    "name": "Cape Verde",
    "country_code": "CV"
  },
  {
    "id": 2535,
    "name": "Caribbean Netherlands",
    "country_code": "BQ"
  },
  {
    "id": 2136,
    "name": "Cayman Islands",
    "country_code": "KY"
  },
  {
    "id": 2140,
    "name": "Central African Republic",
    "country_code": "CF"
  },
  {
    "id": 2148,
    "name": "Chad",
    "country_code": "TD"
  },
  {
    "id": 2152,
    "name": "Chile",
    "country_code": "CL"
  },
  {
    "id": 2156,
    "name": "China",
    "country_code": "CN"
  },
  {
    "id": 2162,
    "name": "Christmas Island",
    "country_code": "CX"
  },
  {
    "id": 2166,
    "name": "Cocos (Keeling) Islands",
    "country_code": "CC"
  },
  {
    "id": 2170,
    "name": "Colombia",
    "country_code": "CO"
  },
  {
    "id": 2174,
    "name": "Comoros",
    "country_code": "KM"
  },
  {
    "id": 2184,
    "name": "Cook Islands",
    "country_code": "CK"
  },
  {
    "id": 2188,
    "name": "Costa Rica",
    "country_code": "CR"
  },
  {
    "id": 2384,
    "name": "Cote d'Ivoire",
    "country_code": "CI"
  },
  {
    "id": 2191,
    "name": "Croatia",
    "country_code": "HR"
  },
  {
    "id": 2531,
    "name": "Curacao",
    "country_code": "CW"
  },
  {
    "id": 2196,
    "name": "Cyprus",
    "country_code": "CY"
  },
  {
    "id": 2203,
    "name": "Czechia",
    "country_code": "CZ"
  },
  {
    "id": 2180,
    "name": "Democratic Republic of the Congo",
    "country_code": "CD"
  },
  {
    "id": 2208,
    "name": "Denmark",
    "country_code": "DK"
  },
  {
    "id": 2262,
    "name": "Djibouti",
    "country_code": "DJ"
  },
  {
    "id": 2212,
    "name": "Dominica",
    "country_code": "DM"
  },
  {
    "id": 2214,
    "name": "Dominican Republic",
    "country_code": "DO"
  },
  {
    "id": 2218,
    "name": "Ecuador",
    "country_code": "EC"
  },
  {
    "id": 2818,
    "name": "Egypt",
    "country_code": "EG"
  },
  {
    "id": 2222,
    "name": "El Salvador",
    "country_code": "SV"
  },
  {
    "id": 2226,
    "name": "Equatorial Guinea",
    "country_code": "GQ"
  },
  {
    "id": 2232,
    "name": "Eritrea",
    "country_code": "ER"
  },
  {
    "id": 2233,
    "name": "Estonia",
    "country_code": "EE"
  },
  {
    "id": 2231,
    "name": "Ethiopia",
    "country_code": "ET"
  },
  {
    "id": 2238,
    "name": "Falkland Islands (Islas Malvinas)",
    "country_code": "FK"
  },
  {
    "id": 2234,
    "name": "Faroe Islands",
    "country_code": "FO"
  },
  {
    "id": 2583,
    "name": "Federated States of Micronesia",
    "country_code": "FM"
  },
  {
    "id": 2242,
    "name": "Fiji",
    "country_code": "FJ"
  },
  {
    "id": 2246,
    "name": "Finland",
    "country_code": "FI"
  },
  {
    "id": 2250,
    "name": "France",
    "country_code": "FR"
  },
  {
    "id": 2254,
    "name": "French Guiana",
    "country_code": "GF"
  },
  {
    "id": 2258,
    "name": "French Polynesia",
    "country_code": "PF"
  },
  {
    "id": 2260,
    "name": "French Southern and Antarctic Lands",
    "country_code": "TF"
  },
  {
    "id": 2266,
    "name": "Gabon",
    "country_code": "GA"
  },
  {
    "id": 2268,
    "name": "Georgia",
    "country_code": "GE"
  },
  {
    "id": 2276,
    "name": "Germany",
    "country_code": "DE"
  },
  {
    "id": 2288,
    "name": "Ghana",
    "country_code": "GH"
  },
  {
    "id": 2292,
    "name": "Gibraltar",
    "country_code": "GI"
  },
  {
    "id": 2300,
    "name": "Greece",
    "country_code": "GR"
  },
  {
    "id": 2304,
    "name": "Greenland",
    "country_code": "GL"
  },
  {
    "id": 2308,
    "name": "Grenada",
    "country_code": "GD"
  },
  {
    "id": 2312,
    "name": "Guadeloupe",
    "country_code": "GP"
  },
  {
    "id": 2316,
    "name": "Guam",
    "country_code": "GU"
  },
  {
    "id": 2320,
    "name": "Guatemala",
    "country_code": "GT"
  },
  {
    "id": 2831,
    "name": "Guernsey",
    "country_code": "GG"
  },
  {
    "id": 2324,
    "name": "Guinea",
    "country_code": "GN"
  },
  {
    "id": 2624,
    "name": "Guinea-Bissau",
    "country_code": "GW"
  },
  {
    "id": 2328,
    "name": "Guyana",
    "country_code": "GY"
  },
  {
    "id": 2332,
    "name": "Haiti",
    "country_code": "HT"
  },
  {
    "id": 2334,
    "name": "Heard Island and McDonald Islands",
    "country_code": "HM"
  },
  {
    "id": 2340,
    "name": "Honduras",
    "country_code": "HN"
  },
  {
    "id": 2344,
    "name": "Hong Kong",
    "country_code": "HK"
  },
  {
    "id": 2348,
    "name": "Hungary",
    "country_code": "HU"
  },
  {
    "id": 2352,
    "name": "Iceland",
    "country_code": "IS"
  },
  {
    "id": 2360,
    "name": "Indonesia",
    "country_code": "ID"
  },
  {
    "id": 2368,
    "name": "Iraq",
    "country_code": "IQ"
  },
  {
    "id": 2372,
    "name": "Ireland",
    "country_code": "IE"
  },
  {
    "id": 2376,
    "name": "Israel",
    "country_code": "IL"
  },
  {
    "id": 2380,
    "name": "Italy",
    "country_code": "IT"
  },
  {
    "id": 2388,
    "name": "Jamaica",
    "country_code": "JM"
  },
  {
    "id": 2392,
    "name": "Japan",
    "country_code": "JP"
  },
  {
    "id": 2832,
    "name": "Jersey",
    "country_code": "JE"
  },
  {
    "id": 2400,
    "name": "Jordan",
    "country_code": "JO"
  },
  {
    "id": 2398,
    "name": "Kazakhstan",
    "country_code": "KZ"
  },
  {
    "id": 2404,
    "name": "Kenya",
    "country_code": "KE"
  },
  {
    "id": 2296,
    "name": "Kiribati",
    "country_code": "KI"
  },
  {
    "id": 2900,
    "name": "Kosovo",
    "country_code": "XK"
  },
  {
    "id": 2414,
    "name": "Kuwait",
    "country_code": "KW"
  },
  {
    "id": 2417,
    "name": "Kyrgyzstan",
    "country_code": "KG"
  },
  {
    "id": 2418,
    "name": "Laos",
    "country_code": "LA"
  },
  {
    "id": 2428,
    "name": "Latvia",
    "country_code": "LV"
  },
  {
    "id": 2422,
    "name": "Lebanon",
    "country_code": "LB"
  },
  {
    "id": 2426,
    "name": "Lesotho",
    "country_code": "LS"
  },
  {
    "id": 2430,
    "name": "Liberia",
    "country_code": "LR"
  },
  {
    "id": 2434,
    "name": "Libya",
    "country_code": "LY"
  },
  {
    "id": 2438,
    "name": "Liechtenstein",
    "country_code": "LI"
  },
  {
    "id": 2440,
    "name": "Lithuania",
    "country_code": "LT"
  },
  {
    "id": 2442,
    "name": "Luxembourg",
    "country_code": "LU"
  },
  {
    "id": 2446,
    "name": "Macau",
    "country_code": "MO"
  },
  {
    "id": 2807,
    "name": "Macedonia (FYROM)",
    "country_code": "MK"
  },
  {
    "id": 2450,
    "name": "Madagascar",
    "country_code": "MG"
  },
  {
    "id": 2454,
    "name": "Malawi",
    "country_code": "MW"
  },
  {
    "id": 2458,
    "name": "Malaysia",
    "country_code": "MY"
  },
  {
    "id": 2462,
    "name": "Maldives",
    "country_code": "MV"
  },
  {
    "id": 2466,
    "name": "Mali",
    "country_code": "ML"
  },
  {
    "id": 2470,
    "name": "Malta",
    "country_code": "MT"
  },
  {
    "id": 2584,
    "name": "Marshall Islands",
    "country_code": "MH"
  },
  {
    "id": 2474,
    "name": "Martinique",
    "country_code": "MQ"
  },
  {
    "id": 2478,
    "name": "Mauritania",
    "country_code": "MR"
  },
  {
    "id": 2480,
    "name": "Mauritius",
    "country_code": "MU"
  },
  {
    "id": 2175,
    "name": "Mayotte",
    "country_code": "YT"
  },
  {
    "id": 2484,
    "name": "Mexico",
    "country_code": "MX"
  },
  {
    "id": 2498,
    "name": "Moldova",
    "country_code": "MD"
  },
  {
    "id": 2492,
    "name": "Monaco",
    "country_code": "MC"
  },
  {
    "id": 2496,
    "name": "Mongolia",
    "country_code": "MN"
  },
  {
    "id": 2499,
    "name": "Montenegro",
    "country_code": "ME"
  },
  {
    "id": 2500,
    "name": "Montserrat",
    "country_code": "MS"
  },
  {
    "id": 2504,
    "name": "Morocco",
    "country_code": "MA"
  },
  {
    "id": 2508,
    "name": "Mozambique",
    "country_code": "MZ"
  },
  {
    "id": 2104,
    "name": "Myanmar (Burma)",
    "country_code": "MM"
  },
  {
    "id": 2516,
    "name": "Namibia",
    "country_code": "NA"
  },
  {
    "id": 2520,
    "name": "Nauru",
    "country_code": "NR"
  },
  {
    "id": 2524,
    "name": "Nepal",
    "country_code": "NP"
  },
  {
    "id": 2528,
    "name": "Netherlands",
    "country_code": "NL"
  },
  {
    "id": 2530,
    "name": "Netherlands Antilles",
    "country_code": "BQ"
  },
  {
    "id": 2540,
    "name": "New Caledonia",
    "country_code": "NC"
  },
  {
    "id": 2554,
    "name": "New Zealand",
    "country_code": "NZ"
  },
  {
    "id": 2558,
    "name": "Nicaragua",
    "country_code": "NI"
  },
  {
    "id": 2562,
    "name": "Niger",
    "country_code": "NE"
  },
  {
    "id": 2566,
    "name": "Nigeria",
    "country_code": "NG"
  },
  {
    "id": 2570,
    "name": "Niue",
    "country_code": "NU"
  },
  {
    "id": 2574,
    "name": "Norfolk Island",
    "country_code": "NF"
  },
  {
    "id": 2580,
    "name": "Northern Mariana Islands",
    "country_code": "MP"
  },
  {
    "id": 2578,
    "name": "Norway",
    "country_code": "NO"
  },
  {
    "id": 2512,
    "name": "Oman",
    "country_code": "OM"
  },
  {
    "id": 2586,
    "name": "Pakistan",
    "country_code": "PK"
  },
  {
    "id": 2585,
    "name": "Palau",
    "country_code": "PW"
  },
  {
    "id": 2275,
    "name": "Palestine",
    "country_code": "PS"
  },
  {
    "id": 2591,
    "name": "Panama",
    "country_code": "PA"
  },
  {
    "id": 2598,
    "name": "Papua New Guinea",
    "country_code": "PG"
  },
  {
    "id": 2600,
    "name": "Paraguay",
    "country_code": "PY"
  },
  {
    "id": 2604,
    "name": "Peru",
    "country_code": "PE"
  },
  {
    "id": 2608,
    "name": "Philippines",
    "country_code": "PH"
  },
  {
    "id": 2612,
    "name": "Pitcairn Islands",
    "country_code": "PN"
  },
  {
    "id": 2616,
    "name": "Poland",
    "country_code": "PL"
  },
  {
    "id": 2620,
    "name": "Portugal",
    "country_code": "PT"
  },
  {
    "id": 2630,
    "name": "Puerto Rico",
    "country_code": "PR"
  },
  {
    "id": 2634,
    "name": "Qatar",
    "country_code": "QA"
  },
  {
    "id": 2178,
    "name": "Republic of the Congo",
    "country_code": "CG"
  },
  {
    "id": 2638,
    "name": "Reunion",
    "country_code": "RE"
  },
  {
    "id": 2642,
    "name": "Romania",
    "country_code": "RO"
  },
  {
    "id": 2643,
    "name": "Russia",
    "country_code": "RU"
  },
  {
    "id": 2646,
    "name": "Rwanda",
    "country_code": "RW"
  },
  {
    "id": 2654,
    "name": "Saint Helena, Ascension and Tristan da Cunha",
    "country_code": "SH"
  },
  {
    "id": 2659,
    "name": "Saint Kitts and Nevis",
    "country_code": "KN"
  },
  {
    "id": 2662,
    "name": "Saint Lucia",
    "country_code": "LC"
  },
  {
    "id": 2666,
    "name": "Saint Pierre and Miquelon",
    "country_code": "PM"
  },
  {
    "id": 2670,
    "name": "Saint Vincent and the Grenadines",
    "country_code": "VC"
  },
  {
    "id": 2882,
    "name": "Samoa",
    "country_code": "WS"
  },
  {
    "id": 2674,
    "name": "San Marino",
    "country_code": "SM"
  },
  {
    "id": 2678,
    "name": "Sao Tome and Principe",
    "country_code": "ST"
  },
  {
    "id": 2682,
    "name": "Saudi Arabia",
    "country_code": "SA"
  },
  {
    "id": 2686,
    "name": "Senegal",
    "country_code": "SN"
  },
  {
    "id": 2688,
    "name": "Serbia",
    "country_code": "RS"
  },
  {
    "id": 2690,
    "name": "Seychelles",
    "country_code": "SC"
  },
  {
    "id": 2694,
    "name": "Sierra Leone",
    "country_code": "SL"
  },
  {
    "id": 2534,
    "name": "Sint Maarten",
    "country_code": "SX"
  },
  {
    "id": 2703,
    "name": "Slovakia",
    "country_code": "SK"
  },
  {
    "id": 2705,
    "name": "Slovenia",
    "country_code": "SI"
  },
  {
    "id": 2090,
    "name": "Solomon Islands",
    "country_code": "SB"
  },
  {
    "id": 2706,
    "name": "Somalia",
    "country_code": "SO"
  },
  {
    "id": 2710,
    "name": "South Africa",
    "country_code": "ZA"
  },
  {
    "id": 2239,
    "name": "South Georgia and the South Sandwich Islands",
    "country_code": "GS"
  },
  {
    "id": 2410,
    "name": "South Korea",
    "country_code": "KR"
  },
  {
    "id": 2724,
    "name": "Spain",
    "country_code": "ES"
  },
  {
    "id": 2144,
    "name": "Sri Lanka",
    "country_code": "LK"
  },
  {
    "id": 2740,
    "name": "Suriname",
    "country_code": "SR"
  },
  {
    "id": 2744,
    "name": "Svalbard and Jan Mayen",
    "country_code": "SJ"
  },
  {
    "id": 2748,
    "name": "Swaziland",
    "country_code": "SZ"
  },
  {
    "id": 2752,
    "name": "Sweden",
    "country_code": "SE"
  },
  {
    "id": 2756,
    "name": "Switzerland",
    "country_code": "CH"
  },
  {
    "id": 2158,
    "name": "Taiwan",
    "country_code": "TW"
  },
  {
    "id": 2762,
    "name": "Tajikistan",
    "country_code": "TJ"
  },
  {
    "id": 2834,
    "name": "Tanzania",
    "country_code": "TZ"
  },
  {
    "id": 2764,
    "name": "Thailand",
    "country_code": "TH"
  },
  {
    "id": 2044,
    "name": "The Bahamas",
    "country_code": "BS"
  },
  {
    "id": 2270,
    "name": "The Gambia",
    "country_code": "GM"
  },
  {
    "id": 2626,
    "name": "Timor-Leste",
    "country_code": "TL"
  },
  {
    "id": 2768,
    "name": "Togo",
    "country_code": "TG"
  },
  {
    "id": 2772,
    "name": "Tokelau",
    "country_code": "TK"
  },
  {
    "id": 2776,
    "name": "Tonga",
    "country_code": "TO"
  },
  {
    "id": 2780,
    "name": "Trinidad and Tobago",
    "country_code": "TT"
  },
  {
    "id": 2788,
    "name": "Tunisia",
    "country_code": "TN"
  },
  {
    "id": 2792,
    "name": "Turkey",
    "country_code": "TR"
  },
  {
    "id": 2795,
    "name": "Turkmenistan",
    "country_code": "TM"
  },
  {
    "id": 2796,
    "name": "Turks and Caicos Islands",
    "country_code": "TC"
  },
  {
    "id": 2798,
    "name": "Tuvalu",
    "country_code": "TV"
  },
  {
    "id": 2850,
    "name": "U.S. Virgin Islands",
    "country_code": "VI"
  },
  {
    "id": 2800,
    "name": "Uganda",
    "country_code": "UG"
  },
  {
    "id": 2804,
    "name": "Ukraine",
    "country_code": "UA"
  },
  {
    "id": 2581,
    "name": "United States Minor Outlying Islands",
    "country_code": "UM"
  },
  {
    "id": 2858,
    "name": "Uruguay",
    "country_code": "UY"
  },
  {
    "id": 2860,
    "name": "Uzbekistan",
    "country_code": "UZ"
  },
  {
    "id": 2548,
    "name": "Vanuatu",
    "country_code": "VU"
  },
  {
    "id": 2336,
    "name": "Vatican City",
    "country_code": "VA"
  },
  {
    "id": 2862,
    "name": "Venezuela",
    "country_code": "VE"
  },
  {
    "id": 2704,
    "name": "Vietnam",
    "country_code": "VN"
  },
  {
    "id": 2876,
    "name": "Wallis and Futuna",
    "country_code": "WF"
  },
  {
    "id": 2732,
    "name": "Western Sahara",
    "country_code": "EH"
  },
  {
    "id": 2887,
    "name": "Yemen",
    "country_code": "YE"
  },
  {
    "id": 2894,
    "name": "Zambia",
    "country_code": "ZM"
  },
  {
    "id": 2716,
    "name": "Zimbabwe",
    "country_code": "ZW"
  }
]