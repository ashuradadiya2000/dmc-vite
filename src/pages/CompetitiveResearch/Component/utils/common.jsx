import { formatCash } from "../../../../helper";

export const checkIfPaid = (input) => {
  if (input === "paid") {
    return true;
  }
  return false;
};

export const sortCaretFormatterFunction = (order, column) => {
  if (!order)
    return (
      <>
        {/* <div className="flex ml-1">
            <i className="ri-arrow-up-line text-lg"></i>
            <i className="ri-arrow-down-line text-lg"></i>
          </div> */}
        <span className="caret-both-asc-dsc"></span>
      </>
    );
  else if (order === "asc")
    return (
      // <span className="ml-1 flex">
      //   <i className="ri-arrow-up-line text-lg"></i>
      // </span>
      <span className="caret-both-asc"></span>
    );
  else if (order === "desc")
    return (
      <span className="caret-both-dsc"></span>
      //   <span className="ml-1">
      //     <i className="ri-arrow-down-line text-lg"></i>
      //   </span>
    );
  return null;
};

export function getPercentage(value, total, decimalUpto = 2) {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(decimalUpto);
}
export const formatSnakeToCapitalize = (key) => {
  return key
    .replace(/_/g, " ") // underscores to spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // capitalize each word
};

export const formatOrganicValues = (
  value,
  prefixSymbol = "",
  suffixSymbol = "",
  decimalUpto = 0
) => {
  let formatedValue = Number(value);

  if (!isNaN(formatedValue)) {
    // Keep number until final step
    formatedValue = formatedValue.toFixed(decimalUpto); // string
    formatedValue = Number(formatedValue); // convert back to number for locale formatting
    formatedValue = formatedValue.toLocaleString(undefined, {
      minimumFractionDigits: decimalUpto,
      maximumFractionDigits: decimalUpto,
    });

    if (prefixSymbol) formatedValue = prefixSymbol + formatedValue;
    if (suffixSymbol) formatedValue = formatedValue + suffixSymbol;
  } else {
    formatedValue = "-";
  }

  return formatedValue;
};


export function formatDataLineCharts(
  data,
  filter,
  seiresCategories = [
    {
      name: "Traffic Cost",
      datakey: "etv",
    },
  ]
) {
  const monthMap = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const sorted = [...(data ?? [])].sort((a, b) => {
    const dateA = parseInt(a.year) * 100 + a.month;
    const dateB = parseInt(b.year) * 100 + b.month;
    return dateB - dateA;
  });

  const filterMap = {
    "6M": 6,
    "12M": 12,
    "18M": 18,
    "24M": 24,
    "30M": 30,
    "36M": 36,
    ALL: sorted?.length,
  };

  const limit = filterMap[filter];
  const limited = sorted?.slice(0, limit)?.reverse();

  const categories = limited?.map((item) => {
    const month = monthMap[item?.month - 1];
    return `${month} ${item?.year}`;
  });

  // const series = [
  //   {
  //     name: seriesName,
  //     data: limited.map((item) => item[dataKey]),
  //   },
  // ];
  const series = seiresCategories?.map((elem) => {
    return {
      name: elem?.name,
      data: limited?.map((item) => item[elem?.datakey]),
    };
  });

  // x-axis config
  const xAxisLimit = filter === "6M" ? 6 : 12;
  // const tickAmount = limit <= 12 ? limit : 12;
  const tickAmount = xAxisLimit;
  const xAxis = {
    // min: 0,
    // max: tickAmount,
    tickAmount: tickAmount,
  };

  return {
    categories,
    series,
    xAxis,
    yaxis: {
      labels: {
        formatter: formatCash,
      },
    },
    tooltip: {
      y: {
        formatter: formatCash,
      },
    },
    dataLabels: {
      formatter: formatCash,
    },
  };
}
export function formatDataBarLineCharts(
  data,
  seiresCategories = [
    {
      name: "Traffic Cost",
      datakey: "etv",
    },
  ]
) {
  const filter = [];

  const sorted = [...(data ?? [])].sort((a, b) => {
    const dateA = parseInt(a.year) * 100 + a.month;
    const dateB = parseInt(b.year) * 100 + b.month;
    return dateB - dateA;
  });

  const filterMap = {
    "6M": 6,
    "12M": 12,
    "18M": 18,
    "24M": 24,
    "30M": 30,
    "36M": 36,
    ALL: sorted?.length,
  };

  const limit = filterMap[filter];
  const limited = sorted?.slice(0, limit).reverse();

  const categories = data
    ?.map((item, index) => item?.location)
    ?.map((value) =>
      formatSnakeToCapitalize(value)?.replace(" Top Keywords", "")
    );

  // const series = [
  //   {
  //     name: seriesName,
  //     data: limited.map((item) => item[dataKey]),
  //   },
  // ];
  const series = seiresCategories?.map((elem) => {
    return {
      ...elem,
      name: elem?.name,
      data: data?.map((item) => item[elem?.datakey]),
    };
  });

  // x-axis config
  // const xAxisLimit = filter === "6M" ? 6 : 12;
  // // const tickAmount = limit <= 12 ? limit : 12;
  // const tickAmount = xAxisLimit;

  // const xAxis = {
  //   min: 0,
  //   max: limit,
  //   tickAmount: tisckAmount,
  // };

  return {
    categories,
    series,
    // xAxis,
    yaxis: {
      labels: {
        formatter: formatCash,
      },
    },
    tooltip: {
      y: {
        formatter: formatCash,
      },
    },
    dataLabels: {
      formatter: formatCash,
    },
  };
}

