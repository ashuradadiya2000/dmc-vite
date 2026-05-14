export const clientUserData = {
  "id": "b2e86950-deba-4e55",
  "first_name": "Ganesh",
  "last_name": "Shete",
  "email": "tools@gbim.com",
  "phone": "9833627726",
  "phone_code": "91",
  "profile_picture": "20241014040818.jpg",
  "google_id": "112103848579665825921",
  "is_active": 1,
  "parent_id": null,
  "is_admin": 2,
  "stripe_customer_id": "cus_OTfdidj6lIBC8a",
  "subscription_id": 12,
  "sub_purchase_date": "2023-08-19 00:00:00",
  "subscription_expiry": "2024-10-05 11:08:52",
  "subscription_json": {
    "id": 12,
    "name": "Special",
    "price": 0,
    "default": 0,
    "validity": "1",
    "created_at": "2023-10-05T11:08:22.000000Z",
    "product_id": "prod_OlM8RroYFEDibx",
    "updated_at": "2023-10-05T11:09:13.000000Z",
    "stripe_json": "{\"id\": \"prod_OlM8RroYFEDibx\", \"url\": null, \"name\": \"Special\", \"type\": \"service\", \"active\": true, \"images\": [], \"object\": \"product\", \"created\": 1696504103, \"updated\": 1696504117, \"features\": [], \"livemode\": true, \"metadata\": [], \"tax_code\": null, \"shippable\": null, \"attributes\": [], \"unit_label\": null, \"description\": null, \"default_price\": null, \"package_dimensions\": null, \"statement_descriptor\": null}",
    "keyword_range": {
      "id": 27,
      "price": 199,
      "created_at": "2023-10-05T11:08:23.000000Z",
      "is_default": 0,
      "updated_at": "2023-10-05T11:09:13.000000Z",
      "stripe_json": {
        "id": "price_1NxpPnSAr3TNkoEHh1pLYTzH",
        "type": "recurring",
        "active": true,
        "object": "price",
        "created": 1696504103,
        "product": "prod_OlM8RroYFEDibx",
        "currency": "inr",
        "livemode": true,
        "metadata": [],
        "nickname": null,
        "recurring": {
          "interval": "month",
          "usage_type": "licensed",
          "interval_count": 1,
          "aggregate_usage": null,
          "trial_period_days": null
        },
        "lookup_key": null,
        "tiers_mode": null,
        "unit_amount": 19900,
        "tax_behavior": "unspecified",
        "billing_scheme": "per_unit",
        "custom_unit_amount": null,
        "transform_quantity": null,
        "unit_amount_decimal": "19900"
      },
      "keyword_range": 15000,
      "subscription_id": 12,
      "is_stripe_default": true
    },
    "validity_type": "monthly",
    "is_stripe_default": true,
    "subscription_feature": [
      {
        "id": 393,
        "json": null,
        "name": "Rank Tracker",
        "default": 1,
        "position": 1,
        "default_name": "rank_tracker",
        "feature_items": [
          {
            "id": 599,
            "type": "input",
            "label": "Check Frequency",
            "value": "daily",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "check_frequency",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 600,
            "type": "input",
            "label": "Search engines (targets)",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "search_engines",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 601,
            "type": "checkbox",
            "label": "Keyword Metrics",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_metrics",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 602,
            "type": "checkbox",
            "label": "Keyword Grouping",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_grouping",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 603,
            "type": "checkbox",
            "label": "Segmentation With Tags",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "segmentation_with_tags",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 604,
            "type": "input",
            "label": "Competitor Tracking",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "competitor_tracking",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 605,
            "type": "checkbox",
            "label": "Keyword Research Tools",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_research_tools",
            "sub_feature_id": 393,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 394,
        "json": null,
        "name": "Teams",
        "default": 1,
        "position": 2,
        "default_name": "teams",
        "feature_items": [
          {
            "id": 606,
            "type": "input",
            "label": "Team members",
            "value": "30",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "team_members",
            "sub_feature_id": 394,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 395,
        "json": null,
        "name": "On Page / Website Audit",
        "default": 1,
        "position": 3,
        "default_name": "on_page_website_audit",
        "feature_items": [
          {
            "id": 607,
            "type": "input",
            "label": "Projects",
            "value": "1",
            "default": 100,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "projects",
            "sub_feature_id": 395,
            "subscription_id": 71
          },
          {
            "id": 608,
            "type": "input",
            "label": "Pages to crawl per month",
            "value": "10000",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "pages_to_crawl_per_month",
            "sub_feature_id": 395,
            "subscription_id": 71
          },
          {
            "id": 609,
            "type": "input",
            "label": "Pages to crawl per project",
            "value": "1000",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "pages_to_crawl_per_project",
            "sub_feature_id": 395,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 396,
        "json": null,
        "name": "Additional Features",
        "default": 1,
        "position": 4,
        "default_name": "additional_features",
        "feature_items": [
          {
            "id": 610,
            "type": "checkbox",
            "label": "Google Analytics & Search Console Integration",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "ga_or_gsc",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 611,
            "type": "checkbox",
            "label": "White Label",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "white_label",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 612,
            "type": "checkbox",
            "label": "Custom Report in PDF / XLS",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "custom_report_in_pdf_xls",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 613,
            "type": "checkbox",
            "label": "Team Training",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "team_training",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 614,
            "type": "checkbox",
            "label": "API",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "api",
            "sub_feature_id": 396,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 397,
        "json": null,
        "name": "Reporting",
        "default": 1,
        "position": 5,
        "default_name": "reporting",
        "feature_items": [
          {
            "id": 615,
            "type": "checkbox",
            "label": "Daily Keywords Tracking Reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_keywords_tracking_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 616,
            "type": "checkbox",
            "label": "Daily Google Ads Reports",
            "value": "0",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_google_ads_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 617,
            "type": "checkbox",
            "label": "Daily Social Media Reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_social_media_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 618,
            "type": "checkbox",
            "label": "Scheduled reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "scheduled_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 398,
        "json": null,
        "name": "Performance Marketing",
        "default": 1,
        "position": 6,
        "default_name": "performance_marketing",
        "feature_items": [
          {
            "id": 619,
            "type": "input",
            "label": "Management of all your brands’ Meta Ads accounts",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "mng_meta_ads_accounts",
            "sub_feature_id": 398,
            "subscription_id": 71
          },
          {
            "id": 620,
            "type": "input",
            "label": "Management of all your brands’ Google Ads accounts",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "mng_google_ads_accounts",
            "sub_feature_id": 398,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      }
    ]
  },
  "email_verified_at": "2023-08-19 04:06:13",
  "created_at": "2023-08-19T04:06:13.000000Z",
  "updated_at": "2024-10-24T06:38:16.000000Z",
  "country_id": 2356,
  "address": "1404, Rupa Solitaire, Millennium Business Park, Mahape",
  "gst": "27AADCG7917N1Z2",
  "city": "Navi New york",
  "pincode": "400710",
  "state_id": 20462,
  "company_name": "DEMO Technologies Pvt Ltd",
  "time_zone": null,
  "mail_status": 1,
  "mail_notification": 1,
  "keyword_count": 1096,
  "api_key": "dm_api_key_0qEdaoMQRIAjWiHGyd3G3naypSNbFM",
  "is_coupon": 0,
  "audit_count": 9576,
  "backlink_count": 110839,
  "schedule_count": 0,
  "desiganation": [
    "admin"
  ],
  "permissionList": [
    "white_label",
    "add_project",
    "backlinks",
    "facebook",
    "google_ads",
    "api",
    "keyword_ranking",
    "google_analytics",
    "website_audit",
    "linkedin",
    "facebook_ads",
    "team_and_users",
    "plan",
    "billing_and_invoices",
    "dm_captain_ai",
    "wp_billing",
    "instagram",
    "youtube",
    "planner",
    "gsc"
  ],
  "profile_url": "https://online.dmcockpit.com/backend/uploads/user/20241014040818.jpg",
  "project_assigns": [{
    "id": 5647,
    "user_id": "a40b015b-bb62-43cf-aee5-37a4224d43a1",
    "project_id": "b2e86950-deba-4e55-abca-5141654ee329",
    "created_at": "2024-10-14T10:06:37.000000Z",
    "updated_at": "2024-10-14T10:06:37.000000Z"
  }],
  "user_notification": {
    "id": 10,
    "user_id": "cd2dedab-32e6-4505-afaa-e8c3cbfd0895",
    "daily_key_ranking": 1,
    "weekly_key_ranking": 0,
    "google_ads_daily_report": 1,
    "google_ads_weekly_report": 0,
    "seo_audi_report": 1,
    "created_at": "2024-03-08T06:32:01.000000Z",
    "updated_at": "2024-09-30T07:28:39.000000Z"
  }
}

export const updatePermissions = {
  "access_and_control_options": [
    {
      "id": "1eca2db2-288f-4b4a-b254-eff6dc3064c3",
      "name": "add_project",
      "display_name": "Add Project",
      "parent_name": "access_and_control_options",
      "created_at": "2024-02-29T04:59:08.000000Z"
    },
    {
      "id": "93ddffb1-fc5d-41dc-ae78-0869a092dfaa",
      "name": "billing_and_invoices",
      "display_name": "Billing And Invoices",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "90e54aae-92b0-4114-b929-e860edb0685c",
      "name": "plan",
      "display_name": "Plan",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "7c70624a-4563-49f3-835c-29ece6ac8b36",
      "name": "team_and_users",
      "display_name": "Team And Users",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "35b56825-3323-4340-8c97-5367eb202191",
      "name": "api",
      "display_name": "API",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "0d2666bf-fc91-48e0-830c-2d427b6fe1f0",
      "name": "white_label",
      "display_name": "White Label",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-27T08:55:56.000000Z"
    }
  ],
  "Ads": [
    {
      "id": "71ee8534-9507-4b4b-a2bf-8f5375ae7e90",
      "name": "facebook_ads",
      "display_name": "Facebook Ads",
      "parent_name": "Ads",
      "created_at": "2024-09-27T08:55:57.000000Z"
    },
    {
      "id": "2d63178e-ead8-49a3-85ab-76fc58acd256",
      "name": "google_ads",
      "display_name": "Google Ads",
      "parent_name": "Ads",
      "created_at": "2024-02-29T04:59:08.000000Z"
    }
  ],
  "ai": [
    {
      "id": "a222fd7b-ea1f-4ead-adca-ddac9f3174c8",
      "name": "wp_ai_chatbot",
      "display_name": "Whatsapp Ai Chatbot",
      "parent_name": "ai",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "aa62a1b1-63e1-44a3-b908-deb99659db62",
      "name": "wp_billing",
      "display_name": "Whatsapp Billing",
      "parent_name": "ai",
      "created_at": "2024-09-27T08:55:56.000000Z"
    }
  ],
  "analytics_traffic": [
    {
      "id": "44c45643-710d-4a24-9c70-94ab269f464e",
      "name": "google_analytics",
      "display_name": "Google Analytics",
      "parent_name": "analytics_traffic",
      "created_at": "2024-02-29T04:59:08.000000Z"
    },
    {
      "id": "f6856b4c-da5d-47be-95b5-5a4c914c5f19",
      "name": "gsc",
      "display_name": "GSC",
      "parent_name": "analytics_traffic",
      "created_at": "2024-09-27T08:55:57.000000Z"
    }
  ],
  "seo": [
    {
      "id": "4521da7d-25e4-4b81-9939-dcd716537dcd",
      "name": "website_audit",
      "display_name": "Website Audit",
      "parent_name": "seo",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "365ce5b2-e277-4d68-b97e-146a28a2d4fe",
      "name": "keyword_ranking",
      "display_name": "Keyword Ranking",
      "parent_name": "seo",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "1ef7133e-ebd2-4750-95e1-0b4fb30fc6ec",
      "name": "backlinks",
      "display_name": "Backlinks",
      "parent_name": "seo",
      "created_at": "2024-09-27T08:55:56.000000Z"
    }
  ],
  "social_media": [
    {
      "id": "4e1e881e-e594-4a95-9641-e91f5dd722bb",
      "name": "linkedin",
      "display_name": "LinkedIn",
      "parent_name": "social_media",
      "created_at": "2024-09-27T08:55:57.000000Z"
    },
    {
      "id": "1f71a8a3-67de-4365-b28a-894af57bc4ce",
      "name": "facebook",
      "display_name": "Facebook",
      "parent_name": "social_media",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "c79dbc52-2fd1-49e1-bb38-dcd95ff4f58e",
      "name": "instagram",
      "display_name": "Instagram",
      "parent_name": "social_media",
      "created_at": "2024-09-27T08:55:56.000000Z"
    },
    {
      "id": "de86c03a-0f43-4635-9f19-3e8f2f49b0bd",
      "name": "youtube",
      "display_name": "YouTube",
      "parent_name": "social_media",
      "created_at": "2024-09-27T08:55:57.000000Z"
    },
    {
      "id": "ee7a1dc4-574a-4772-b9c0-20024fac6ad9",
      "name": "planner",
      "display_name": "Planner",
      "parent_name": "social_media",
      "created_at": "2024-09-27T08:55:57.000000Z"
    }
  ]
}

export const defultClientUser = [{
  "id": "cd2dedab-32e6-4505-afaa-e8c3cbfd0895",
  "first_name": "Ganesh",
  "last_name": "Shete",
  "email": "tools@gbim.com",
  "phone": "9833627726",
  "phone_code": "91",
  "profile_picture": "20241014040818.jpg",
  "google_id": "112103848579665825921",
  "is_active": 1,
  "parent_id": null,
  "is_admin": 2,
  "stripe_customer_id": "cus_OTfdidj6lIBC8a",
  "subscription_id": 12,
  "sub_purchase_date": "2023-08-19 00:00:00",
  "subscription_expiry": "2024-10-05 11:08:52",
  "subscription_json": {
    "id": 12,
    "name": "Special",
    "price": 0,
    "default": 0,
    "validity": "1",
    "created_at": "2023-10-05T11:08:22.000000Z",
    "product_id": "prod_OlM8RroYFEDibx",
    "updated_at": "2023-10-05T11:09:13.000000Z",
    "stripe_json": "{\"id\": \"prod_OlM8RroYFEDibx\", \"url\": null, \"name\": \"Special\", \"type\": \"service\", \"active\": true, \"images\": [], \"object\": \"product\", \"created\": 1696504103, \"updated\": 1696504117, \"features\": [], \"livemode\": true, \"metadata\": [], \"tax_code\": null, \"shippable\": null, \"attributes\": [], \"unit_label\": null, \"description\": null, \"default_price\": null, \"package_dimensions\": null, \"statement_descriptor\": null}",
    "keyword_range": {
      "id": 27,
      "price": 199,
      "created_at": "2023-10-05T11:08:23.000000Z",
      "is_default": 0,
      "updated_at": "2023-10-05T11:09:13.000000Z",
      "stripe_json": {
        "id": "price_1NxpPnSAr3TNkoEHh1pLYTzH",
        "type": "recurring",
        "active": true,
        "object": "price",
        "created": 1696504103,
        "product": "prod_OlM8RroYFEDibx",
        "currency": "inr",
        "livemode": true,
        "metadata": [],
        "nickname": null,
        "recurring": {
          "interval": "month",
          "usage_type": "licensed",
          "interval_count": 1,
          "aggregate_usage": null,
          "trial_period_days": null
        },
        "lookup_key": null,
        "tiers_mode": null,
        "unit_amount": 19900,
        "tax_behavior": "unspecified",
        "billing_scheme": "per_unit",
        "custom_unit_amount": null,
        "transform_quantity": null,
        "unit_amount_decimal": "19900"
      },
      "keyword_range": 15000,
      "subscription_id": 12,
      "is_stripe_default": true
    },
    "validity_type": "monthly",
    "is_stripe_default": true,
    "subscription_feature": [
      {
        "id": 393,
        "json": null,
        "name": "Rank Tracker",
        "default": 1,
        "position": 1,
        "default_name": "rank_tracker",
        "feature_items": [
          {
            "id": 599,
            "type": "input",
            "label": "Check Frequency",
            "value": "daily",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "check_frequency",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 600,
            "type": "input",
            "label": "Search engines (targets)",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "search_engines",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 601,
            "type": "checkbox",
            "label": "Keyword Metrics",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_metrics",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 602,
            "type": "checkbox",
            "label": "Keyword Grouping",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_grouping",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 603,
            "type": "checkbox",
            "label": "Segmentation With Tags",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "segmentation_with_tags",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 604,
            "type": "input",
            "label": "Competitor Tracking",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "competitor_tracking",
            "sub_feature_id": 393,
            "subscription_id": 71
          },
          {
            "id": 605,
            "type": "checkbox",
            "label": "Keyword Research Tools",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "keyword_research_tools",
            "sub_feature_id": 393,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 394,
        "json": null,
        "name": "Teams",
        "default": 1,
        "position": 2,
        "default_name": "teams",
        "feature_items": [
          {
            "id": 606,
            "type": "input",
            "label": "Team members",
            "value": "30",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "team_members",
            "sub_feature_id": 394,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 395,
        "json": null,
        "name": "On Page / Website Audit",
        "default": 1,
        "position": 3,
        "default_name": "on_page_website_audit",
        "feature_items": [
          {
            "id": 607,
            "type": "input",
            "label": "Projects",
            "value": "1",
            "default": 100,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "projects",
            "sub_feature_id": 395,
            "subscription_id": 71
          },
          {
            "id": 608,
            "type": "input",
            "label": "Pages to crawl per month",
            "value": "10000",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "pages_to_crawl_per_month",
            "sub_feature_id": 395,
            "subscription_id": 71
          },
          {
            "id": 609,
            "type": "input",
            "label": "Pages to crawl per project",
            "value": "1000",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "pages_to_crawl_per_project",
            "sub_feature_id": 395,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 396,
        "json": null,
        "name": "Additional Features",
        "default": 1,
        "position": 4,
        "default_name": "additional_features",
        "feature_items": [
          {
            "id": 610,
            "type": "checkbox",
            "label": "Google Analytics & Search Console Integration",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "ga_or_gsc",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 611,
            "type": "checkbox",
            "label": "White Label",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "white_label",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 612,
            "type": "checkbox",
            "label": "Custom Report in PDF / XLS",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "custom_report_in_pdf_xls",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 613,
            "type": "checkbox",
            "label": "Team Training",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "team_training",
            "sub_feature_id": 396,
            "subscription_id": 71
          },
          {
            "id": 614,
            "type": "checkbox",
            "label": "API",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "api",
            "sub_feature_id": 396,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 397,
        "json": null,
        "name": "Reporting",
        "default": 1,
        "position": 5,
        "default_name": "reporting",
        "feature_items": [
          {
            "id": 615,
            "type": "checkbox",
            "label": "Daily Keywords Tracking Reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_keywords_tracking_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 616,
            "type": "checkbox",
            "label": "Daily Google Ads Reports",
            "value": "0",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_google_ads_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 617,
            "type": "checkbox",
            "label": "Daily Social Media Reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "daily_social_media_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          },
          {
            "id": 618,
            "type": "checkbox",
            "label": "Scheduled reports",
            "value": "1",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "scheduled_reports",
            "sub_feature_id": 397,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      },
      {
        "id": 398,
        "json": null,
        "name": "Performance Marketing",
        "default": 1,
        "position": 6,
        "default_name": "performance_marketing",
        "feature_items": [
          {
            "id": 619,
            "type": "input",
            "label": "Management of all your brands’ Meta Ads accounts",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "mng_meta_ads_accounts",
            "sub_feature_id": 398,
            "subscription_id": 71
          },
          {
            "id": 620,
            "type": "input",
            "label": "Management of all your brands’ Google Ads accounts",
            "value": "20",
            "default": 1,
            "tooltip": null,
            "created_at": "2024-01-27T05:53:54.000000Z",
            "updated_at": "2024-01-27T05:53:54.000000Z",
            "default_label": "mng_google_ads_accounts",
            "sub_feature_id": 398,
            "subscription_id": 71
          }
        ],
        "subscription_id": 71
      }
    ]
  },
  "email_verified_at": "2023-08-19 04:06:13",
  "created_at": "2023-08-19T04:06:13.000000Z",
  "updated_at": "2024-10-24T06:38:16.000000Z",
  "country_id": 2356,
  "address": "1404, Rupa Solitaire, Millennium Business Park, Mahape",
  "gst": "27AADCG7917N1Z2",
  "city": "Navi New york",
  "pincode": "400710",
  "state_id": 20462,
  "company_name": "DEMO Technologies Pvt Ltd",
  "time_zone": null,
  "mail_status": 1,
  "mail_notification": 1,
  "keyword_count": 1096,
  "api_key": "dm_api_key_0qEdaoMQRIAjWiHGyd3G3naypSNbFM",
  "is_coupon": 0,
  "audit_count": 9576,
  "backlink_count": 110839,
  "schedule_count": 0,
  "profile_url": "https://online.dmcockpit.com/backend/uploads/user/20241014040818.jpg",
  "roles": [
    {
      "id": 0,
      "name": "admin",
      "guard_name": "web",
      "created_at": "2023-08-18T02:32:38.000000Z",
      "updated_at": "2023-08-18T02:32:38.000000Z",
      "pivot": {
        "model_id": "cd2dedab-32e6-4505-afaa-e8c3cbfd0895",
        "role_id": "c4fc58f9-4c05-4819-8dce-e32109db5387",
        "model_type": "App\\Models\\User"
      }
    }
  ]
}]

export const defultPermissions = {
  "access_and_control_options": [
    {
      "id": "35fd650f-31c6-46ce-97b1-6070ad552e41",
      "name": "billing_and_invoices",
      "display_name": "Billing And Invoices",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "fb98e99e-ec95-4b27-bd4e-d0b307e69101",
      "name": "api",
      "display_name": "API",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "72a79c42-1061-47ae-a908-1d145b9ae350",
      "name": "add_project",
      "display_name": "Add Project",
      "parent_name": "access_and_control_options",
      "created_at": "2024-03-04T05:48:14.000000Z"
    },
    {
      "id": "e2601f08-beb3-4fa2-af9b-f65cf5459750",
      "name": "white_label",
      "display_name": "White Label",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "b9d29e44-e522-41a8-b54b-ff16c70d0148",
      "name": "team_and_users",
      "display_name": "Team And Users",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "a18929a8-9be1-49af-9cc3-828f8e663ad8",
      "name": "plan",
      "display_name": "Plan",
      "parent_name": "access_and_control_options",
      "created_at": "2024-09-26T05:44:35.000000Z"
    }
  ],
  "Ads": [
    {
      "id": "38bd3d9f-22cd-43e0-9b00-50285b1f60a4",
      "name": "facebook_ads",
      "display_name": "Facebook Ads",
      "parent_name": "Ads",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "6ecdb848-dda8-4e83-9a08-affb7a2dbbd1",
      "name": "google_ads",
      "display_name": "Google Ads",
      "parent_name": "Ads",
      "created_at": "2024-03-04T05:48:14.000000Z"
    }
  ],
  "ai": [
    {
      "id": "a35e441e-8041-4972-a055-ed22dceb4481",
      "name": "wp_ai_chatbot",
      "display_name": "Whatsapp Ai Chatbot",
      "parent_name": "ai",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "afe2283a-dd79-4e96-834b-cf0248e0efa0",
      "name": "wp_billing",
      "display_name": "Whatsapp Billing",
      "parent_name": "ai",
      "created_at": "2024-09-26T05:44:35.000000Z"
    }
  ],
  "analytics_traffic": [
    {
      "id": "a3e6c58d-57bc-489f-9610-69e6e279951c",
      "name": "google_analytics",
      "display_name": "Google Analytics",
      "parent_name": "analytics_traffic",
      "created_at": "2024-03-04T05:48:14.000000Z"
    },
    {
      "id": "8c88a919-d122-4657-94c5-6d55636cec10",
      "name": "gsc",
      "display_name": "GSC",
      "parent_name": "analytics_traffic",
      "created_at": "2024-09-26T05:44:35.000000Z"
    }
  ],
  "seo": [
    {
      "id": "083a1acd-bbfc-4ee5-90dd-70ab1a3a4ec1",
      "name": "backlinks",
      "display_name": "Backlinks",
      "parent_name": "seo",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "a8b21449-03af-4352-a6a9-cb9077302d3d",
      "name": "website_audit",
      "display_name": "Website Audit",
      "parent_name": "seo",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "485b7983-8400-4bba-9664-66999d6a8b25",
      "name": "keyword_ranking",
      "display_name": "Keyword Ranking",
      "parent_name": "seo",
      "created_at": "2024-09-26T05:44:35.000000Z"
    }
  ],
  "social_media": [
    {
      "id": "8e8b906a-38a6-4e1d-9d38-e7e5b236ce51",
      "name": "youtube",
      "display_name": "YouTube",
      "parent_name": "social_media",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "d3c06f5a-4950-47c6-81ac-c1b94c2c77a0",
      "name": "planner",
      "display_name": "Planner",
      "parent_name": "social_media",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "dbd81f3d-c675-4d5e-a26f-c5c88bf3c0b5",
      "name": "instagram",
      "display_name": "Instagram",
      "parent_name": "social_media",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "8b958557-5c05-4923-a5e3-4c6c69824962",
      "name": "linkedin",
      "display_name": "LinkedIn",
      "parent_name": "social_media",
      "created_at": "2024-09-26T05:44:35.000000Z"
    },
    {
      "id": "fde8e7c2-b96a-469b-a227-7ea679467e0c",
      "name": "facebook",
      "display_name": "Facebook",
      "parent_name": "social_media",
      "created_at": "2024-09-26T05:44:35.000000Z"
    }
  ]
}