export function getFormattedOneMonthBackDate(date = new Date()) {
  const oneMonthBack = new Date(date);
  oneMonthBack.setMonth(oneMonthBack.getMonth() - 1);

  const day = oneMonthBack.getDate();
  const month = oneMonthBack.toLocaleString("default", { month: "short" }); // e.g. 'May'
  const year = oneMonthBack.getFullYear().toString().slice(-2); // last two digits

  return `${day} ${month} ${year}`;
}
export function formatToShortDate(dateString) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
}
export function formatSections(input) {
  return input
    .split(",")
    .map((item) =>
      item
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    )
    .join(", ");
}
export const modifyExportCrKeywordsDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Keywords": el?.keyword ?? "-",
        "Difficulty": el?.keyword_difficulty ?? "-",
        "Position": el?.position ?? "-",
        "Search Volume": el?.search_volume ?? "-",
        "Search Intent": el?.search_intent_info ?? "-",
        "SERP Features": el?.serp_features
          ? formatSections(el?.serp_features)
          : "-",
        "Competition": el?.competition_level ? el?.competition_level : "-",
        "CPC": el?.cpc ? formatOrganicValues(el?.cpc, "$", null, 2) : "-",
        "URL": el?.url ? el?.url : "-",
        "Traffic": el?.traffic ? formatOrganicValues(el?.traffic) : "-",
        "Traffic Cost": el?.traffic_cost
          ? formatOrganicValues(el?.traffic_cost, "$")
          : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};
export const modifyExportCrBacklinksDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Link Page": el?.url_from ?? "-",
        "Domain Score": el?.domain_from_rank
          ? formatOrganicValues(el?.domain_from_rank)
          : "-",
        "Toxic Score": el?.backlink_spam_score
          ? formatOrganicValues(el?.backlink_spam_score)
          : "-",
        "Anchor Text": el?.anchor ? el?.anchor : "-",
        "First Seen": el?.last_seen
          ? new Date(el?.last_seen).toISOString().split("T")[0]
          : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportCrCompetitorsDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Domains": el?.domain ? el?.domain : "-",
        "New Keywords Organic": el?.new_keywords_organic
          ? formatOrganicValues(el?.new_keywords_organic)
          : "-",
        "Average Position": el?.avg_position
          ? formatOrganicValues(el?.avg_position)
          : "-",
        "Intersections": el?.intersections
          ? formatOrganicValues(el?.intersections)
          : "-",
        "Keyword Total": el?.keyword_total
          ? formatOrganicValues(el?.keyword_total)
          : "-",
        "Traffic Cost": el?.estimated_paid_traffic_cost
          ? formatOrganicValues(el?.estimated_paid_traffic_cost, "$")
          : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};
export const modifyExportCrPagesDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "URL": el?.url ? el?.url : "-",
        "Traffic": el?.traffic ? formatOrganicValues(el?.traffic) : "-",
        "Traffic Cost": el?.traffic_cost
          ? formatOrganicValues(el?.traffic_cost, "$")
          : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export const modifyExportCrSubDomainsDashboard = (list) => {
  if (list && list?.length > 0 && Array.isArray(list)) {
    var finalArr = [];
    for (let i = 0; i < list?.length; i++) {
      const el = list[i];
      var obj = {
        "Domain": el?.subdomain ? el?.subdomain : "-",
        "Traffic": el?.traffic ? formatOrganicValues(el?.traffic) : "-",
        "Total Traffic Cost": el?.traffic_cost
          ? formatOrganicValues(el?.traffic_cost, "$")
          : "-",
        "Keyword Total": el?.keyword_total ? formatOrganicValues(el?.keyword_total) : "-",
      };
      finalArr.push(obj);
    }
    return finalArr;
  }
  return [];
};

export function formatToDateOnly(dateString) {
  if (!dateString || isNaN(Date.parse(dateString))) return "-";
  return new Date(dateString).toISOString().split("T")[0];
}